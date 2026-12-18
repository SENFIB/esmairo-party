const { contextBridge, ipcRenderer } = require('electron');

/* پل کوچک و امن برای صفحهٔ «تنظیم آدرس» (فقط از فایل‌های داخلی برنامه) */
contextBridge.exposeInMainWorld('senAdmin', {
  current: () => ipcRenderer.sendSync('sen:site:get'),
  save: (url) => ipcRenderer.invoke('sen:site:set', url),
});
