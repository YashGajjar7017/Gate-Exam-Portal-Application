const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  isElectron: true,
  setFullscreen: (flag) => ipcRenderer.invoke("exam:setFullscreen", flag),
  isFullscreen: () => ipcRenderer.invoke("exam:isFullscreen"),
});
