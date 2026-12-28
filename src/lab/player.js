import * as THREE from 'three';
import { ACHIEVEMENTS, REACTION_CATALOG } from '../chemistry/reagents.js';
import { labAudio } from './audio.js';

const POUR_STEPS = [1, 2.5, 5, 10, 25, 50];

export class LabPlayer {
  constructor(camera, scene, domElement, envData, entities, onReaction) {
    this.camera = camera;
    this.scene = scene;
    this.domElement = domElement;
    this.colliders = envData.colliders;
    this.placeSurfaces = envData.placeSurfaces;
    this.benchRects = envData.benchRects || [];
    this.entities = entities;
    this.onReaction = onReaction;

    this.camera.position.set(0, 1.66, 2.25);
    this.yaw = 0;
    this.pitch = -0.14;
    this.targetYaw = 0;
    this.targetPitch = -0.14;
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;

    this.velocity = new THREE.Vector3();
    this.walkPhase = 0;

    this.keys = new Set();
    this.isLocked = false;
    this.hasEntered = false;
    this.notebookOpen = false;
    this.mapOpen = false;
    this.detailOpen = false;
    this.heldItem = null;
    this.aimedEntity = null;
    this.aimedPoint = null;
    this.aimedSurface = null;
    this.pourTilt = 0;
    this.swirlAnim = 0;
    this.pourStepIdx = 4; // 25 mL
    this.vfxSystem = null;

    // Cinematic Cutscene refs
    this.cutsceneEl = document.getElementById('cutscene-bars');
    this.cutsceneCapEl = document.getElementById('cutscene-caption');
    this.detailEl = document.getElementById('ar-detail-modal');
    this.arLookBar = document.getElementById('ar-look-bar');
    this.arLookName = document.getElementById('ar-look-name');

    // AI Smart Glasses & Achievements state
    this.glassesOwned = false;
    this.visorOn = false;
    this.activeExperiment = null;
    this.activeStepIdx = 0;
    this.manualGpsTarget = null;
    this.lastReactionSummary = '';
    this.unlockedAch = new Set(JSON.parse(localStorage.getItem('alchemia_ach') || '[]'));
    this.xp = Number(localStorage.getItem('alchemia_xp') || '0');
    this.onAchievementChange = null;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 3.8;

    // Crisp White/Red Benchtop Placement Ring
    this.placeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.045, 0.062, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    this.placeRing.rotation.x = -Math.PI / 2;
    this.placeRing.visible = false;
    this.scene.add(this.placeRing);

    // Selection Halo Ring under currently aimed item
    this.aimHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.055, 0.068, 24),
      new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.aimHalo.rotation.x = -Math.PI / 2;
    this.aimHalo.visible = false;
    this.scene.add(this.aimHalo);

