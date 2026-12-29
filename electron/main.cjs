const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
let autoUpdater = null;
try {
  ({ autoUpdater } = require('electron-updater'));
} catch {
  autoUpdater = null;
}

let mainWindow = null;

function sendUpdateStatus(state, info = {}) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('update-status', { state, version: app.getVersion(), ...info });
  }
}

function setupAutoUpdater() {
  if (!autoUpdater || !app.isPackaged || process.env.ALCHEMIA_INSPECT === '1' || process.env.ALCHEMIA_SMOKE_TEST === '1') {
    return;
  }
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('checking-for-update', () => sendUpdateStatus('checking'));
  autoUpdater.on('update-available', (info) => sendUpdateStatus('available', { nextVersion: info.version }));
  autoUpdater.on('update-not-available', () => sendUpdateStatus('latest'));
  autoUpdater.on('download-progress', (p) => sendUpdateStatus('progress', { percent: Math.round(p.percent || 0) }));
  autoUpdater.on('update-downloaded', (info) => sendUpdateStatus('downloaded', { nextVersion: info.version }));
  autoUpdater.on('error', () => sendUpdateStatus('error'));

  setTimeout(() => {
    autoUpdater.checkForUpdatesAndNotify().catch(() => {});
  }, 3500);
}

function createWindow() {
  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 1480,
    height: 920,
    minWidth: 1080,
    minHeight: 700,
    title: 'Alchemia — 3D Chemistry Laboratory',
    backgroundColor: '#05080d',
    show: true,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  mainWindow.webContents.on('did-fail-load', (_e, code, desc) => {
    console.error('did-fail-load:', code, desc);
  });

  mainWindow.webContents.on('console-message', (_e, level, msg, line, src) => {
    if (level >= 2) console.error(`[Renderer ${level}] ${msg} (${src}:${line})`);
  });

  if (process.env.ALCHEMIA_INSPECT === '1') {
    const fs = require('fs');
    const outDir = process.env.ALCHEMIA_INSPECT_DIR || path.join(__dirname, '..', 'inspect_shots');
    fs.mkdirSync(outDir, { recursive: true });
    mainWindow.webContents.once('did-finish-load', async () => {
      try {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const snap = async (name) => {
          await wait(350);
          const img = await mainWindow.webContents.capturePage();
          fs.writeFileSync(path.join(outDir, `${name}.png`), img.toPNG());
        };
        await wait(2400);
        await snap('01_start_ui');

        // Enter camera view (hide overlay) and wait cleanly for fadeout before capturing scenes!
        await mainWindow.webContents.executeJavaScript(`
          document.getElementById('onboarding-modal')?.classList.add('hidden');
          const ov = document.getElementById('overlay-screen');
          ov.classList.remove('visible');
          ov.style.transition = 'none';
          ov.style.opacity = '0';
          document.getElementById('hud').classList.remove('hidden');
          window.__alchemia.player.isLocked = true;
          window.__alchemia.player.hasEntered = true;
        `);
        await wait(450);
        const shots = [
          ['02_central_island', -0.4, 1.38, 1.75, 0.0, -0.32],
          ['03_analytical_bench', -3.6, 1.35, -8.1, 0.0, -0.28],
          ['04_prep_microscope', -10.8, 1.42, 3.2, Math.PI * 0.48, -0.25],
          ['05_wet_sink_autoclave', 10.9, 1.42, -0.2, -Math.PI * 0.5, -0.25]
        ];
        for (const [name, x, y, z, yaw, pitch] of shots) {
          await mainWindow.webContents.executeJavaScript(`(() => {
            const p = window.__alchemia.player;
            p.camera.position.set(${x}, ${y}, ${z});
            p.yaw = p.targetYaw = ${yaw};
            p.pitch = p.targetPitch = ${pitch};
            p.camera.rotation.y = ${yaw};
            p.camera.rotation.x = ${pitch};
            p.updateZoneLabel();
          })()`);
          await wait(350);
          await snap(name);
        }

        // Trigger Thermite + Raymarched Bunsen Flame + Smart Glasses on Central Island & capture
        await mainWindow.webContents.executeJavaScript(`(() => {
          const p = window.__alchemia.player;
          p.toggleSmartGlasses();
          const b = window.__alchemia.entities.find((e) => e.equipKind === 'bunsen');
          if (b && !b.isLit) b.interact(p);
          p.camera.position.set(-2.35, 1.32, 1.32);
          p.yaw = p.targetYaw = 0.25;
          p.pitch = p.targetPitch = -0.26;
          const v = window.__alchemia.vessels[0];
          v.mixture.addReagent('H2O', 60);
          v.mixture.addReagent('Luminol', 10);
          v.mixture.addReagent('H2O2', 10);
          v.mixture.addReagent('CuSO4', 5);
          v.updateVisuals();
          const wp = v.mesh.position.clone();
          window.__alchemia.vfxSystem.trigger('thermite', wp, 0xfef08a, 1);
          // Test intact Alkali reaction (Na + H2O) stays visible & reacting in Sandbox Mode!
          const testBeaker = window.__alchemia.vessels[2];
          testBeaker.mixture.addReagent('H2O', 40);
          testBeaker.mixture.addReagent('NaMetal', 2, 22, (m, t, a, e) => console.log('RXN_OK:', m));
          testBeaker.updateVisuals();
          console.log('INTACT_CHECK:', JSON.stringify({ visible: testBeaker.mesh.visible, shattered: !!testBeaker._shattered, temp: testBeaker.mixture.temperature, pendingVfx: testBeaker.mixture.pendingVfx.length }));
        })()`);
        await wait(900);
        await snap('06_smart_glasses_vfx');

        // Capture Analytical Bench Raymarched Plasma Orb + draw-call metrics
        const renderStats = await mainWindow.webContents.executeJavaScript(`(() => {
          const p = window.__alchemia.player;
          p.camera.position.set(-0.45, 1.25, -8.35);
          p.yaw = p.targetYaw = 0.0;
          p.pitch = p.targetPitch = -0.18;
          const r = window.__alchemia.renderer.info.render;
          return { calls: r.calls, triangles: r.triangles, geometries: window.__alchemia.renderer.info.memory.geometries };
        })()`);
        console.log('RENDER_STATS:', JSON.stringify(renderStats));
        await wait(550);
        await snap('08_plasma_orb');

        // Inspect Organic Island Liebig Distillation Rig + First-Person Gloved Hand holding bottle
        await mainWindow.webContents.executeJavaScript(`(() => {
          const p = window.__alchemia.player;
          p.camera.position.set(-2.7, 1.35, 6.0);
          p.yaw = p.targetYaw = 0.0;
          p.pitch = p.targetPitch = -0.28;
          const rig = window.__alchemia.entities.find((e) => e.equipKind === 'distill');
          if (rig && !rig.running) rig.interact(p);
          const bot = window.__alchemia.entities.find((e) => e.type === 'bottle' && e.reagentId === 'CuSO4');
          if (bot && !p.heldItem) p.pickUp(bot);
        })()`);
        await wait(450);
        await snap('07_distill_glove');
        // Capture Pause Menu at non-fullscreen size to verify ZERO button overflow!
        await mainWindow.webContents.executeJavaScript(`(() => {
          document.getElementById('btn-enter-lab')?.classList.add('hidden');
          document.getElementById('btn-resume-lab')?.classList.remove('hidden');
          document.getElementById('btn-reset-lab')?.classList.remove('hidden');
          document.getElementById('overlay-screen').classList.add('visible');
          document.getElementById('hud').classList.add('hidden');
        })()`);
        await wait(250);
        await snap('09_pause_menu');
        console.log('INSPECT_OK:', outDir);
      } catch (err) {
        console.error('INSPECT_ERR:', err);
        process.exitCode = 1;
      } finally {
        app.quit();
      }
    });
  }

  if (process.env.ALCHEMIA_SMOKE_TEST === '1') {
    mainWindow.webContents.once('did-finish-load', async () => {
      try {
        const res = await mainWindow.webContents.executeJavaScript(`({
          title: document.title,
          hasCanvas: !!document.getElementById('lab-canvas'),
          canvasW: document.getElementById('lab-canvas')?.width,
          canvasH: document.getElementById('lab-canvas')?.height,
          experiments: document.querySelectorAll('.exp-card').length,
          overlayVisible: document.getElementById('overlay-screen')?.classList.contains('visible')
        })`);
        console.log('SMOKE_TEST_OK:', JSON.stringify(res));
      } catch (err) {
        console.error('SMOKE_TEST_ERR:', err);
        process.exitCode = 1;
      } finally {
        app.quit();
      }
    });
  }

  const isDev = process.env.VITE_DEV_SERVER_URL;
  if (isDev) {
    mainWindow.loadURL(isDev);
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.commandLine.appendSwitch('enable-webgl2-compute-context');
app.commandLine.appendSwitch('ignore-gpu-blocklist');

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdater();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

ipcMain.on('check-for-updates', () => {
  if (autoUpdater && app.isPackaged) autoUpdater.checkForUpdatesAndNotify().catch(() => {});
  else sendUpdateStatus('latest');
});

ipcMain.on('install-update', () => {
  if (autoUpdater) autoUpdater.quitAndInstall(false, true);
});

ipcMain.on('toggle-fullscreen', () => {
  if (!mainWindow) return;
  mainWindow.setFullScreen(!mainWindow.isFullScreen());
});

ipcMain.on('quit-app', () => {
  app.quit();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
