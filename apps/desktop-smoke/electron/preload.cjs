// Minimal sandboxed preload: expose only the platform name, never Node APIs.
const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
});
