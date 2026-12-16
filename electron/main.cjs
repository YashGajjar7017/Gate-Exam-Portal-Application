const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("node:path");
const { spawn } = require("node:child_process");
const http = require("node:http");

// Prevent Linux XWayland VSync presentation stalls without altering sandbox settings
if (process.platform === "linux" && app?.commandLine) {
  app.commandLine.appendSwitch("disable-gpu-vsync");
}

let mainWindow = null;
let serverProcess = null;
let serverExitInfo = null;
let lastServerStatus = "Initializing GATE 2027 backend & embedded MongoDB...";
let appLoaded = false;
let isQuitting = false;

const IS_DEV = process.env.NODE_ENV === "development" || Boolean(process.env.VITE_DEV_URL);
const PORT = process.env.PORT || "4000";
const TARGET_URL = process.env.VITE_DEV_URL || `http://localhost:${PORT}`;
const HEALTH_URL = `http://127.0.0.1:${PORT}/api/health`;

function buildSplashHtml(statusText, isError = false) {
  const safeStatus = String(statusText || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>GATE 2027 Exam Center — Starting</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    height: 100vh; overflow: hidden; display: flex; align-items: center; justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
    background: linear-gradient(135deg, #0b1120 0%, #1e1b4b 38%, #0f3a5d 72%, #0b1120 100%);
    background-size: 240% 240%;
    animation: gradientShift 10s ease infinite;
    color: #f8fafc;
  }
  .orb {
    position: fixed; border-radius: 999px; filter: blur(80px); opacity: 0.42; pointer-events: none;
  }
  .orb-a {
    width: 360px; height: 360px; top: -90px; left: -60px;
    background: linear-gradient(135deg, #38bdf8, #818cf8);
  }
  .orb-b {
    width: 320px; height: 320px; bottom: -80px; right: -50px;
    background: linear-gradient(135deg, #c084fc, #34d399);
  }
  .card {
    position: relative; width: min(540px, 90vw); padding: 38px 34px 34px; border-radius: 26px;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.05));
    border: 1px solid rgba(255, 255, 255, 0.22);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.24);
    backdrop-filter: blur(22px);
    text-align: center;
    animation: cardEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .badge {
    display: inline-block; padding: 6px 14px; border-radius: 999px;
    font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em;
    background: linear-gradient(90deg, rgba(56, 189, 248, 0.22), rgba(168, 85, 247, 0.22));
    border: 1px solid rgba(125, 211, 252, 0.32);
    color: #bae6fd; margin-bottom: 16px;
  }
  h1 {
    font-size: 25px; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 10px;
    background: linear-gradient(120deg, #ffffff 0%, #bae6fd 50%, #ddd6fe 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  p { font-size: 14px; color: rgba(226, 232, 240, 0.85); line-height: 1.55; }
  .bar-track {
    width: 100%; height: 6px; border-radius: 999px; margin: 24px 0 16px;
    background: rgba(255, 255, 255, 0.12); overflow: hidden;
    display: ${isError ? "none" : "block"};
  }
  .bar-fill {
    width: 42%; height: 100%; border-radius: 999px;
    background: linear-gradient(90deg, #38bdf8, #818cf8, #34d399);
    animation: barSlide 1.6s ease-in-out infinite;
  }
  .status {
    margin-top: 12px; padding: 10px 14px; border-radius: 12px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px;
    background: ${isError ? "rgba(239, 68, 68, 0.18)" : "rgba(15, 23, 42, 0.48)"};
    border: 1px solid ${isError ? "rgba(248, 113, 113, 0.45)" : "rgba(148, 163, 184, 0.22)"};
    color: ${isError ? "#fecaca" : "#a5f3fc"};
    word-break: break-word;
  }
  .hint { margin-top: 12px; font-size: 11.5px; color: rgba(203, 213, 225, 0.65); }
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes barSlide {
    0% { transform: translateX(-110%); }
    100% { transform: translateX(260%); }
  }
  @keyframes cardEnter {
    from { opacity: 0; transform: translateY(10px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
</style>
</head>
<body>
  <div class="orb orb-a"></div>
  <div class="orb orb-b"></div>
  <div class="card">
    <div class="badge">GATE 2027 EXAM CENTER &bull; ML STUDIO</div>
    <h1>${isError ? "Startup Notice" : "Preparing Your Exam Studio"}</h1>
    <p>${
      isError
        ? "The local backend encountered a startup issue."
        : "Connecting embedded MongoDB and loading your 35-field GATE corpus & study calendar."
    }</p>
    <div class="bar-track"><div class="bar-fill"></div></div>
    <div class="status" id="status-line">${safeStatus}</div>
    <div class="hint">Tip: Press F12 anytime to toggle Developer Tools</div>
  </div>
</body>
</html>`;
}

function updateSplashStatus(text, isError = false) {
  lastServerStatus = text;
  if (!mainWindow || mainWindow.isDestroyed() || appLoaded) return;
  if (isError) {
    mainWindow.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(buildSplashHtml(text, true)));
    return;
  }
  mainWindow.webContents
    .executeJavaScript(
      `(() => { const el = document.getElementById("status-line"); if (el) el.textContent = ${JSON.stringify(text)}; })()`,
      true
    )
    .catch(() => {});
}

function checkHealth(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 400);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

function closeBackendSessionsBestEffort() {
  return new Promise((resolve) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: Number(PORT),
        path: "/api/sessions/close-all",
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": 2 },
        timeout: 900,
      },
      (res) => {
        res.resume();
        res.on("end", resolve);
      }
    );
    req.on("error", resolve);
    req.on("timeout", () => {
      req.destroy();
      resolve();
    });
    req.write("{}");
    req.end();
  });
}

async function waitForServer(url, retries = 240) {
  for (let i = 0; i < retries; i++) {
    if (serverExitInfo) return false;
    if (await checkHealth(url)) return true;
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

async function startBackendIfNeeded() {
  if (IS_DEV) return;
  if (await checkHealth(HEALTH_URL)) {
    updateSplashStatus("Connected to active backend server on port " + PORT);
    return;
  }

  serverExitInfo = null;
  const serverEntry = path.resolve(__dirname, "..", "server", "index.js");
  const childEnv = { ...process.env, PORT, ELECTRON_RUN_AS_NODE: "1" };
  if (app.isPackaged) {
    childEnv.GATE_USER_DATA = path.join(app.getPath("userData"), "gate_data");
  }
  serverProcess = spawn(process.execPath, [serverEntry], {
    env: childEnv,
    stdio: ["ignore", "pipe", "pipe"],
  });

  const handleLogChunk = (chunk, isErr = false) => {
    const text = chunk.toString();
    if (isErr) process.stderr.write(text);
    else process.stdout.write(text);

    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length) {
      updateSplashStatus(lines[lines.length - 1]);
    }
  };

  serverProcess.stdout?.on("data", (d) => handleLogChunk(d, false));
  serverProcess.stderr?.on("data", (d) => handleLogChunk(d, true));

  serverProcess.on("exit", (code, signal) => {
    if (!appLoaded && !isQuitting && code !== 0) {
      serverExitInfo = `Backend exited prematurely (code=${code}, signal=${signal}). ${lastServerStatus}`;
      updateSplashStatus(serverExitInfo, true);
    }
    serverProcess = null;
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
    show: true,
    title: "GATE 2027 Exam Center & ML Prep Studio",
    backgroundColor: "#0b1120",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.maximize();

  // F12 / Ctrl+Shift+I toggles Developer Tools
  mainWindow.webContents.on("before-input-event", (event, input) => {
    if (
      input.type === "keyDown" &&
      (input.key === "F12" || (input.control && input.shift && input.key.toUpperCase() === "I"))
    ) {
      event.preventDefault();
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.toggleDevTools();
      }
    }
  });

  const target = IS_DEV ? "http://localhost:5173" : TARGET_URL;
  appLoaded = false;

  mainWindow.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(buildSplashHtml(lastServerStatus)));

  let failRetries = 0;
  mainWindow.webContents.on("did-fail-load", (_event, errorCode, errorDesc, validatedURL) => {
    if (errorCode === -3 || !validatedURL || validatedURL.startsWith("data:")) return;
    if (failRetries < 20 && mainWindow && !mainWindow.isDestroyed() && !isQuitting) {
      failRetries += 1;
      appLoaded = false;
      const msg = `Waiting for ${target} (${errorDesc}, retry ${failRetries}/20)...`;
      mainWindow.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(buildSplashHtml(msg, false)));
      setTimeout(() => {
        if (mainWindow && !mainWindow.isDestroyed() && !isQuitting) {
          mainWindow.loadURL(target);
        }
      }, 1500);
    } else {
      updateSplashStatus(`Failed to load ${target}: ${errorDesc} (${errorCode})`, true);
    }
  });

  mainWindow.webContents.on("did-finish-load", () => {
    const currentUrl = mainWindow?.webContents.getURL() || "";
    if (!currentUrl.startsWith("data:")) {
      appLoaded = true;
    }
  });

  mainWindow.webContents.on("render-process-gone", (_event, details) => {
    if (isQuitting || details?.reason === "clean-exit") return;
    console.error("[Electron] Renderer process gone:", details);
    if (mainWindow && !mainWindow.isDestroyed()) {
      setTimeout(() => {
        if (mainWindow && !mainWindow.isDestroyed() && !isQuitting) mainWindow.loadURL(target);
      }, 1000);
    }
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  return target;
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

ipcMain.handle("app:getSystemMetrics", () => {
  const metrics = app.getAppMetrics();
  let ramKb = 0;
  let cpuPct = 0;
  for (const m of metrics) {
    ramKb += m.memory?.workingSetSize || 0;
    cpuPct += m.cpu?.percentCPUUsage || 0;
  }
  return {
    electronRamMb: Math.round((ramKb / 1024) * 10) / 10,
    electronCpuPct: Math.round(cpuPct * 10) / 10,
    processCount: metrics.length,
  };
});

app.whenReady().then(async () => {
  const target = createWindow();
  await startBackendIfNeeded();

  const probeUrl = IS_DEV ? "http://127.0.0.1:5173" : HEALTH_URL;
  const ready = await waitForServer(probeUrl, 240);

  if (mainWindow && !mainWindow.isDestroyed()) {
    if (ready) {
      mainWindow.loadURL(target);
    } else if (!serverExitInfo) {
      updateSplashStatus(`Timed out waiting for server at ${probeUrl}. Please check terminal logs.`, true);
    }
  }

  app.on("activate", async () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      const nextTarget = createWindow();
      if (await checkHealth(probeUrl)) {
        mainWindow?.loadURL(nextTarget);
      }
    }
  });
});

let cleanupDone = false;
async function gracefulShutdownAndQuit() {
  if (cleanupDone) return;
  cleanupDone = true;
  isQuitting = true;

  await closeBackendSessionsBestEffort();

  if (serverProcess) {
    const proc = serverProcess;
    serverProcess = null;
    await new Promise((resolve) => {
      const timer = setTimeout(resolve, 1500);
      proc.once("exit", () => {
        clearTimeout(timer);
        resolve();
      });
      proc.kill("SIGTERM");
    });
  }
  if (process.platform !== "darwin") app.quit();
}

app.on("before-quit", () => {
  isQuitting = true;
});

app.on("window-all-closed", () => {
  gracefulShutdownAndQuit();
});
