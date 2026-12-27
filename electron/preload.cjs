const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('alchemiaDesktop', {
  toggleFullscreen: () => ipcRenderer.send('toggle-fullscreen'),
  quitApp: () => ipcRenderer.send('quit-app'),
  checkForUpdates: () => ipcRenderer.send('check-for-updates'),
  installUpdate: () => ipcRenderer.send('install-update'),
  onUpdateStatus: (cb) => {
    const fn = (_e, payload) => cb(payload);
    ipcRenderer.on('update-status', fn);
    return () => ipcRenderer.removeListener('update-status', fn);
  },
  platform: process.platform
});
