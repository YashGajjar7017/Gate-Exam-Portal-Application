const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("node:path");
const { spawn } = require("node:child_process");
const http = require("node:http");

let mainWindow = null;
let serverProcess = null;

const IS_DEV = process.env.NODE_ENV === "development" || Boolean(process.env.VITE_DEV_URL);
const TARGET_URL = process.env.VITE_DEV_URL || "http://localhost:4000";

function checkHealth(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 400);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitForServer(url, retries = 45) {
  for (let i = 0; i < retries; i++) {
    if (await checkHealth(url)) return true;
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

function startBackendIfNeeded() {
  if (IS_DEV) return;
  const serverEntry = path.resolve(__dirname, "..", "server", "index.js");
  serverProcess = spawn(process.execPath, [serverEntry], {
    env: { ...process.env, PORT: "4000", ELECTRON_RUN_AS_NODE: "1" },
    stdio: "inherit",
  });
}

function createWindow() {
  const { width: workW, height: workH } = screen.getPrimaryDisplay().workAreaSize;
  const initW = Math.min(1360, workW);
  const initH = Math.min(860, workH);

  mainWindow = new BrowserWindow({
    width: initW,
    height: initH,
    minWidth: Math.min(960, workW),
    minHeight: Math.min(620, workH),
    center: true,
    useContentSize: true,
    title: "GATE 2027 CS Exam Center & ML Prep Studio",
    backgroundColor: "#0b1120",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.maximize();
  mainWindow.loadURL(IS_DEV ? "http://localhost:5173" : TARGET_URL);

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

ipcMain.handle("exam:setFullscreen", (_event, flag) => {
  if (mainWindow) {
    mainWindow.setFullScreen(Boolean(flag));
    return mainWindow.isFullScreen();
  }
  return false;
});

ipcMain.handle("exam:isFullscreen", () => {
  return mainWindow ? mainWindow.isFullScreen() : false;
});

app.whenReady().then(async () => {
  startBackendIfNeeded();
  if (!IS_DEV) {
    await waitForServer("http://localhost:4000/api/health");
  }
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (serverProcess) {
    serverProcess.kill();
    serverProcess = null;
  }
  if (process.platform !== "darwin") app.quit();
});
