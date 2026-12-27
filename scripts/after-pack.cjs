const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== 'win32') return;
  const exePath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.exe`);
  const icoPath = path.join(context.packager.projectDir, 'build', 'icon.ico');
  if (!fs.existsSync(exePath) || !fs.existsSync(icoPath)) return;

  const cacheRoot = path.join(os.homedir(), 'AppData', 'Local', 'electron-builder', 'Cache', 'winCodeSign');
  if (!fs.existsSync(cacheRoot)) return;
  for (const sub of fs.readdirSync(cacheRoot)) {
    const rcedit = path.join(cacheRoot, sub, 'rcedit-x64.exe');
    if (fs.existsSync(rcedit)) {
      try {
        execFileSync(rcedit, [exePath, '--set-icon', icoPath], { stdio: 'inherit' });
        console.log('[afterPack] Baked custom icon into:', exePath);
      } catch (e) {
        console.warn('[afterPack] rcedit skipped:', e.message);
      }
      break;
    }
  }
};