    // Curved parabolic pour stream (updated dynamically from held bottle/vessel into target mouth)
    this.pourStreamMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.82,
      roughness: 0.05,
      clearcoat: 1.0,
      depthWrite: false
    });
    this.pourStream = new THREE.Mesh(new THREE.BufferGeometry(), this.pourStreamMat);
    this.pourStream.visible = false;
    this.scene.add(this.pourStream);
    this.pourTargetVessel = null;
    this.pourSplashColor = 0xe2e8f0;
    this.pourSplashAccum = 0;
    this.pourTimer = 0;

    // Sculpted Anatomical Nitrile-Gloved Lab Hand, Knuckle Detail, Wristwatch & Lab-Coat Sleeve
    this.gloveGroup = new THREE.Group();
    const gloveMat = new THREE.MeshPhysicalMaterial({ color: 0x0369a1, roughness: 0.48, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.42 });
    const knuckleMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.52, metalness: 0.04 });
    const palmShape = new THREE.Shape();
    palmShape.moveTo(-0.029, -0.024);
    palmShape.quadraticCurveTo(-0.036, 0.018, -0.025, 0.046);
    palmShape.quadraticCurveTo(0, 0.055, 0.027, 0.046);
    palmShape.quadraticCurveTo(0.036, 0.016, 0.029, -0.024);
    palmShape.closePath();
    const palmGeo = new THREE.ExtrudeGeometry(palmShape, { depth: 0.028, bevelEnabled: true, bevelThickness: 0.009, bevelSize: 0.008, bevelSegments: 4 });
    palmGeo.center();
    const palm = new THREE.Mesh(palmGeo, gloveMat);
    palm.rotation.y = Math.PI / 2.2;
    palm.position.set(0.022, -0.018, 0.046);
    this.gloveGroup.add(palm);

    // 4 sculpted 3-segment articulated fingers + knuckle ridge pads
    for (let f = 0; f < 4; f++) {
      const fGroup = new THREE.Group();
      const knk = new THREE.Mesh(new THREE.SphereGeometry(0.0076, 8, 8), knuckleMat);
      fGroup.add(knk);
      const prox = new THREE.Mesh(new THREE.CapsuleGeometry(0.0068, 0.024, 6, 12), gloveMat);
      prox.rotation.z = Math.PI / 2.1;
      prox.position.set(-0.012, 0, 0);
      fGroup.add(prox);
      const mid = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.017, 6, 12), gloveMat);
      mid.rotation.z = Math.PI / 1.65;
      mid.position.set(-0.031, -0.005, 0);
      fGroup.add(mid);
      const tip = new THREE.Mesh(new THREE.CapsuleGeometry(0.0052, 0.011, 5, 10), knuckleMat);
      tip.rotation.z = Math.PI / 1.38;
      tip.position.set(-0.042, -0.014, 0);
      fGroup.add(tip);
      const lenScale = f === 1 ? 1.08 : f === 2 ? 1.02 : f === 3 ? 0.88 : 0.96;
      fGroup.scale.set(lenScale, 1, 1);
      fGroup.position.set(-0.005, -0.024 + f * 0.0145, 0.012 + (f === 0 || f === 3 ? 0.006 : 0));
      fGroup.rotation.y = -0.18;
      this.gloveGroup.add(fGroup);
    }
    const thumbBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.0082, 0.024, 6, 12), gloveMat);
    thumbBase.rotation.set(0.55, 0.35, 0.72);
    thumbBase.position.set(-0.005, 0.02, 0.046);
    this.gloveGroup.add(thumbBase);
    const thumbTip = new THREE.Mesh(new THREE.CapsuleGeometry(0.0066, 0.018, 5, 10), knuckleMat);
    thumbTip.rotation.set(0.28, 0.45, 0.92);
    thumbTip.position.set(-0.018, 0.029, 0.036);
    this.gloveGroup.add(thumbTip);

    // Rolled nitrile cuff rim + clean matte lab-coat forearm + subtle matte wristwatch strap
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0xc2cbd4, roughness: 0.88 });
    const cuffRim = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.0055, 10, 20), gloveMat);
    cuffRim.position.set(0.032, -0.03, 0.088);
    this.gloveGroup.add(cuffRim);
    const watchBand = new THREE.Mesh(new THREE.TorusGeometry(0.0325, 0.004, 6, 18), new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.55 }));
    watchBand.position.set(0.034, -0.034, 0.105);
    this.gloveGroup.add(watchBand);
    const watchCase = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.018, 0.008), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.38, metalness: 0.75 }));
    watchCase.position.set(0.026, -0.004, 0.105);
    this.gloveGroup.add(watchCase);
    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.17, 18), cuffMat);
    wrist.rotation.x = Math.PI / 2.1;
    wrist.rotation.z = -0.12;
    wrist.position.set(0.038, -0.044, 0.17);
    this.gloveGroup.add(wrist);
    this.gloveGroup.visible = false;
    this.scene.add(this.gloveGroup);
    this.saltShakeAnim = 0;
    this.freeCursorMode = false;
    this.cursorPillEl = document.getElementById('cursor-pill');
    this.cursorBtnEl = document.getElementById('btn-cursor-hud');
    this.cursorPillEl?.addEventListener('click', () => this.toggleCursorLock());
    this.cursorBtnEl?.addEventListener('click', () => this.toggleCursorLock());

    // 3D AR Target Indicator above active GPS target (Holographic Blue Diamond + Pulse Ring)
    this.arBeacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.052, 0),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true })
    );
    this.arBeacon.visible = false;
    this.scene.add(this.arBeacon);
    this.arBeaconRing = new THREE.Mesh(
      new THREE.RingGeometry(0.06, 0.075, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    this.arBeaconRing.rotation.x = -Math.PI / 2;
    this.arBeaconRing.visible = false;
    this.scene.add(this.arBeaconRing);
    this.arTargetEntity = null;
    this.arContextHint = '';
    this.zoomFov = 18;
    this._lastScanEnt = null;
    this.cutscene = {
      active: false,
      returning: false,
      timer: 0,
      duration: 0.9,
      fov: 38,
      yaw: 0,
      pitch: 0,
      targetPos: new THREE.Vector3(),
      orbitBaseAngle: 0,
      orbitRad: 0.65,
      orbitHeight: 1.24,
      camPos: new THREE.Vector3(),
      savedPos: new THREE.Vector3(),
      savedYaw: 0,
      savedPitch: -0.14
    };

    // HUD refs
    this.hudEl = document.getElementById('hud');
    this.overlayEl = document.getElementById('overlay-screen');
    this.notebookEl = document.getElementById('notebook-modal');
    this.mapEl = document.getElementById('map-modal');
    this.visorEl = document.getElementById('ar-visor');
    this.visorBtn = document.getElementById('btn-visor-hud');
    this.pinnedEl = document.getElementById('pinned-book');
    this.crosshairEl = document.getElementById('crosshair');
    this.inspectCard = document.getElementById('inspect-card');
    this.inspectName = document.getElementById('inspect-name');
    this.inspectBadge = document.getElementById('inspect-badge');
    this.inspectDetails = document.getElementById('inspect-details');
    this.inspectActions = document.getElementById('inspect-actions');
    this.heldCard = document.getElementById('held-card');
    this.heldName = document.getElementById('held-name');
    this.heldContents = document.getElementById('held-contents');
    this.zoneEl = document.getElementById('hud-zone');
    this.pourHudEl = document.getElementById('hud-pour');
    this.fpsHudEl = document.getElementById('hud-fps');
    this.xpEl = document.getElementById('hud-xp');
    this.rankEl = document.getElementById('hud-rank');

    // AR Visor DOM refs
    this.worldMarkerEl = document.getElementById('ar-world-marker');
    this.markerNameEl = document.getElementById('ar-marker-name');
    this.markerDistEl = document.getElementById('ar-marker-dist');
    this.markerHintEl = document.getElementById('ar-marker-hint');
    this.edgeArrowEl = document.getElementById('ar-edge-arrow');
    this.edgeGlyphEl = document.getElementById('ar-edge-glyph');
    this.edgeLabelEl = document.getElementById('ar-edge-label');
    this.arContextEl = document.getElementById('ar-context-action');
    this.arPredictEl = document.getElementById('ar-predict');
    this.arRadarTargetEl = document.getElementById('ar-radar-target');
    this.radarCanvas = document.getElementById('ar-radar');
    this.radarCtx = this.radarCanvas ? this.radarCanvas.getContext('2d') : null;

    this._hudTimer = 0;
    this._radarTimer = 0;
    this._fpsFrames = 0;
    this._fpsTimer = 0;
    this._lastInspectKey = '';
    this._tmpVec = new THREE.Vector3();
    this._tmpVec2 = new THREE.Vector3();
    this._tmpProj = new THREE.Vector3();
    this._tmpFwd = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
    this._tmpIn = new THREE.Vector3();
    this.arTeleEl = document.getElementById('ar-telemetry');
    this.arTelePhEl = document.getElementById('ar-tele-ph');
    this.arTeleTempEl = document.getElementById('ar-tele-temp');
    this.arTeleHazEl = document.getElementById('ar-tele-haz');
    this.arPhFillEl = document.getElementById('ar-ph-fill');
    this.arLastRxnEl = document.getElementById('ar-last-rxn');
    this.arBearingEl = document.getElementById('ar-bearing');
    this.arCompassDirEl = document.getElementById('ar-compass-dir');
    this.arModePillEl = document.getElementById('ar-mode-pill');
    this.arLookKeysEl = document.getElementById('ar-look-keys');
    this.sparkCanvas = document.getElementById('ar-sparkline');
    this.sparkCtx = this.sparkCanvas ? this.sparkCanvas.getContext('2d') : null;
    this.visorMode = 'GUIDE'; // 'GUIDE' | 'MINIMAL' | 'QUIZ'
    this._phHistory = [];
    this._tempHistory = [];
    this.arModePillEl?.addEventListener('click', () => this.cycleVisorMode());

    this._bindEvents();
    this._updatePourHud();
    this._updateRankHud();
  }

  get pourVolume() {
    return POUR_STEPS[this.pourStepIdx];
  }

  _updatePourHud() {
    if (this.pourHudEl) this.pourHudEl.textContent = `${this.pourVolume} mL`;
  }

  _updateRankHud() {
    if (this.xpEl) this.xpEl.textContent = `${this.xp} XP`;
    const rank =
      this.xp >= 600
        ? 'ALCHEMIA MASTER'
        : this.xp >= 380
        ? 'PRINCIPAL INVESTIGATOR'
        : this.xp >= 200
        ? 'SENIOR CHEMIST'
        : this.xp >= 90
        ? 'JEE ANALYST'
        : 'LAB APPRENTICE';
    if (this.rankEl) this.rankEl.textContent = rank;
  }

  unlockAchievement(id) {
    if (!id || this.unlockedAch.has(id)) return;
    const ach = ACHIEVEMENTS.find((a) => a.id === id);
    if (!ach) return;
    this.unlockedAch.add(id);
    this.xp += ach.xp;
    localStorage.setItem('alchemia_ach', JSON.stringify([...this.unlockedAch]));
    localStorage.setItem('alchemia_xp', String(this.xp));
    this._updateRankHud();
    labAudio.playBeep(1760);
    this.notify(`Achievement Unlocked: ${ach.title} (+${ach.xp} XP)`, 'ach');
    if (this.onAchievementChange) this.onAchievementChange();
  }

  _cyclePour(delta) {
    this.pourStepIdx = Math.max(0, Math.min(POUR_STEPS.length - 1, this.pourStepIdx + delta));
    this._updatePourHud();
    labAudio.playBeep(880 + this.pourStepIdx * 90);
  }

  _bindEvents() {
    document.addEventListener('pointerlockchange', () => {
      this.isLocked = document.pointerLockElement === this.domElement;
      if (this.isLocked) {
        this.hasEntered = true;
        this.freeCursorMode = false;
        this.cursorPillEl?.classList.add('hidden');
        this.cursorBtnEl?.classList.remove('active');
        this.overlayEl.classList.remove('visible');
        this.hudEl.classList.remove('hidden');
      } else if (this.freeCursorMode) {
        // Keep the live 3D lab HUD visible so user can click ANY top-right button freely!
        this.overlayEl.classList.remove('visible');
        this.hudEl.classList.remove('hidden');
        this.cursorPillEl?.classList.remove('hidden');
        this.cursorBtnEl?.classList.add('active');
      } else if (!this.notebookOpen && !this.mapOpen && !this.detailOpen) {
        if (this.hasEntered) {
          document.getElementById('btn-enter-lab')?.classList.add('hidden');
          document.getElementById('btn-resume-lab')?.classList.remove('hidden');
          document.getElementById('btn-reset-lab')?.classList.remove('hidden');
        }
        this.overlayEl.classList.add('visible');
        this.hudEl.classList.add('hidden');
      }
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.isLocked || this.cutscene.active) return;
      const zoomScale = this.keys.has('KeyC') ? (this.zoomFov / 64) * 0.75 : 1.0;
      const sens = 0.00175 * zoomScale;
      this.targetYaw -= e.movementX * sens;
      this.targetPitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, this.targetPitch - e.movementY * sens));
    });

    window.addEventListener('wheel', (e) => {
      if (!this.isLocked) return;
      if (this.keys.has('KeyC')) {
        this.zoomFov = Math.max(12, Math.min(50, this.zoomFov + (e.deltaY > 0 ? 4 : -4)));
      } else {
        this._cyclePour(e.deltaY < 0 ? 1 : -1);
      }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') {
        if (e.code === 'Escape') document.activeElement.blur();
        return;
      }

      const code = e.code;
      this.keys.add(code);

      if (code === 'F11') {
        e.preventDefault();
        window.alchemiaDesktop?.toggleFullscreen();
        return;
      }
      if (code === 'KeyU' || code === 'AltLeft') {
        e.preventDefault();
        this.toggleCursorLock();
        return;
      }
      if (code === 'KeyK') {
        const muted = labAudio.toggleMute();
        const btn = document.getElementById('btn-audio-hud');
        if (btn) btn.textContent = muted ? 'SOUND: OFF [K]' : 'SOUND: ON [K]';
        this.notify(muted ? 'Lab Audio Muted [K]' : 'Lab Audio Enabled [K]');
        return;
      }
      if (code === 'KeyL') {
        this.toggleNotebook();
        return;
      }
      if (code === 'KeyM') {
        this.toggleMap();
        return;
      }
      if (code === 'KeyV') {
        this.toggleSmartGlasses();
        return;
      }
      if (code === 'KeyI') {
        this.toggleInspectDetail();
        return;
      }
      if (code === 'KeyN' && this.visorOn && this.activeExperiment?.arSteps) {
        this.activeStepIdx = Math.min(this.activeExperiment.arSteps.length, this.activeStepIdx + 1);
        this._renderArSteps();
        this._resolveArTarget();
        labAudio.playBeep(1420);
        return;
      }
      if (code === 'KeyB' && this.visorOn && this.activeExperiment?.arSteps) {
        this.activeStepIdx = Math.max(0, this.activeStepIdx - 1);
        this._renderArSteps();
        this._resolveArTarget();
        labAudio.playBeep(980);
        return;
      }
      if (code === 'KeyX' && this.visorOn && this.arTargetEntity) {
        this.teleportNearTarget(this.arTargetEntity);
        return;
      }
      if (code === 'Space' && this.cutscene.active) {
        e.preventDefault();
        this.endCutscene();
        return;
      }
      if (code === 'Tab') {
        e.preventDefault();
        if (this.notebookOpen) this.pinBookAndPlay();
        else if (!this.pinnedEl.classList.contains('hidden')) this.pinnedEl.classList.add('hidden');
        else if (this.activeExperiment) this.pinnedEl.classList.remove('hidden');
        return;
      }
      if (code === 'Escape') {
        if (this.detailOpen) this.toggleInspectDetail(false);
        else if (this.notebookOpen) this.toggleNotebook(false);
        else if (this.mapOpen) this.toggleMap(false);
        return;
      }

      if (!this.isLocked) return;

      if (code === 'KeyE') this.handleInteract();
      else if (code === 'KeyF' || code === 'KeyG') this.handlePour();
      else if (code === 'KeyQ') this.handleRinse();
      else if (code === 'KeyR') this.handleDropOrReset();
      else if (code === 'KeyT') this.handleSwirl();
      else if (code === 'BracketLeft') this._cyclePour(-1);
      else if (code === 'BracketRight') this._cyclePour(1);
      else if (/^Digit[1-6]$/.test(code)) {
        const idx = Number(code.slice(5)) - 1;
        if (idx >= 0 && idx < POUR_STEPS.length) {
          this.pourStepIdx = idx;
          this._updatePourHud();
          labAudio.playBeep(880 + idx * 90);
        }
      }
    });

    window.addEventListener('keyup', (e) => this.keys.delete(e.code));

    this.domElement.addEventListener('mousedown', (e) => {
      if (!this.isLocked && !this.notebookOpen && !this.mapOpen && !this.overlayEl.classList.contains('visible')) {
        this.lock();
      } else if (this.isLocked) {
        if (e.button === 0) this.handleInteract();
        else if (e.button === 2) this.handlePour();
      }
    });

    this.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  lock() {
    this.notebookOpen = false;
    this.mapOpen = false;
    this.detailOpen = false;
    this.notebookEl.classList.add('hidden');
    this.mapEl.classList.add('hidden');
    this.detailEl?.classList.add('hidden');
    this.domElement.requestPointerLock();
  }

  triggerCutscene(targetPos, caption, duration = 0.9, fov = 38) {
    if (this.cutscenesEnabled === false || !targetPos || !this.isLocked) return;
    if (!this.cutscene.active && !this.cutscene.returning) {
      this.cutscene.savedPos.copy(this.camera.position);
      this.cutscene.savedYaw = this.yaw;
      this.cutscene.savedPitch = this.pitch;
    }
    // Dolly camera in to a dramatic macro close-up angle facing the reacting vessel
    const away = this.cutscene.savedPos.clone().sub(targetPos);
    away.y = 0;
    const dist = away.length();
    if (dist > 0.05) away.divideScalar(dist);
    else away.set(0, 0, 1);

    const side = new THREE.Vector3(-away.z, 0, away.x).multiplyScalar(0.16);
    const camPos = targetPos.clone().addScaledVector(away, Math.min(0.62, Math.max(0.42, dist * 0.55))).add(side);
    camPos.y = Math.max(1.12, targetPos.y + 0.28);

    const dx = targetPos.x - camPos.x;
    const dz = targetPos.z - camPos.z;
    const dy = (targetPos.y + 0.07) - camPos.y;
    const horiz = Math.max(0.01, Math.hypot(dx, dz));

    this.cutscene.active = true;
    this.cutscene.returning = false;
    this.cutscene.timer = duration;
    this.cutscene.duration = duration;
    this.cutscene.fov = fov;
    this.cutscene.targetPos.copy(targetPos);
    this.cutscene.orbitRad = Math.min(0.72, Math.max(0.48, dist * 0.6));
    this.cutscene.orbitBaseAngle = Math.atan2(camPos.x - targetPos.x, camPos.z - targetPos.z);
    this.cutscene.orbitHeight = camPos.y;
    this.cutscene.camPos.copy(camPos);
    this.cutscene.yaw = Math.atan2(-dx, -dz);
    this.cutscene.pitch = Math.max(-1.0, Math.min(0.6, Math.atan2(dy, horiz)));

    this.hudEl.classList.add('hidden');
    if (this.cutsceneEl) this.cutsceneEl.classList.remove('hidden');
    if (this.cutsceneCapEl) this.cutsceneCapEl.textContent = caption;
  }

  endCutscene(immediate = false) {
    if (!this.cutscene.active && !this.cutscene.returning) return;
    if (immediate) {
      this.cutscene.active = false;
      this.cutscene.returning = false;
      this.camera.position.copy(this.cutscene.savedPos);
      this.cutsceneEl?.classList.add('hidden');
      if (this.isLocked && !this.notebookOpen && !this.mapOpen && !this.detailOpen) {
        this.hudEl.classList.remove('hidden');
      }
      return;
    }
    this.cutscene.active = false;
    this.cutscene.returning = true;
    this.cutscene.timer = 0.34;
    this.cutsceneEl?.classList.add('hidden');
  }

  toggleInspectDetail(forceState = null) {
    const target = this.aimedEntity || this.heldItem;
    const next = forceState !== null ? forceState : !this.detailOpen;
    if (next && !target) {
      this.notify('Aim at or hold a reagent, vessel, or equipment to inspect [I].', 'warn');
      return;
    }
    this.detailOpen = next;
    this.notebookOpen = false;
    this.mapOpen = false;
    this.notebookEl.classList.add('hidden');
    this.mapEl.classList.add('hidden');

    if (next) {
      if (document.pointerLockElement) document.exitPointerLock();
      this.overlayEl.classList.remove('visible');
      this.detailEl?.classList.remove('hidden');
      this._renderInspectDetail(target);
    } else {
      this.detailEl?.classList.add('hidden');
      this.lock();
    }
  }

  _renderInspectDetail(ent) {
    const badgeEl = document.getElementById('detail-badge');
    const titleEl = document.getElementById('detail-title');
    const bodyEl = document.getElementById('detail-body');
    if (!badgeEl || !titleEl || !bodyEl) return;

    badgeEl.textContent = `SMART GLASSES SCAN // ${ent.badge || ent.type.toUpperCase()}`;
    titleEl.textContent = ent.name;

    if (ent.type === 'bottle') {
      const r = ent.reagent;
      const [h, f, rx] = (r.hazard || '0-0-0').split('-');
      const matches = REACTION_CATALOG.filter((c) => c.eq.includes(r.formula) || c.name.includes(r.formula) || c.note.includes(r.formula)).slice(0, 6);
      bodyEl.innerHTML = `
        <div class="detail-grid">
          <div class="detail-stat"><div class="detail-stat-k">FORMULA &amp; STATE</div><div class="detail-stat-v">${r.formula} (${r.state})</div></div>
          <div class="detail-stat"><div class="detail-stat-k">CONCENTRATION</div><div class="detail-stat-v">${r.molarity} M • ρ = ${r.density} g/mL</div></div>
          <div class="detail-stat"><div class="detail-stat-k">NOMINAL pH</div><div class="detail-stat-v">${r.pH.toFixed(1)} (${r.kind.toUpperCase()})</div></div>
          <div class="detail-stat"><div class="detail-stat-k">NFPA 704 HAZARD</div><div class="detail-stat-v">Health ${h} • Fire ${f} • React ${rx}</div></div>
        </div>
        <div class="detail-rxn-list">
          <b>COMPATIBLE LAB REACTIONS:</b><br/><br/>
          ${matches.length ? matches.map((m) => `• <b>${m.name}</b>: ${m.eq}`).join('<br/>') : '• Universal reagent / solvent for dilutions & aqueous tests.'}
        </div>
      `;
    } else if (ent.type === 'vessel') {
      const m = ent.mixture;
      const comps = Object.entries(m.components).map(([k, v]) => `${k}: ${v.toFixed(1)} mL`).join(' | ') || 'Empty';
      const precs = m.precipitates.map((p) => `${p.name} (${p.formula}, ${p.grams.toFixed(2)} g)`).join(', ') || 'None';
      bodyEl.innerHTML = `
        <div class="detail-grid">
          <div class="detail-stat"><div class="detail-stat-k">VOLUME &amp; CAPACITY</div><div class="detail-stat-v">${m.totalVolumeMl.toFixed(1)} / ${m.capacityMl} mL</div></div>
          <div class="detail-stat"><div class="detail-stat-k">LIVE pH &amp; TEMP</div><div class="detail-stat-v">pH ${m.pH.toFixed(2)} • ${m.temperature.toFixed(1)} °C</div></div>
          <div class="detail-stat"><div class="detail-stat-k">ANALYTICAL MASS</div><div class="detail-stat-v">${m.totalMassGrams.toFixed(3)} g</div></div>
          <div class="detail-stat"><div class="detail-stat-k">PRECIPITATES</div><div class="detail-stat-v">${precs}</div></div>
        </div>
        <div class="detail-rxn-list">
          <b>INTERNAL COMPOSITION:</b><br/>${comps}
          ${m.lastEquation ? `<br/><br/><b>LAST REACTION:</b><br/>${m.lastEquation}` : ''}
        </div>
      `;
    } else {
      let extraCurve = '';
      if (ent.equipKind === 'burette' && ent.curvePoints?.length >= 2) {
        const pts = ent.curvePoints;
        const maxV = Math.max(20, pts[pts.length - 1].vol);
        const poly = pts
          .map((p) => {
            const x = 18 + (p.vol / maxV) * 264;
            const y = 112 - (Math.max(0, Math.min(14, p.ph)) / 14) * 96;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(' ');
        extraCurve = `
          <div class="detail-rxn-list" style="margin-top:8px;">
            <b>LIVE TITRATION CURVE (pH vs mL TITRANT):</b><br/>
            <svg viewBox="0 0 300 126" style="width:100%;height:130px;margin-top:6px;background:#040b16;border-radius:4px;">
              <line x1="18" y1="64" x2="282" y2="64" stroke="#1e293b" stroke-dasharray="3,3"/>
              <line x1="18" y1="16" x2="18" y2="112" stroke="#475569"/>
              <line x1="18" y1="112" x2="282" y2="112" stroke="#475569"/>
              <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${poly}"/>
              <text x="22" y="24" fill="#94a3b8" font-size="10">pH 14</text>
              <text x="22" y="108" fill="#94a3b8" font-size="10">pH 0 • V=${maxV.toFixed(1)}mL</text>
            </svg>
          </div>`;
      }
      bodyEl.innerHTML = `
        <div class="detail-rxn-list">
          <b>INSTRUMENT / APPARATUS TELEMETRY:</b><br/><br/>
          ${(ent.getDetails ? ent.getDetails() : ent.name).replace(/\n/g, '<br/>')}
        </div>
        ${extraCurve}
      `;
    }
  }

  toggleNotebook(forceState = null) {
    const next = forceState !== null ? forceState : !this.notebookOpen;
    this.notebookOpen = next;
    this.mapOpen = false;
    this.mapEl.classList.add('hidden');
    if (next) {
      if (document.pointerLockElement) document.exitPointerLock();
      this.overlayEl.classList.remove('visible');
      this.notebookEl.classList.remove('hidden');
      this.hudEl.classList.remove('hidden');
    } else {
      this.notebookEl.classList.add('hidden');
      this.lock();
    }
  }

  pinBookAndPlay() {
    if (!this.activeExperiment) {
      this.notify('Select an experiment in the Lab Book first to pin it.', 'warn');
      return;
    }
    document.getElementById('pinned-title').textContent = this.activeExperiment.title;
    document.getElementById('pinned-eq').textContent = this.activeExperiment.equation;
    this._renderPinnedChecklist();
    this.pinnedEl.classList.remove('hidden');
    this.toggleNotebook(false);
  }

  _renderPinnedChecklist() {
    const stepsEl = document.getElementById('pinned-steps');
    const progEl = document.getElementById('pinned-prog-fill');
    if (!stepsEl || !this.activeExperiment) return;
    const steps = this.activeExperiment.arSteps || [];
    if (progEl && steps.length > 0) {
      progEl.style.width = `${Math.min(100, Math.round((this.activeStepIdx / steps.length) * 100))}%`;
    }
    if (steps.length === 0) {
      stepsEl.textContent = this.activeExperiment.steps;
      return;
    }
    stepsEl.innerHTML = steps
      .map((s, idx) => {
        const cls = idx < this.activeStepIdx ? 'done' : idx === this.activeStepIdx ? 'current' : '';
        const mark = idx < this.activeStepIdx ? '✓' : idx === this.activeStepIdx ? '▸' : `${idx + 1}.`;
        return `<div class="pinned-step-row ${cls}"><span>${mark}</span><span>${s.text}</span></div>`;
      })
      .join('');
  }

  teleportNearTarget(ent) {
    if (!ent?.mesh) return;
    const wp = new THREE.Vector3();
    ent.mesh.getWorldPosition(wp);
    // Pick a collision-free standing spot ~1.05m around the target facing directly at it
    const candidates = [
      [wp.x, wp.z + 1.05],
      [wp.x, wp.z - 1.05],
      [wp.x + 1.05, wp.z],
      [wp.x - 1.05, wp.z],
      [wp.x + 0.85, wp.z + 0.85],
      [wp.x - 0.85, wp.z + 0.85]
    ];
    let sx = wp.x;
    let sz = wp.z + 1.1;
    for (const [cx, cz] of candidates) {
      if (!this._collides(cx, cz)) { sx = cx; sz = cz; break; }
    }
    const yaw = Math.atan2(sx - wp.x, sz - wp.z);
    this.camera.position.set(sx, 1.66, sz);
    this.velocity.set(0, 0, 0);
    this.yaw = yaw;
    this.targetYaw = yaw;
    this.pitch = -0.22;
    this.targetPitch = -0.22;
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.updateZoneLabel();
    labAudio.playScanLock();
    this.notify(`Moved to ${ent.name}.`);
  }

  toggleMap(forceState = null) {
    const next = forceState !== null ? forceState : !this.mapOpen;
    this.mapOpen = next;
    this.notebookOpen = false;
    this.notebookEl.classList.add('hidden');
    if (next) {
      if (document.pointerLockElement) document.exitPointerLock();
      this.overlayEl.classList.remove('visible');
      this.mapEl.classList.remove('hidden');
      this.hudEl.classList.add('hidden');
    } else {
      this.mapEl.classList.add('hidden');
      this.lock();
    }
  }

  wearSmartGlasses(glassesEntity) {
    if (glassesEntity) glassesEntity.mesh.visible = false;
    this.glassesOwned = true;
    this.visorOn = true;
    this.visorEl.classList.remove('hidden');
    this.visorBtn?.classList.add('active');
    this._playVisorBoot();
    this.unlockAchievement('ar_visor');
    this._resolveArTarget();
    this.notify('Northwind AI Smart Glasses equipped! Radar & 3D AR Navigation online.');
  }

  toggleSmartGlasses() {
    this.glassesOwned = true;
    this.visorOn = !this.visorOn;
    this.visorEl.classList.toggle('hidden', !this.visorOn);
    this.visorBtn?.classList.toggle('active', this.visorOn);
    if (this.visorOn) {
      this._playVisorBoot();
      this.unlockAchievement('ar_visor');
      this._resolveArTarget();
      this._drawRadar();
    }
    labAudio.playBeep(this.visorOn ? 1480 : 740);
  }

  cycleVisorMode() {
    const order = ['GUIDE', 'MINIMAL', 'QUIZ'];
    this.visorMode = order[(order.indexOf(this.visorMode) + 1) % order.length];
    if (this.arModePillEl) this.arModePillEl.textContent = this.visorMode;
    const dock = this.visorEl?.querySelector('.ar-dock');
    if (dock) dock.classList.toggle('hidden', this.visorMode === 'MINIMAL');
    this.notify(`Smart Glasses Mode: ${this.visorMode}${this.visorMode === 'QUIZ' ? ' (Predictions hidden for practice!)' : ''}`);
  }

  _drawSparkline(ph, temp) {
    if (!this.sparkCtx || !this.sparkCanvas) return;
    this._phHistory.push(ph);
    this._tempHistory.push(temp);
    if (this._phHistory.length > 48) this._phHistory.shift();
    if (this._tempHistory.length > 48) this._tempHistory.shift();
    const ctx = this.sparkCtx;
    const w = this.sparkCanvas.width;
    const h = this.sparkCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(148,163,184,0.18)';
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
    const plot = (arr, minV, maxV, color) => {
      if (arr.length < 2) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < arr.length; i++) {
        const x = (i / 47) * w;
        const y = h - 3 - Math.max(0, Math.min(1, (arr[i] - minV) / (maxV - minV))) * (h - 6);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    plot(this._phHistory, 0, 14, '#38bdf8');
    plot(this._tempHistory, 10, 105, '#f97316');
  }

  _playVisorBoot() {
    const seq = document.getElementById('ar-boot-seq');
    labAudio.playVisorBoot();
    if (!seq) return;
    seq.classList.remove('hidden');
    clearTimeout(this._bootSeqTimer);
    this._bootSeqTimer = setTimeout(() => seq.classList.add('hidden'), 650);
  }

  setGpsWaypoint(entity) {
    this.manualGpsTarget = entity;
    this.activeExperiment = null;
    if (!this.visorOn) this.toggleSmartGlasses();
    this._renderArSteps();
    this._resolveArTarget();
    this.toggleMap(false);
    this.notify(`Smart Glasses GPS locked onto: ${entity.name}`);
  }

  startGuidedExperiment(exp) {
    this.manualGpsTarget = null;
    this.activeExperiment = exp;
    this.activeStepIdx = 0;
    if (!this.visorOn) this.toggleSmartGlasses();
    this._renderArSteps();
    this._resolveArTarget();
    this.notify(`Smart Glasses Tracking: ${exp.title}`);
  }

  _renderArSteps() {
    const nameEl = document.getElementById('ar-exp-name');
    const listEl = document.getElementById('ar-step-list');
    if (this.manualGpsTarget) {
      nameEl.textContent = `GPS: ${this.manualGpsTarget.name}`;
      listEl.innerHTML = `<div class="ar-step current"><span>▸</span><span>Follow the Blue AR Marker &amp; Radar vector to ${this.manualGpsTarget.name}.</span></div>`;
      return;
    }
    if (!this.activeExperiment) {
      nameEl.textContent = 'FREE MODE';
      listEl.innerHTML = `<div class="ar-step">Choose a protocol in Lab Book [L] or lock a target in GPS [M].</div>`;
      return;
    }
    nameEl.textContent = this.activeExperiment.title;
    const steps = this.activeExperiment.arSteps || [];
    listEl.innerHTML = steps
      .map((s, idx) => {
        const cls = idx < this.activeStepIdx ? 'done' : idx === this.activeStepIdx ? 'current' : '';
        const icon = idx < this.activeStepIdx ? '✓' : idx === this.activeStepIdx ? '▸' : '○';
        return `<div class="ar-step ${cls}"><span>${icon}</span><span>${s.text}</span></div>`;
      })
      .join('');
    this._renderPinnedChecklist();
  }

  _describeLocation(ent) {
    if (!ent?.mesh) return 'Lab';
    const p = ent.mesh.position;
    if (p.z < -7.5) return p.x > 2.0 ? 'Fume Hoods' : 'Analytical Bench';
    if (p.z > 2.5) return 'Salt & Organic Island';
    if (p.x < -8.0) return 'Prep Bench';
    if (p.x > 8.0) return 'Wet Sink Bench';
    return 'Central Island';
  }

  _findNearestEntity(predicate) {
    let best = null;
    let bestDist = Infinity;
    for (const ent of this.entities) {
      if (!ent.mesh || !ent.mesh.visible || ent === this.heldItem) continue;
      if (predicate(ent)) {
        const d = this.camera.position.distanceTo(ent.mesh.position);
        if (d < bestDist) { bestDist = d; best = ent; }
      }
    }
    return best;
  }

  _resolveArTarget() {
    if (this.manualGpsTarget) {
      this.arTargetEntity = this.manualGpsTarget;
      this.arContextHint = `Walk to ${this.manualGpsTarget.name} & press [E]`;
      if (this.arContextEl) this.arContextEl.textContent = this.arContextHint;
      if (this.arRadarTargetEl) this.arRadarTargetEl.textContent = this.manualGpsTarget.badge || 'GPS';
      return;
    }

    if (!this.activeExperiment || !this.activeExperiment.arSteps) {
      this.arTargetEntity = null;
      this.arBeacon.visible = false;
      this.arContextHint = 'Open Lab Book [L] or GPS [M] to set a Smart Glasses target.';
      if (this.arContextEl) this.arContextEl.textContent = this.arContextHint;
      if (this.arRadarTargetEl) this.arRadarTargetEl.textContent = 'IDLE';
      return;
    }

    const step = this.activeExperiment.arSteps[this.activeStepIdx];
    if (!step) {
      this.arTargetEntity = null;
      this.arBeacon.visible = false;
      this.arContextHint = 'Protocol Complete! Record notes in Lab Journal [L].';
      if (this.arContextEl) this.arContextEl.textContent = this.arContextHint;
      if (this.arRadarTargetEl) this.arRadarTargetEl.textContent = 'DONE';
      return;
    }

    let target = null;
    let hint = step.text;

    if (step.targetReagent) {
      // Smart Context: if player is ALREADY holding the needed reagent bottle, point to nearest vessel!
      if (this.heldItem?.type === 'bottle' && this.heldItem.reagentId === step.targetReagent) {
        target = this._findNearestEntity((e) => e.type === 'vessel');
        hint = `Aim at this vessel & press [F] to dispense ${this.heldItem.reagent.formula}`;
      } else {
        target = this._findNearestEntity((e) => e.type === 'bottle' && e.reagentId === step.targetReagent);
        hint = target ? `Pick up ${target.name} (${this._describeLocation(target)}) [E] or [X] Go` : step.text;
      }
    } else if (step.targetEquip) {
      target = this._findNearestEntity((e) => e.equipKind === step.targetEquip);
      if (this.heldItem?.type === 'vessel' && target && !target.slot?.occupant) {
        hint = `Place vessel onto ${target.name} (${this._describeLocation(target)}) [E]`;
      } else if (target) {
        hint = `Use ${target.name} (${this._describeLocation(target)}) [E / F] or [X] Go`;
      }
    } else if (step.targetKind) {
      target = this._findNearestEntity((e) => e.type === step.targetKind);
      hint = target ? `Pick up ${target.name} (${this._describeLocation(target)}) [E] or [X] Go` : step.text;
    }

    this.arTargetEntity = target;
    this.arContextHint = hint;
    if (this.arContextEl) this.arContextEl.textContent = hint;
    if (this.arRadarTargetEl) this.arRadarTargetEl.textContent = target ? (target.badge || 'LOCK') : 'SCAN';
  }

  checkArProgress({ reagentId = null, equipKind = null, kind = null }) {
    if (this.manualGpsTarget && this.aimedEntity === this.manualGpsTarget) {
      this.manualGpsTarget = null;
      this._renderArSteps();
      this._resolveArTarget();
      return;
    }
    if (!this.activeExperiment?.arSteps) return;
    const step = this.activeExperiment.arSteps[this.activeStepIdx];
    if (!step) return;
    const matched =
      (step.targetReagent && reagentId === step.targetReagent) ||
      (step.targetEquip && equipKind === step.targetEquip) ||
      (step.targetKind && kind === step.targetKind);
    if (matched) {
      this.activeStepIdx++;
      labAudio.playBeep(1640);
      if (this.activeStepIdx >= this.activeExperiment.arSteps.length) {
        this.xp += 35;
        localStorage.setItem('alchemia_xp', String(this.xp));
        this._updateRankHud();
        this.notify(`Guided Protocol Complete: ${this.activeExperiment.title} (+35 XP)!`, 'ach');
      }
      this._renderArSteps();
    }
    this._resolveArTarget();
  }

  teleportTo(x, z, yaw = 0) {
    this.camera.position.set(x, 1.66, z);
    this.velocity.set(0, 0, 0);
    this.yaw = yaw;
    this.targetYaw = yaw;
    this.pitch = -0.14;
    this.targetPitch = -0.14;
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.toggleMap(false);
    this.updateZoneLabel();
  }

  notify(msg, type = 'info') {
    if (type === 'rxn' || type === 'warn') this.lastReactionSummary = msg;
    const feed = document.getElementById('reaction-feed');
    if (!feed) return;
    const toast = document.createElement('div');
    toast.className = `reaction-toast ${type}`;
    toast.textContent = msg;
    feed.prepend(toast);
    while (feed.children.length > 4) feed.removeChild(feed.lastChild);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s';
      setTimeout(() => toast.remove(), 400);
    }, 5200);
  }

  pickUp(item) {
    if (this.heldItem) return;
    if (item.placedSlot) {
      item.placedSlot.occupant = null;
      item.placedSlot = null;
    }
    item.mesh.rotation.set(0, 0, 0);
    if (item.contactShadow) item.contactShadow.visible = false;
    this.heldItem = item;
    labAudio.playGlassClink(1.1);
    this.updateHeldHud();
    this.checkArProgress({ kind: item.type });
    this._resolveArTarget();
  }

  placeHeldInSlot(slot) {
    if (!this.heldItem || slot.occupant) return;
    const item = this.heldItem;
    this.heldItem = null;
    item.placedSlot = slot;
    slot.occupant = item;
    item.mesh.position.copy(slot.worldPos);
    item.mesh.rotation.set(0, 0, 0);
    if (item.contactShadow) item.contactShadow.visible = true;
    labAudio.playGlassClink(0.92);
    this.updateHeldHud();
    this.notify(`Placed ${item.name} onto ${slot.owner.name}.`);
    this.checkArProgress({ equipKind: slot.owner.equipKind });
    this._resolveArTarget();
  }

  placeHeldAt(pos) {
    if (!this.heldItem) return;
    const item = this.heldItem;
    this.heldItem = null;
    item.placedSlot = null;
    item.mesh.position.copy(pos);
    item.mesh.rotation.set(0, 0, 0);
    if (item.contactShadow) item.contactShadow.visible = true;
    if (item.capMesh) item.capMesh.position.set(0, item.capHomeY, 0);
    labAudio.playGlassClink(0.95);
    this.updateHeldHud();
    this._resolveArTarget();
  }

  handleInteract() {
    const target = this.aimedEntity;
    if (target) {
      if (target.type === 'smartglasses') {
        target.interact(this);
        return;
      }
      if (target.type === 'equipment' || target.type === 'fumehood' || target.type === 'faucet') {
        target.interact(this);
        this.updateHeldHud();
        this.checkArProgress({ equipKind: target.equipKind });
        return;
      }
      if (target.type === 'vessel' || target.type === 'bottle' || target.type === 'flameloop' || target.type === 'thermocouple') {
        if (!this.heldItem) {
          this.pickUp(target);
          return;
        }
        if (this.aimedSurface && this.aimedPoint) {
          this.placeHeldAt(this.aimedPoint);
          return;
        }
      }
    }
    if (this.heldItem && this.aimedSurface && this.aimedPoint) {
      this.placeHeldAt(this.aimedPoint);
    }
  }

  toggleCursorLock() {
    if (this.isLocked) {
      this.freeCursorMode = true;
      document.exitPointerLock?.();
      this.notify('Cursor Unlocked — click any top-right button, or press [U] to resume.');
    } else {
      this.freeCursorMode = false;
      this.cursorPillEl?.classList.add('hidden');
      this.cursorBtnEl?.classList.remove('active');
      this.lock();
    }
  }

  handlePour() {
    const target = this.aimedEntity;
    if (!this.heldItem) {
      if (target?.equipKind === 'burette' && target.dripPrecision) {
        target.dripPrecision(this);
      }
      return;
    }

    if (this.heldItem.type === 'thermocouple') {
      if (target?.type === 'vessel') {
        this.heldItem.measureVessel(target, this);
        this.pourTilt = 0.65;
        return;
      }
      this.notify('Aim at a beaker, flask, or test tube & press [F] to measure temperature!', 'warn');
      return;
    }

    if (this.heldItem.type === 'flameloop') {
      if (target?.type === 'bottle') {
        const r = target.reagent;
        this.heldItem.dippedSalt = r.formula;
        this.heldItem.dippedColor = r.flameColor || 0x38bdf8;
        labAudio.playGlassClink(1.4);
        this.notify(`Coated Pt loop with ${r.formula}.`);
        this.updateHeldHud();
        this.checkArProgress({ reagentId: r.id });
        return;
      }
      if (target?.type === 'vessel') {
        const fc = target.mixture.getFlameColorHex();
        this.heldItem.dippedSalt = target.name;
        this.heldItem.dippedColor = fc || 0x38bdf8;
        labAudio.playGlassClink(1.3);
        this.notify(`Dipped Pt loop into ${target.name}.`);
        this.updateHeldHud();
        return;
      }
      if (target?.equipKind === 'bunsen') {
        if (!target.isLit) {
          this.notify('Ignite the Bunsen Burner [E] before testing the loop!', 'warn');
          return;
        }
        if (!this.heldItem.dippedSalt) {
          this.notify('Dip the loop into a salt bottle or solution first!', 'warn');
          return;
        }
        target.loopFlameColor = this.heldItem.dippedColor || 0x38bdf8;
        target.loopFlameTimer = 2.8;
        labAudio.playIgnite();
        this.unlockAchievement('flame_spec');
        this.checkArProgress({ equipKind: 'bunsen' });
        const wp = new THREE.Vector3();
        target.mesh.getWorldPosition(wp);
        this.triggerCutscene(wp, `FLAME EMISSION TEST // ${this.heldItem.dippedSalt}`, 1.25, 38);
        this.notify(`Flame Emission (${this.heldItem.dippedSalt}): Atomic spectrum visible!`);
        return;
      }
      return;
    }

    // Fill held vessel directly from Wet Sink DI Water Faucet!
    if (target?.type === 'faucet' && this.heldItem?.type === 'vessel') {
      const added = this.heldItem.mixture.addReagent('H2O', this.pourVolume, 22.0, this.onReaction);
      if (added > 0) {
        this.heldItem.updateVisuals();
        this.updateHeldHud();
        labAudio.playPour();
        if (this.vfxSystem) {
          const wp = new THREE.Vector3();
          target.mesh.getWorldPosition(wp);
          wp.x -= 0.23; wp.y -= 0.04;
          this.vfxSystem.trigger('splash', wp, 0xbae6fd, 8);
          this.vfxSystem.trigger('ripple', wp, 0xe0f2fe, 1);
        }
        this.notify(`Filled +${added.toFixed(1)} mL Deionized Water (H₂O) → ${this.heldItem.name}`);
        this.checkArProgress({ reagentId: 'H2O' });
      } else {
        this.notify(`${this.heldItem.name} is full!`, 'warn');
      }
      return;
    }

    if (!target || target.type !== 'vessel' || target === this.heldItem) {
      this.notify('Aim at a beaker, flask, crucible, cylinder, test tube, or the DI water faucet.', 'warn');
      return;
    }

    if (this.heldItem.type === 'bottle') {
      const r = this.heldItem.reagent;
      const amt =
        r.state === 'solid'
          ? Math.min(6, Math.max(0.5, this.pourVolume * 0.15))
          : r.bottleType === 'dropper'
          ? Math.min(2.5, Math.max(0.25, this.pourVolume * 0.12))
          : this.pourVolume;
      const added = target.mixture.addReagent(r.id, amt, 22.0, this.onReaction);
      if (added > 0) {
        target.updateVisuals();
        this.pourTilt = 1.0;
        if (r.state === 'solid') {
          this.saltShakeAnim = 1.0;
          labAudio.playGlassClink(1.4);
          if (this.vfxSystem) {
            const wp = new THREE.Vector3();
            target.mesh.getWorldPosition(wp);
            wp.y += (target.spec?.h || 0.12) * 0.9;
            this.vfxSystem.trigger('crystals', wp, r.color || 0xf1f5f9, 10);
          }
        } else {
          this.triggerPourStream(target, r.color);
          labAudio.playPour();
        }
        const unitLabel =
          r.state === 'solid'
            ? `${added.toFixed(1)} g`
            : r.bottleType === 'dropper'
            ? `${Math.max(1, Math.round(added * 10))} drops (${added.toFixed(2)} mL)`
            : `${added.toFixed(1)} mL`;
        this.notify(`Dispensed ${unitLabel} ${r.formula} → ${target.name}`);
        this.checkArProgress({ reagentId: r.id });
      } else {
        this.notify(`${target.name} is full!`, 'warn');
      }
      return;
    }

    if (this.heldItem.type === 'vessel') {
      const moved = this.heldItem.mixture.pourInto(target.mixture, this.pourVolume, this.onReaction);
      if (moved > 0) {
        this.heldItem.updateVisuals();
        target.updateVisuals();
        this.pourTilt = 1.0;
        this.triggerPourStream(target, this.heldItem.mixture.color.getHex());
        labAudio.playPour();
        this.updateHeldHud();
        this.notify(`Poured ${moved.toFixed(1)} mL → ${target.name}`);
      } else {
        this.notify('Nothing to pour or target vessel is full.', 'warn');
      }
    }
  }

  handleSwirl() {
    const target = this.heldItem?.type === 'vessel' ? this.heldItem : this.aimedEntity?.type === 'vessel' ? this.aimedEntity : null;
    if (!target) return;
    this.swirlAnim = 1.0;
    target.stirRpmReceived = 650;
    target.mixture.evaluateReactions(this.onReaction);
    target.mixture.recomputeVisuals();
    target.updateVisuals();
    labAudio.playPour();
    this.notify(`Swirled ${target.name} to mix contents.`);
  }

  triggerPourStream(targetVessel, colorHex) {
    this.pourTargetVessel = targetVessel;
    this.pourSplashColor = colorHex;
    this.pourSplashAccum = 0.08;
    this.pourStreamMat.color.setHex(colorHex);
    this.pourStream.visible = true;
    this.pourTimer = 0.62;
    this._updatePourArcGeometry();
  }

  _updatePourArcGeometry() {
    if (!this.heldItem || !this.pourTargetVessel) return;
    const tPos = this.pourTargetVessel.mesh.getWorldPosition(this._tmpVec);
    const hPos = this.heldItem.mesh.getWorldPosition(this._tmpVec2);
    const mouthY = tPos.y + (this.pourTargetVessel.spec?.h || 0.14) * 0.88;
    const start = new THREE.Vector3(hPos.x, hPos.y + 0.08, hPos.z);
    const end = new THREE.Vector3(tPos.x, mouthY, tPos.z);
    const mid = start.clone().lerp(end, 0.45);
    mid.y += 0.04;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const oldGeo = this.pourStream.geometry;
    this.pourStream.geometry = new THREE.TubeGeometry(curve, 12, 0.0052, 7, false);
    oldGeo.dispose();
  }

  handleRinse() {
    const target = this.heldItem?.type === 'vessel' ? this.heldItem : this.aimedEntity?.type === 'vessel' ? this.aimedEntity : null;
    if (!target) return;
    target.mixture.clear();
    target.updateVisuals();
    labAudio.playPour();
    this.updateHeldHud();
    this.notify(`Emptied & rinsed ${target.name} clean.`);
  }

  handleDropOrReset() {
    if (this.aimedEntity?.equipKind === 'burette' && !this.heldItem) {
      this.aimedEntity.remainingMl = 50.0;
      this.notify('Refilled Titration Burette to 50.0 mL.');
      return;
    }
    if (!this.heldItem) return;
    if (this.aimedSurface && this.aimedPoint) {
      this.placeHeldAt(this.aimedPoint);
    } else {
      const forward = new THREE.Vector3(0, 0, -0.7).applyEuler(new THREE.Euler(0, this.yaw, 0));
      const dropPos = this.camera.position.clone().add(forward);
      const surf = this.placeSurfaces.find(
        (s) => dropPos.x >= s.minX && dropPos.x <= s.maxX && dropPos.z >= s.minZ && dropPos.z <= s.maxZ
      );
      dropPos.y = surf ? surf.y : 0.0;
      this.placeHeldAt(dropPos);
    }
  }

  updateHeldHud() {
    if (!this.heldItem) {
      this.heldCard.classList.add('hidden');
      return;
    }
    this.heldCard.classList.remove('hidden');
    this.heldName.textContent = this.heldItem.name;
    if (this.heldItem.type === 'vessel') {
      this.heldContents.textContent = this.heldItem.mixture.getSummaryLines().join(' • ');
    } else if (this.heldItem.type === 'flameloop') {
      this.heldContents.textContent = this.heldItem.dippedSalt ? `Coated: ${this.heldItem.dippedSalt}` : 'Clean Platinum Loop';
    } else if (this.heldItem.type === 'thermocouple') {
      this.heldContents.textContent = `Last Probe: ${this.heldItem.lastTemp.toFixed(1)} °C ([F] Measure Vessel)`;
    } else {
      this.heldContents.textContent = `${this.heldItem.reagent.formula} (${this.heldItem.reagent.molarity} M)`;
    }
  }

  _collides(x, z) {
    const r = 0.34;
    if (x < -12.5 || x > 12.5 || z < -9.5 || z > 9.5) return true;
    for (const c of this.colliders) {
      if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return true;
    }
    return false;
  }

  updateZoneLabel() {
    const p = this.camera.position;
    let zone = 'SYNTHESIS ISLAND';
    if (p.z < -4.2 && p.x > 2.0) zone = 'WALK-IN FUME HOODS';
    else if (p.z < -4.2) zone = 'ANALYTICAL SUITE';
    else if (p.z > 2.4) zone = 'ORGANIC & SALT ISLAND';
    else if (p.x > 7.5) zone = 'WET SINK STATION';
    else if (p.x < -7.5) zone = 'GLASSWARE VAULT';
    this.zoneEl.textContent = zone;
  }

  _findAimedEntity() {
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
    const candidateMeshes = [];
    for (const ent of this.entities) {
      if (ent !== this.heldItem && ent.mesh && ent.mesh.visible) candidateMeshes.push(ent.mesh);
    }

    const hits = this.raycaster.intersectObjects(candidateMeshes, true);
    for (const h of hits) {
      let cur = h.object;
      while (cur && !cur.userData.entity) cur = cur.parent;
      if (cur?.userData.entity && cur.userData.entity !== this.heldItem) {
        return cur.userData.entity;
      }
    }

    // Subtle 2.3-degree magnetic assist for slim glassware (test tubes, dropper bottles, Pt loop)
    const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    let best = null;
    let bestScore = 0.9991; // cos(~2.4 deg)
    for (const ent of this.entities) {
      if (ent === this.heldItem || !ent.mesh || !ent.mesh.visible) continue;
      if (ent.type === 'fumehood' || ent.type === 'faucet') continue;
      const pos = this._tmpVec;
      ent.mesh.getWorldPosition(pos);
      pos.y += 0.06;
      const toEnt = pos.sub(this.camera.position);
      const dist = toEnt.length();
      if (dist > 3.1 || dist < 0.25) continue;
      const dot = toEnt.divideScalar(dist).dot(camDir);
      if (dot > bestScore) {
        bestScore = dot;
        best = ent;
      }
    }
    return best;
  }

  _updateSmartGlassesProjection() {
    if (!this.visorOn || !this.arTargetEntity || !this.arTargetEntity.mesh.visible) {
      this.worldMarkerEl?.classList.add('hidden');
      this.edgeArrowEl?.classList.add('hidden');
      this.arBeacon.visible = false;
      this.arBeaconRing.visible = false;
      return;
    }

    const wp = this._tmpVec;
    this.arTargetEntity.mesh.getWorldPosition(wp);
    const dist = this.camera.position.distanceTo(wp);

    this.arBeacon.visible = true;
    this.arBeacon.position.set(wp.x, wp.y + 0.3, wp.z);
    this.arBeaconRing.visible = true;
    this.arBeaconRing.position.set(wp.x, wp.y + 0.012, wp.z);

    const proj = wp.clone();
    proj.y += 0.14;
    proj.project(this.camera);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isInFront = proj.z < 1.0;
    const sx = (proj.x * 0.5 + 0.5) * w;
    const sy = (-proj.y * 0.5 + 0.5) * h;

    const inBounds = isInFront && sx >= 60 && sx <= w - 60 && sy >= 60 && sy <= h - 60;
    const shortName = this.arTargetEntity.badge || this.arTargetEntity.name;

    if (inBounds) {
      this.worldMarkerEl.classList.remove('hidden');
      this.edgeArrowEl.classList.add('hidden');
      this.worldMarkerEl.style.left = `${sx}px`;
      this.worldMarkerEl.style.top = `${sy}px`;
      this.markerNameEl.textContent = shortName;
      this.markerDistEl.textContent = `${dist.toFixed(1)}m`;
      this.markerHintEl.textContent = this.arContextHint || '[E] Interact';
    } else {
      this.worldMarkerEl.classList.add('hidden');
      this.edgeArrowEl.classList.remove('hidden');

      let ex = sx;
      let ey = sy;
      if (!isInFront) {
        ex = w - sx;
        ey = h - 70;
      }
      const pad = 72;
      ex = Math.max(pad, Math.min(w - pad, ex));
      ey = Math.max(pad + 20, Math.min(h - pad, ey));
      this.edgeArrowEl.style.left = `${ex}px`;
      this.edgeArrowEl.style.top = `${ey}px`;

      let glyph = '▲';
      if (ex <= pad + 2) glyph = '◀';
      else if (ex >= w - pad - 2) glyph = '▶';
      else if (ey >= h - pad - 2) glyph = '▼';
      this.edgeGlyphEl.textContent = glyph;
      this.edgeLabelEl.textContent = `${shortName} • ${dist.toFixed(1)}m`;
    }
  }

  _drawRadar() {
    const ctx = this.radarCtx;
    if (!ctx || !this.visorOn) return;
    const w = this.radarCanvas.width;
    const h = this.radarCanvas.height;

    // Lab world: X in [-13, 13] (26m), Z in [-10, 10] (20m)
    const toRx = (x) => ((x + 13) / 26) * w;
    const toRy = (z) => ((z + 10) / 20) * h;

    ctx.fillStyle = '#040d1a';
    ctx.fillRect(0, 0, w, h);

    // Subtle holographic blue grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 26) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 0; gy < h; gy += 26) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Benches & Fume Hoods
    for (const b of this.benchRects) {
      const rx = toRx(b.x - b.w / 2);
      const ry = toRy(b.z - b.d / 2);
      const rw = (b.w / 26) * w;
      const rd = (b.d / 20) * h;
      ctx.fillStyle = b.kind === 'hood' ? 'rgba(239, 68, 68, 0.22)' : 'rgba(56, 189, 248, 0.16)';
      ctx.fillRect(rx, ry, rw, rd);
      ctx.strokeStyle = b.kind === 'hood' ? 'rgba(239, 68, 68, 0.65)' : 'rgba(56, 189, 248, 0.42)';
      ctx.strokeRect(rx, ry, rw, rd);
    }

    // Player Position & View Cone
    const px = toRx(this.camera.position.x);
    const py = toRy(this.camera.position.z);

    // Navigation vector to AR Target
    if (this.arTargetEntity && this.arTargetEntity.mesh.visible) {
      this.arTargetEntity.mesh.getWorldPosition(this._tmpVec2);
      const tx = toRx(this._tmpVec2.x);
      const ty = toRy(this._tmpVec2.z);

      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Player FOV cone
    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const ang = Math.atan2(fwdZ, fwdX);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.arc(px, py, 24, ang - 0.5, ang + 0.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  update(dt, time) {
    // FPS Counter
    this._fpsFrames++;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 0.5) {
      if (this.fpsHudEl) this.fpsHudEl.textContent = `${Math.round(this._fpsFrames / this._fpsTimer)} FPS`;
      this._fpsFrames = 0;
      this._fpsTimer = 0;
    }

    // Cinematic Cutscene Camera (slow orbital arc around reacting vessel + smooth glide OUT)
    if (this.cutscene.active) {
      this.cutscene.timer -= dt;
      const elapsedCs = Math.max(0, this.cutscene.duration - this.cutscene.timer);
      const orbitAng = this.cutscene.orbitBaseAngle + elapsedCs * 0.24;
      const tp = this.cutscene.targetPos;
      this.cutscene.camPos.set(
        tp.x + Math.sin(orbitAng) * this.cutscene.orbitRad,
        this.cutscene.orbitHeight,
        tp.z + Math.cos(orbitAng) * this.cutscene.orbitRad
      );
      const dx = tp.x - this.cutscene.camPos.x;
      const dz = tp.z - this.cutscene.camPos.z;
      const dy = (tp.y + 0.08) - this.cutscene.camPos.y;
      this.cutscene.yaw = Math.atan2(-dx, -dz);
      this.cutscene.pitch = Math.max(-1.0, Math.min(0.6, Math.atan2(dy, Math.max(0.01, Math.hypot(dx, dz)))));

      const csLerp = 1 - Math.exp(-13.5 * dt);
      this.camera.position.lerp(this.cutscene.camPos, csLerp);
      // Shortest-angle yaw interpolation
      let dyaw = this.cutscene.yaw - this.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      this.yaw += dyaw * csLerp;
      this.pitch += (this.cutscene.pitch - this.pitch) * csLerp;
      this.targetYaw = this.yaw;
      this.targetPitch = this.pitch;
      if (this.cutscene.timer <= 0) this.endCutscene(false);
    } else if (this.cutscene.returning) {
      this.cutscene.timer -= dt;
      const retLerp = 1 - Math.exp(-10 * dt);
      this.camera.position.lerp(this.cutscene.savedPos, retLerp);
      this.yaw += (this.cutscene.savedYaw - this.yaw) * retLerp;
      this.pitch += (this.cutscene.savedPitch - this.pitch) * retLerp;
      this.targetYaw = this.yaw;
      this.targetPitch = this.pitch;
      if (this.cutscene.timer <= 0 || this.camera.position.distanceTo(this.cutscene.savedPos) < 0.015) {
        this.cutscene.returning = false;
        this.camera.position.copy(this.cutscene.savedPos);
        if (this.isLocked && !this.notebookOpen && !this.mapOpen && !this.detailOpen) {
          this.hudEl.classList.remove('hidden');
        }
      }
    } else {
      const lookLerp = 1 - Math.exp(-30 * dt);
      this.yaw += (this.targetYaw - this.yaw) * lookLerp;
      this.pitch += (this.targetPitch - this.pitch) * lookLerp;
    }

    const shake = this.vfxSystem ? this.vfxSystem.shakeIntensity : 0;
    const sxShake = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    const syShake = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    this.camera.rotation.y = this.yaw + sxShake;
    this.camera.rotation.x = this.pitch + syShake;

    // Smooth Full Macro Zoom [C] or Cutscene Macro FOV
    const targetFov = this.cutscene.active ? this.cutscene.fov : this.keys.has('KeyC') && this.isLocked ? this.zoomFov : 64;
    if (Math.abs(this.camera.fov - targetFov) > 0.08) {
      this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-12 * dt));
      this.camera.updateProjectionMatrix();
    }

    // Smooth Velocity-Accelerated Walking + Damping (skipped during dolly cutscene)
    if (!this.cutscene.active && !this.cutscene.returning) {
      const forward = this._tmpFwd.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const right = this._tmpRight.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const inputDir = this._tmpIn.set(0, 0, 0);

      if (this.isLocked) {
        if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inputDir.add(forward);
        if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inputDir.sub(forward);
        if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inputDir.add(right);
        if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inputDir.sub(right);
      }

      const maxSpeed = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? 6.0 : 3.3;
      const accel = 1 - Math.exp(-16 * dt);
      if (inputDir.lengthSq() > 0) {
        inputDir.normalize().multiplyScalar(maxSpeed);
        this.velocity.x += (inputDir.x - this.velocity.x) * accel;
        this.velocity.z += (inputDir.z - this.velocity.z) * accel;
        this.walkPhase += dt * (maxSpeed * 2.2);
      } else {
        const damp = Math.exp(-14 * dt);
        this.velocity.x *= damp;
        this.velocity.z *= damp;
      }

      if (this.velocity.lengthSq() > 0.0004) {
        const stepX = this.camera.position.x + this.velocity.x * dt;
        const stepZ = this.camera.position.z + this.velocity.z * dt;
        if (!this._collides(stepX, this.camera.position.z)) this.camera.position.x = stepX;
        else this.velocity.x = 0;
        if (!this._collides(this.camera.position.x, stepZ)) this.camera.position.z = stepZ;
        else this.velocity.z = 0;
        this.camera.position.y = 1.66 + Math.sin(this.walkPhase) * 0.009 * Math.min(1, this.velocity.length() / 3);
        this.updateZoneLabel();
      } else {
        this.camera.position.y += (1.66 - this.camera.position.y) * Math.min(1, dt * 8);
      }
    }

    // Held item transform + sculpted nitrile hand + subtle idle breathing + pour arc + salt shake animation
    if (this.heldItem) {
      this.pourTilt = Math.max(0, this.pourTilt - dt * 1.9);
      this.saltShakeAnim = Math.max(0, this.saltShakeAnim - dt * 2.2);
      this.swirlAnim = Math.max(0, this.swirlAnim - dt * 2.0);
      const sx = this.swirlAnim > 0 ? Math.cos(time * 22) * 0.03 * this.swirlAnim : 0;
      const sz = this.swirlAnim > 0 ? Math.sin(time * 22) * 0.03 * this.swirlAnim : 0;
      const breatheY = Math.sin(time * 1.9) * 0.0045;
      const shakeY = this.saltShakeAnim > 0 ? Math.abs(Math.sin(time * 36)) * 0.038 * this.saltShakeAnim : 0;
      const easeTilt = this.pourTilt * this.pourTilt * (3 - 2 * this.pourTilt);
      const lunge = Math.sin(easeTilt * Math.PI) * 0.17;
      const offset = new THREE.Vector3(0.26 - lunge * 0.72 + sx, -0.22 + breatheY + shakeY + lunge * 0.52, -0.48 - lunge * 1.1 + sz);
      offset.applyQuaternion(this.camera.quaternion);
      const targetPos = this.camera.position.clone().add(offset);
      this.heldItem.mesh.position.lerp(targetPos, Math.min(1, dt * 24));
      this.heldItem.mesh.quaternion.copy(this.camera.quaternion);
      this.heldItem.mesh.rotateZ(easeTilt * 1.08 + Math.sin(time * 36) * 0.14 * this.saltShakeAnim);
      this.heldItem.mesh.rotateX(-easeTilt * 0.52);

      this.gloveGroup.visible = true;
      this.gloveGroup.position.copy(this.heldItem.mesh.position);
      this.gloveGroup.quaternion.copy(this.heldItem.mesh.quaternion);

      if (this.heldItem.type === 'vessel') {
        this.heldItem.moveTiltX = -this.velocity.z * 0.028;
        this.heldItem.moveTiltZ = this.velocity.x * 0.028;
      }
      if (this.heldItem.type === 'bottle' && this.heldItem.capMesh) {
        const lift = this.pourTilt > 0.05 ? 0.038 : 0;
        this.heldItem.capMesh.position.y = this.heldItem.capHomeY + lift;
        this.heldItem.capMesh.position.x = lift * 0.9;
      }
    } else {
      this.gloveGroup.visible = false;
    }

    if (this.pourTimer > 0) {
      this.pourTimer -= dt;
      this._updatePourArcGeometry();
      this.pourSplashAccum += dt;
      if (this.vfxSystem && this.pourTargetVessel && this.pourSplashAccum >= 0.07) {
        this.pourSplashAccum = 0;
        const sp = this._tmpVec;
        this.pourTargetVessel.mesh.getWorldPosition(sp);
        sp.y += (this.pourTargetVessel.spec?.h || 0.14) * 0.45;
        this.vfxSystem.trigger('splash', sp, this.pourSplashColor, 5);
        this.vfxSystem.trigger('ripple', sp, this.pourSplashColor, 1);
      }
      if (this.pourTimer <= 0) {
        this.pourStream.visible = false;
        this.pourTargetVessel = null;
      }
    }

    // Selection Raycast + Magnetic Assist
    this.aimedEntity = this._findAimedEntity();

    if (this.aimedEntity && (this.aimedEntity.type === 'vessel' || this.aimedEntity.type === 'bottle' || this.aimedEntity.type === 'flameloop' || this.aimedEntity.type === 'thermocouple' || this.aimedEntity.type === 'smartglasses')) {
      const wp = new THREE.Vector3();
      this.aimedEntity.mesh.getWorldPosition(wp);
      this.aimHalo.position.set(wp.x, wp.y + 0.004, wp.z);
      this.aimHalo.visible = true;
    } else {
      this.aimHalo.visible = false;
    }

    this.aimedSurface = null;
    this.aimedPoint = null;
    this.placeRing.visible = false;

    if (this.heldItem) {
      const origin = this.raycaster.ray.origin;
      const dir = this.raycaster.ray.direction;
      if (dir.y < -0.05) {
        for (const surf of this.placeSurfaces) {
          const t = (surf.y - origin.y) / dir.y;
          if (t > 0.3 && t < 3.0) {
            const hx = origin.x + dir.x * t;
            const hz = origin.z + dir.z * t;
            if (hx >= surf.minX && hx <= surf.maxX && hz >= surf.minZ && hz <= surf.maxZ) {
              if (!this.aimedPoint || t < origin.distanceTo(this.aimedPoint)) {
                this.aimedSurface = surf;
                this.aimedPoint = new THREE.Vector3(hx, surf.y, hz);
              }
            }
          }
        }
      }
      if (this.aimedPoint && (!this.aimedEntity || this.aimedEntity.type === 'fumehood')) {
        this.placeRing.position.set(this.aimedPoint.x, this.aimedPoint.y + 0.004, this.aimedPoint.z);
        this.placeRing.visible = true;
      }
    }

    // Update 3D Smart Glasses AR projection & compass heading every frame
    this._updateSmartGlassesProjection();
    if (this.arBeacon.visible) {
      this.arBeacon.rotation.y += dt * 2.4;
      const ringPulse = 1 + Math.sin(time * 4.5) * 0.22;
      this.arBeaconRing.scale.setScalar(ringPulse);
    }
    if (this.visorOn && this.arBearingEl) {
      const deg = Math.round((((-this.yaw * 180) / Math.PI) % 360 + 360) % 360);
      this.arBearingEl.textContent = `${String(deg).padStart(3, '0')}°`;
      if (this.arCompassDirEl) {
        const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        this.arCompassDirEl.textContent = dirs[Math.round(deg / 45) % 8];
      }
    }

    // Update Radar at 15 Hz
    this._radarTimer += dt;
    if (this._radarTimer >= 0.066) {
      this._radarTimer = 0;
      this._drawRadar();
    }

    // Throttled HUD text updates (10 Hz)
    this._hudTimer += dt;
    if (this._hudTimer >= 0.1) {
      this._hudTimer = 0;
      this.updateZoneLabel();

      // Smart Glasses Live Reaction Predictor (hidden in QUIZ mode for self-testing!)
      if (this.visorOn && this.visorMode !== 'QUIZ' && this.heldItem?.type === 'bottle' && this.aimedEntity?.type === 'vessel') {
        const pred = this.aimedEntity.mixture.predictMix(this.heldItem.reagentId);
        if (pred) {
          this.arPredictEl.classList.remove('hidden');
          this.arPredictEl.textContent = `PREDICTED: ${pred}`;
        } else {
          this.arPredictEl.classList.add('hidden');
        }
      } else {
        this.arPredictEl?.classList.add('hidden');
      }

      // Guided Step-by-Step Practical Auto-Check (fixed: uses activeStepIdx!)
      if (this.activeExperiment?.arSteps && this.activeStepIdx < this.activeExperiment.arSteps.length) {
        const st = this.activeExperiment.arSteps[this.activeStepIdx];
        if (st?.targetReagent && this.aimedEntity?.type === 'vessel' && this.aimedEntity.mixture.has(st.targetReagent, 1)) {
          this.activeStepIdx++;
          labAudio.playBeep(1640);
          if (this.activeStepIdx >= this.activeExperiment.arSteps.length) {
            this.xp += 35;
            localStorage.setItem('alchemia_xp', String(this.xp));
            this._updateRankHud();
            this.notify(`Guided Protocol Complete: ${this.activeExperiment.title} (+35 XP)!`, 'ach');
          } else {
            this.notify(`Step ${this.activeStepIdx} auto-verified: ${REAGENTS[st.targetReagent]?.formula || st.targetReagent}!`, 'ach');
          }
          this._renderArSteps();
          this._resolveArTarget();
        }
      }

      if (this.aimedEntity) {
        if (this.visorOn && this._lastScanEnt !== this.aimedEntity) {
          this._lastScanEnt = this.aimedEntity;
          labAudio.playScanLock();
        }
        if (this.visorOn && this.arLookBar) {
          this.arLookBar.classList.remove('hidden');
          this.arLookName.textContent = `SCAN: ${this.aimedEntity.name}`;
          if (this.arLookKeysEl) {
            this.arLookKeysEl.textContent = this.arTargetEntity
              ? '[I] INFO • [B/N] STEP • [X] GO'
              : '[I] INFO • [Y] VISOR MODE';
          }
        }
        if (this.visorOn && this.arTeleEl && (this.aimedEntity.type === 'vessel' || this.aimedEntity.type === 'bottle')) {
          this.arTeleEl.classList.remove('hidden');
          const ph = this.aimedEntity.type === 'vessel' ? this.aimedEntity.mixture.pH : this.aimedEntity.reagent.pH;
          const temp = this.aimedEntity.type === 'vessel' ? this.aimedEntity.mixture.temperature : 22.0;
          const haz = this.aimedEntity.type === 'bottle' ? `NFPA ${this.aimedEntity.reagent.hazard}` : `${this.aimedEntity.mixture.totalVolumeMl.toFixed(0)} mL`;
          this.arTelePhEl.textContent = `pH ${ph.toFixed(2)}`;
          this.arTeleTempEl.textContent = `${temp.toFixed(1)} °C`;
          this.arTeleHazEl.textContent = haz;
          this.arPhFillEl.style.left = `${Math.max(4, Math.min(96, (ph / 14) * 100))}%`;
          if (this.visorMode !== 'MINIMAL') this._drawSparkline(ph, temp);
        } else {
          this.arTeleEl?.classList.add('hidden');
        }
        if (this.visorOn && this.arLastRxnEl) {
          const eq = this.aimedEntity.type === 'vessel' ? this.aimedEntity.mixture.lastEquation : '';
          if (eq) {
            this.arLastRxnEl.classList.remove('hidden');
            this.arLastRxnEl.textContent = `EQ: ${eq}`;
          } else {
            this.arLastRxnEl.classList.add('hidden');
          }
        }
        this.crosshairEl.classList.add('active');
        this.inspectCard.classList.remove('hidden');
        const details = this.aimedEntity.getDetails ? this.aimedEntity.getDetails() : '';
        const actions = this.aimedEntity.getActions ? this.aimedEntity.getActions(this) : [];
        const key = `${this.aimedEntity.name}|${details}|${actions.join(',')}`;
        if (key !== this._lastInspectKey) {
          this._lastInspectKey = key;
          this.inspectName.textContent = this.aimedEntity.name;
          this.inspectBadge.textContent = this.aimedEntity.badge || 'LAB';
          this.inspectDetails.innerText = details;
          this.inspectActions.innerHTML = actions.map((a) => `<span class="action-pill">${a}</span>`).join('');
        }
      } else if (this.aimedPoint && this.heldItem) {
        this.crosshairEl.classList.add('active');
        this.inspectCard.classList.remove('hidden');
        const key = `surf|${this.aimedSurface.name}|${this.heldItem.name}`;
        if (key !== this._lastInspectKey) {
          this._lastInspectKey = key;
          this.inspectName.textContent = this.aimedSurface.name;
          this.inspectBadge.textContent = 'WORKSURFACE';
          this.inspectDetails.innerText = `Place ${this.heldItem.name} on benchtop`;
          this.inspectActions.innerHTML = `<span class="action-pill">[E] Place Here</span>`;
        }
      } else {
        this._lastScanEnt = null;
        this.arLookBar?.classList.add('hidden');
        this.arTeleEl?.classList.add('hidden');
        this.arLastRxnEl?.classList.add('hidden');
        this._lastInspectKey = '';
        this.crosshairEl.classList.remove('active');
        this.inspectCard.classList.add('hidden');
      }

      if (this.heldItem?.type === 'vessel') this.updateHeldHud();
    }
  }
}
