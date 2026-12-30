import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { labAudio } from './lab/audio.js';

import {
  REAGENTS,
  REACTION_CATALOG,
  EXPERIMENT_CATEGORIES,
  MYSTERY_SALTS,
  ACHIEVEMENTS
} from './chemistry/reagents.js';
import { buildLabEnvironment } from './lab/environment.js';
import { LabVfxSystem } from './lab/vfx.js';
import { ProceduralDestructionSystem } from './lab/destruction.js';
import {
  createVessel,
  createReagentBottle,
  createFlameTestLoop,
  createSmartGlasses,
  createMeltingPointApparatus,
  createMysteryStation,
  createBunsenStation,
  createHotplate,
  createAnalyticalBalance,
  createPhMeter,
  createConductivityMeter,
  createSpectrophotometer,
  createCentrifuge,
  createVortexMixer,
  createTitrationStand,
  createTestTubeRack,
  createCryoChiller,
  createVacuumFilter,
  createMicroscope,
  createHplcStack,
  createIncubator,
  createAutoclave,
  createDistillationRig,
  createThermocoupleProbe
} from './lab/equipment.js';
import { LabPlayer } from './lab/player.js';

const canvas = document.getElementById('lab-canvas');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
renderer.setSize(window.innerWidth, window.innerHeight);
let qualityMode = localStorage.getItem('alchemia_quality') || 'BAL'; // 'PERF' | 'BAL' | 'ULTRA'
renderer.setPixelRatio(qualityMode === 'PERF' ? 0.8 : qualityMode === 'ULTRA' ? Math.min(window.devicePixelRatio, 1.35) : 1.0);
renderer.shadowMap.enabled = qualityMode !== 'PERF';
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.05, 65);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomRes = new THREE.Vector2(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5)));
const bloomPass = new UnrealBloomPass(bloomRes, 0.16, 0.25, 1.85);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());
let bloomEnabled = qualityMode === 'ULTRA'; // Direct fast render in BAL/PERF -> MASSIVE FPS boost!

const rack1 = createTestTubeRack(new THREE.Vector3(1.38, 0.933, -0.35), 3);
const rack2 = createTestTubeRack(new THREE.Vector3(2.45, 0.933, 3.92), 2);
scene.add(rack1);
scene.add(rack2);

const envData = buildLabEnvironment(scene, renderer);
const vfxSystem = new LabVfxSystem(scene);
const entities = [...envData.interactables, rack1.userData.rackEntity, rack2.userData.rackEntity];
const destruction = new ProceduralDestructionSystem(scene, envData.placeSurfaces, entities);
const updatables = [...envData.interactables];
const vessels = [];

const sessionRxnLog = [];
const pendingShatterTimers = new Set();
let labSafetyScore = 100;
let realHazardMode = false; // Default Sandbox Mode so hobbyists & students enjoy every reaction without losing glassware
let slowMoFactor = 1.0;
let player = null;
const onReaction = (msg, type = 'rxn', achTag = null, eq = '') => {
  envData.updateWallBoard(eq || msg, msg);
  sessionRxnLog.unshift({ time: new Date().toLocaleTimeString(), text: eq || msg });
  if (sessionRxnLog.length > 30) sessionRxnLog.pop();
  renderer.shadowMap.needsUpdate = true;

  // Locate the reacting vessel so detonation flag & specific hood proximity are checked accurately
  const spFocus =
    player?.aimedEntity?.type === 'vessel'
      ? player.aimedEntity
      : player?.aimedEntity?.slot?.occupant
      ? player.aimedEntity.slot.occupant
      : vessels.find((v) => v.mixture.isDetonation || v.mixture.flashTimer > 0.1);
  const isTrueDetonation = Boolean(spFocus?.mixture?.isDetonation);

  // Split audio severity: bomb boom ONLY for true detonations or Thermite; demo reactions play realistic fizz/whoosh
  if (isTrueDetonation || achTag === 'thermite_forge') {
    labAudio.playExplosion(1.0);
  } else if (type === 'warn' || achTag === 'energetic_blast') {
    labAudio.playFizz();
  }

  // Always show the actual chemical reaction notification first so users immediately see what occurred
  if (player) {
    player.notify(msg, type);
    if (achTag) player.unlockAchievement(achTag);
  }

  // Specific active hood proximity containment check (not global isAnyHoodActive!)
  const rxnPos = spFocus?.mesh ? spFocus.mesh.getWorldPosition(new THREE.Vector3()) : player?.camera.position;
  const containedInHood = rxnPos ? envData.isPointInActiveHood(rxnPos) : false;
  const isFumeHazard = type === 'warn' || msg.includes('NO₂') || msg.includes('H₂S') || msg.includes('THERMITE') || isTrueDetonation;
  if (isFumeHazard && player) {
    const safetyChip = document.getElementById('hud-safety');
    const vig = document.getElementById('hazard-vignette');
    if (containedInHood) {
      labSafetyScore = Math.min(100, labSafetyScore + 5);
      if (safetyChip) { safetyChip.textContent = `SAFE: ${labSafetyScore}%`; safetyChip.style.color = '#34d399'; }
    } else if (realHazardMode) {
      labSafetyScore = Math.max(20, labSafetyScore - 10);
      if (safetyChip) { safetyChip.textContent = `SAFE: ${labSafetyScore}%`; safetyChip.style.color = '#f87171'; }
      if (vig) {
        vig.classList.remove('hidden');
        setTimeout(() => vig.classList.add('hidden'), 1400);
      }
      setTimeout(() => {
        player?.notify('Safety alert: Perform hazardous reactions inside an active Fume Hood [E].', 'warn');
      }, 950);
    }
  }

  // Overpressure fracture ONLY in Real Hazard mode, ONLY for true isDetonation outside active hood,
  // and delayed ~0.75s so the user watches the ignition/flash/smoke FIRST before glass fractures!
  if (realHazardMode && isTrueDetonation && spFocus?.mesh && !containedInHood && spFocus.kind !== 'crucible' && !spFocus._shattered) {
    const targetVessel = spFocus;
    const delayMs = Math.max(450, Math.round((targetVessel.mixture.detonationDelay || 0.75) * 1000));
    const tint = targetVessel.mixture.flashColor || 0xfbbf24;
    const reason = targetVessel.mixture.detonationReason || 'Overpressure fracture';
    targetVessel.mixture.isDetonation = false;
    const timerId = setTimeout(() => {
      pendingShatterTimers.delete(timerId);
      if (!targetVessel._shattered && targetVessel.mesh?.visible && realHazardMode) {
        const sp = targetVessel.mesh.getWorldPosition(new THREE.Vector3());
        vfxSystem.trigger('spill', sp, tint, 1);
        destruction.shatterVessel(targetVessel, 0.9, tint, vfxSystem);
        player?.notify(`${reason} Press [E] on the glass spot to sweep & replace.`, 'warn');
      }
    }, delayMs);
    pendingShatterTimers.add(timerId);
  } else if (spFocus?.mixture) {
    spFocus.mixture.isDetonation = false;
  }

  if (player) {
    if (achTag || type === 'warn') {
      const targetPos = new THREE.Vector3();
      const focusEnt = spFocus || player.heldItem;
      if (focusEnt?.mesh) {
        focusEnt.mesh.getWorldPosition(targetPos);
        const dur = achTag === 'thermite_forge' || isTrueDetonation ? 2.85 : 2.1;
        player.triggerCutscene(targetPos, eq || msg, dur, 38);
      }
    }
  }
};

// --- 1. Central Synthesis & Titration Island (X: -3.8..3.8, Z: 0.1, Y: 0.933) ---
const bunsen1 = createBunsenStation(new THREE.Vector3(-2.6, 0.933, 0.58));
scene.add(bunsen1.entity.mesh);
entities.push(bunsen1.entity);
updatables.push(bunsen1.entity);

const hotplate1 = createHotplate(new THREE.Vector3(-1.55, 0.933, 0.58));
scene.add(hotplate1.entity.mesh);
entities.push(hotplate1.entity);
updatables.push(hotplate1.entity);

const titrationNaOH = createTitrationStand(new THREE.Vector3(-0.55, 0.933, 0.58), 'NaOH', onReaction);
scene.add(titrationNaOH.entity.mesh);
entities.push(titrationNaOH.entity);
updatables.push(titrationNaOH.entity);

const titrationKMnO4 = createTitrationStand(new THREE.Vector3(0.45, 0.933, 0.58), 'KMnO4', onReaction);
scene.add(titrationKMnO4.entity.mesh);
entities.push(titrationKMnO4.entity);
updatables.push(titrationKMnO4.entity);

const smartGlasses = createSmartGlasses(new THREE.Vector3(0.0, 0.933, 0.68));
scene.add(smartGlasses.mesh);
entities.push(smartGlasses);

const ptLoop = createFlameTestLoop(new THREE.Vector3(-3.05, 0.933, 0.58));
scene.add(ptLoop.mesh);
entities.push(ptLoop);

const thermoProbe = createThermocoupleProbe(new THREE.Vector3(-2.15, 0.933, 0.35));
scene.add(thermoProbe.mesh);
entities.push(thermoProbe);

const vacuumFilter = createVacuumFilter(new THREE.Vector3(2.95, 0.933, -0.35));
scene.add(vacuumFilter.mesh);
entities.push(vacuumFilter);

const centralVessels = [
  ['beaker250', new THREE.Vector3(-2.05, 0.933, 0.64), '250 mL Synthesis Beaker A'],
  ['beaker250', new THREE.Vector3(-1.05, 0.933, 0.64), '250 mL Synthesis Beaker B'],
  ['beaker500', new THREE.Vector3(1.15, 0.933, 0.6), '500 mL Reaction Beaker'],
  ['flask250', new THREE.Vector3(1.65, 0.933, 0.6), '250 mL Titration Flask A'],
  ['flask250', new THREE.Vector3(2.1, 0.933, 0.6), '250 mL Titration Flask B'],
  ['volumetric250', new THREE.Vector3(2.55, 0.933, 0.6), '250 mL Volumetric Flask'],
  ['cylinder100', new THREE.Vector3(3.0, 0.933, 0.6), '100 mL Graduated Cylinder'],
  ['testtube', new THREE.Vector3(1.31, 0.945, -0.35), 'Test Tube 1'],
  ['testtube', new THREE.Vector3(1.38, 0.945, -0.35), 'Test Tube 2'],
  ['testtube', new THREE.Vector3(1.45, 0.945, -0.35), 'Test Tube 3']
];
for (const [kind, pos, label] of centralVessels) {
  const v = createVessel(kind, pos, label);
  scene.add(v.mesh);
  entities.push(v);
  updatables.push(v);
  vessels.push(v);
}

const waterBeaker = createVessel('beaker250', new THREE.Vector3(-1.55, 0.933, -0.35), 'DI Water Supply Beaker');
waterBeaker.mixture.addReagent('H2O', 140);
waterBeaker.updateVisuals();
scene.add(waterBeaker.mesh);
entities.push(waterBeaker);
updatables.push(waterBeaker);
vessels.push(waterBeaker);

// --- 2. Organic & JEE Salt Analysis Island (X: -3.8..3.8, Z: 4.4, Y: 0.933) ---
const bunsen2 = createBunsenStation(new THREE.Vector3(-2.6, 0.933, 3.92));
scene.add(bunsen2.entity.mesh);
entities.push(bunsen2.entity);
updatables.push(bunsen2.entity);

const hotplate2 = createHotplate(new THREE.Vector3(-1.55, 0.933, 3.92));
scene.add(hotplate2.entity.mesh);
entities.push(hotplate2.entity);
updatables.push(hotplate2.entity);

const vortex = createVortexMixer(new THREE.Vector3(-0.55, 0.933, 3.92));
scene.add(vortex.entity.mesh);
entities.push(vortex.entity);
updatables.push(vortex.entity);

const cryo1 = createCryoChiller(new THREE.Vector3(-3.3, 0.933, 3.92));
scene.add(cryo1.entity.mesh);
entities.push(cryo1.entity);
updatables.push(cryo1.entity);

const distillRig = createDistillationRig(new THREE.Vector3(-2.7, 0.933, 4.92), onReaction);
distillRig.entity.mesh.rotation.y = Math.PI;
scene.add(distillRig.entity.mesh);
entities.push(distillRig.entity);
updatables.push(distillRig.entity);

const organicVessels = [
  ['beaker250', new THREE.Vector3(0.35, 0.933, 3.92), 'Salt Analysis Beaker 1'],
  ['beaker250', new THREE.Vector3(0.85, 0.933, 3.92), 'Salt Analysis Beaker 2'],
  ['roundbottom500', new THREE.Vector3(1.38, 0.933, 3.92), '500 mL Round-Bottom Flask'],
  ['crucible', new THREE.Vector3(1.92, 0.933, 3.92), 'Porcelain Crucible A'],
  ['testtube', new THREE.Vector3(2.41, 0.945, 3.92), 'Salt Test Tube A'],
  ['testtube', new THREE.Vector3(2.49, 0.945, 3.92), 'Salt Test Tube B'],
  ['flask250', new THREE.Vector3(2.95, 0.933, 3.92), 'Organic Reaction Flask']
];
for (const [kind, pos, label] of organicVessels) {
  const v = createVessel(kind, pos, label);
  scene.add(v.mesh);
  entities.push(v);
  updatables.push(v);
  vessels.push(v);
}
for (const rEnt of [rack1.userData.rackEntity, rack2.userData.rackEntity]) {
  for (const s of rEnt.slots) {
    const tt = vessels.find((v) => v.kind === 'testtube' && v.mesh.position.distanceTo(s.worldPos) < 0.05);
    if (tt) { s.occupant = tt; tt.placedSlot = s; }
  }
}

// --- 3. Populate All 65+ Reagent Bottles Cleanly on Dual Risers & Hoods ---
const islandShelf = [];
const saltShelf = [];
const hoodShelf = [];
for (const r of Object.values(REAGENTS)) {
  if (r.shelf === 'island') islandShelf.push(r.id);
  else if (r.shelf === 'hood') hoodShelf.push(r.id);
  else saltShelf.push(r.id);
}

// Double-row neat spacing strictly inside Central Island Riser (X in [-3.05, 3.05], Y = 1.455)
const islandCols = Math.max(1, Math.ceil(islandShelf.length / 2));
const islandStep = islandCols > 1 ? Math.min(0.62, 6.0 / (islandCols - 1)) : 0;
islandShelf.forEach((id, idx) => {
  const row = idx % 2;
  const col = Math.floor(idx / 2);
  const x = -((islandCols - 1) * islandStep) / 2 + col * islandStep;
  const z = row === 0 ? 0.01 : 0.19;
  const b = createReagentBottle(id, new THREE.Vector3(x, 1.455, z));
  scene.add(b.mesh);
  entities.push(b);
});

// Double-row neat spacing strictly inside Salts & Organic Island Riser (X in [-3.1, 3.1], Y = 1.455)
const saltCols = Math.max(1, Math.ceil(saltShelf.length / 2));
const saltStep = saltCols > 1 ? Math.min(0.41, 6.15 / (saltCols - 1)) : 0;
saltShelf.forEach((id, idx) => {
  const row = idx % 2;
  const col = Math.floor(idx / 2);
  const x = -((saltCols - 1) * saltStep) / 2 + col * saltStep;
  const z = row === 0 ? 4.3 : 4.5;
  const b = createReagentBottle(id, new THREE.Vector3(x, 1.455, z));
  b.mesh.rotation.y = Math.PI;
  scene.add(b.mesh);
  entities.push(b);
});

// --- 4. Back Analytical Instrumentation Suite & JEE Mystery Salt Station ---
const balance = createAnalyticalBalance(new THREE.Vector3(-7.4, 0.933, -9.3));
scene.add(balance.entity.mesh);
entities.push(balance.entity);
updatables.push(balance.entity);

const hplcStack = createHplcStack(new THREE.Vector3(-8.32, 0.933, -9.35));
scene.add(hplcStack.mesh);
entities.push(hplcStack);

const microscope = createMicroscope(new THREE.Vector3(-12.35, 0.933, 3.45));
microscope.mesh.rotation.y = Math.PI / 2;
scene.add(microscope.mesh);
entities.push(microscope);

const incubator = createIncubator(new THREE.Vector3(12.35, 0.933, -2.5));
incubator.mesh.rotation.y = -Math.PI / 2;
scene.add(incubator.mesh);
entities.push(incubator);

const autoclave = createAutoclave(new THREE.Vector3(12.35, 0.933, 1.4));
autoclave.mesh.rotation.y = -Math.PI / 2;
scene.add(autoclave.mesh);
entities.push(autoclave);
updatables.push(autoclave);

const phMeter = createPhMeter(new THREE.Vector3(-6.1, 0.933, -9.3));
scene.add(phMeter.entity.mesh);
entities.push(phMeter.entity);
updatables.push(phMeter.entity);

const condMeter = createConductivityMeter(new THREE.Vector3(-4.5, 0.933, -9.3));
scene.add(condMeter.entity.mesh);
entities.push(condMeter.entity);
updatables.push(condMeter.entity);

const spectro = createSpectrophotometer(new THREE.Vector3(-2.75, 0.933, -9.3));
scene.add(spectro.entity.mesh);
entities.push(spectro.entity);
updatables.push(spectro.entity);

const centrifuge = createCentrifuge(new THREE.Vector3(-1.1, 0.933, -9.3));
scene.add(centrifuge.entity.mesh);
entities.push(centrifuge.entity);
updatables.push(centrifuge.entity);

const meltingPoint = createMeltingPointApparatus(new THREE.Vector3(0.2, 0.933, -9.3));
scene.add(meltingPoint.entity.mesh);
entities.push(meltingPoint.entity);
updatables.push(meltingPoint.entity);

// Mystery Salt Sample Beaker & Dispenser
let activeMystery = MYSTERY_SALTS[0];
const mysteryBeaker = createVessel('beaker250', new THREE.Vector3(1.15, 0.933, -9.3), 'Mystery JEE Sample [?]');
scene.add(mysteryBeaker.mesh);
entities.push(mysteryBeaker);
updatables.push(mysteryBeaker);
vessels.push(mysteryBeaker);

function dispenseMysterySample(p) {
  activeMystery = MYSTERY_SALTS[Math.floor(Math.random() * MYSTERY_SALTS.length)];
  mysteryBeaker.mixture.clear();
  mysteryBeaker.mixture.addReagent(activeMystery.reagentId, 80);
  mysteryBeaker.mixture.mysteryTag = activeMystery.id;
  mysteryBeaker.updateVisuals();
  p.notify(`${activeMystery.label} dispensed into Mystery Beaker! Test it and answer in Lab Book [L].`, 'rxn');
}

const mysteryStation = createMysteryStation(new THREE.Vector3(1.5, 0.933, -9.3), dispenseMysterySample);
scene.add(mysteryStation.mesh);
entities.push(mysteryStation);

// Extra handy DI Water (H2O) Wash Bottles on every bench zone so users can always pour water anywhere!
for (const [wx, wy, wz] of [
  [-3.15, 0.933, 0.58],
  [-3.15, 0.933, 4.3],
  [12.15, 0.933, -1.65]
]) {
  const wb = createReagentBottle('H2O', new THREE.Vector3(wx, wy, wz));
  wb.name = 'Deionized Water Wash Bottle (H₂O)';
  scene.add(wb.mesh);
  entities.push(wb);
}

// --- 5. Triple Walk-In Fume Hoods (Hood A @ 3.6, Hood B @ 6.9, Hood C @ 10.2) ---
const hoodVessels = [
  ['flask250', new THREE.Vector3(2.95, 0.955, -9.15), 'Hood A Reaction Flask'],
  ['beaker500', new THREE.Vector3(3.55, 0.955, -9.15), 'Hood A 500 mL Beaker'],
  ['crucible', new THREE.Vector3(6.25, 0.955, -9.15), 'Hood B Thermite Crucible'],
  ['beaker500', new THREE.Vector3(6.85, 0.955, -9.15), 'Hood B Heavy Beaker'],
  ['crucible', new THREE.Vector3(9.55, 0.955, -9.15), 'Hood C Containment Crucible'],
  ['beaker500', new THREE.Vector3(10.15, 0.955, -9.15), 'Hood C Containment Beaker']
];
for (const [kind, pos, label] of hoodVessels) {
  const v = createVessel(kind, pos, label);
  scene.add(v.mesh);
  entities.push(v);
  updatables.push(v);
  vessels.push(v);
}

// Distribute all hood reagents across the 3 Fume Hoods (2 staggered rows per hood, zero overlap!)
const hoodCenters = [3.6, 6.9, 10.2];
const perHood = Math.ceil(hoodShelf.length / 3);
hoodShelf.forEach((id, idx) => {
  const group = Math.min(2, Math.floor(idx / perHood));
  const subIdx = idx - group * perHood;
  const row = Math.floor(subIdx / 4);
  const col = subIdx % 4;
  const hx = hoodCenters[group] - 0.54 + col * 0.36;
  const hz = row === 0 ? -9.62 : -9.42;
  const b = createReagentBottle(id, new THREE.Vector3(hx, 0.955, hz));
  scene.add(b.mesh);
  entities.push(b);
});

// --- 6. Left Prep & Glassware Bench (X = -12.3, Y = 0.933) ---
const prepVessels = [
  ['beaker250', new THREE.Vector3(-12.3, 0.933, -4.0), 'Reserve 250 mL Beaker'],
  ['beaker500', new THREE.Vector3(-12.3, 0.933, -3.1), 'Reserve 500 mL Beaker'],
  ['flask250', new THREE.Vector3(-12.3, 0.933, -2.2), 'Reserve Erlenmeyer Flask'],
  ['volumetric250', new THREE.Vector3(-12.3, 0.933, -1.3), 'Reserve Volumetric Flask'],
  ['roundbottom500', new THREE.Vector3(-12.3, 0.933, -0.4), 'Reserve Round-Bottom Flask'],
  ['crucible', new THREE.Vector3(-12.3, 0.933, 0.5), 'Reserve Porcelain Crucible'],
  ['cylinder100', new THREE.Vector3(-12.3, 0.933, 1.4), 'Reserve 100 mL Cylinder'],
  ['testtube', new THREE.Vector3(-12.3, 0.933, 2.3), 'Reserve Test Tube']
];
for (const [kind, pos, label] of prepVessels) {
  const v = createVessel(kind, pos, label);
  scene.add(v.mesh);
  entities.push(v);
  updatables.push(v);
  vessels.push(v);
}

// --- 7. Initialize Player, Open Book, Encyclopedia, Mystery Quiz & Journal ---
player = new LabPlayer(camera, scene, canvas, envData, entities, onReaction);
player.vfxSystem = vfxSystem;

const tabsEl = document.getElementById('notebook-tabs');
const leftEl = document.getElementById('book-left-content');
const rightEl = document.getElementById('book-right-content');
const leftFolioEl = document.getElementById('book-left-folio');
const rightFolioEl = document.getElementById('book-right-folio');

let activeTab = 0; // 0..3 = protocols, 'catalog', 'mystery', 'journal', 'ach'
let selectedExp = EXPERIMENT_CATEGORIES[0].items[0];
let protoQuery = '';
let catalogQuery = '';
let selectedCatalog = REACTION_CATALOG[0];
let journalEntries = JSON.parse(localStorage.getItem('alchemia_journal') || '[]');

let examMode = false;
let examStartTime = 0;

function renderBook() {
  tabsEl.querySelectorAll('.nb-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === String(activeTab));
  });

  if (activeTab === 'flowchart') {
    leftFolioEl.textContent = '+1 / +2 PRACTICAL SALT ANALYSIS MAPS';
    rightFolioEl.textContent = 'EXAM NOTES, FORMULAS & VIVA TRAPS';
    leftEl.innerHTML = `<svg viewBox="0 0 380 340" style="width:100%;height:auto;font-family:Segoe UI,sans-serif;font-size:10.5px;">
      <rect x="10" y="6" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="27" fill="#38bdf8" text-anchor="middle" font-weight="bold">Gr 0: NH₄⁺ → NaOH + Δ → NH₃↑ (White fumes w/ HCl)</text>
      <rect x="10" y="46" width="360" height="34" rx="6" fill="#1e293b"/><text x="190" y="67" fill="#f8fafc" text-anchor="middle" font-weight="bold">Gr I: Pb²⁺ → Dil. HCl → PbCl₂↓ (KI Golden / K₂CrO₄ Yellow)</text>
      <rect x="10" y="86" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="107" fill="#34d399" text-anchor="middle" font-weight="bold">Gr II: Cu²⁺ → H₂S+HCl → CuS↓ (NH₃ Blue / K₄Fe(CN)₆ Brown)</text>
      <rect x="10" y="126" width="360" height="34" rx="6" fill="#1e293b"/><text x="190" y="147" fill="#fbbf24" text-anchor="middle" font-weight="bold">Gr III: Fe³⁺ (KSCN Red / Prussian Blue) • Al³⁺ (White Al(OH)₃↓)</text>
      <rect x="10" y="166" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="187" fill="#c084fc" text-anchor="middle" font-weight="bold">Gr IV: Zn²⁺ (White) • Mn²⁺ (Pink) • Ni²⁺ (Green) • Co²⁺ (Blue SCN)</text>
      <rect x="10" y="206" width="360" height="34" rx="6" fill="#1e293b"/><text x="190" y="227" fill="#fb7185" text-anchor="middle" font-weight="bold">Gr V: Ba²⁺ (Yellow CrO₄²⁻/Green) • Sr²⁺ (Crimson) • Ca²⁺ (Brick-Red)</text>
      <rect x="10" y="246" width="360" height="34" rx="6" fill="#0f172a"/><text x="190" y="267" fill="#cbd5e1" text-anchor="middle" font-weight="bold">Dil. H₂SO₄ Anions: CO₃²⁻ (Limewater) • S²⁻ (PbS Black) • NO₂⁻ (I₂ Blue)</text>
      <rect x="10" y="286" width="360" height="34" rx="6" fill="#450a0a"/><text x="190" y="307" fill="#fca5a5" text-anchor="middle" font-weight="bold">Conc. H₂SO₄: Cl⁻ (AgCl) • Br⁻ (AgBr) • I⁻ (AgI) • NO₃⁻ (Brown Ring)</text>
    </svg>`;
    rightEl.innerHTML = `
      <div class="calc-card" style="margin-bottom:8px;background:#09090b;color:#f8fafc;border-color:#27272a;">
        <div class="calc-title" style="color:#fff;">Exam Readiness &amp; 1-Click Reaction Showcase</div>
        <div style="font-size:11.5px;color:#e4e4e7;line-height:1.55;">
          • <b>XP Progress:</b> ${player.xp} XP &nbsp;•&nbsp; <b>Badges:</b> ${player.unlockedAch.size} &nbsp;•&nbsp; <b>Logged Rxns:</b> ${sessionRxnLog.length}<br/>
          • Launch any signature VFX demo right on the central beaker or start a random JEE drill:
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;">
          <button id="btn-quick-drill" style="background:#ffffff;color:#09090b;border:none;border-radius:999px;padding:4px 10px;font-size:10.5px;font-weight:800;cursor:pointer;">Random JEE Drill →</button>
          <button class="demo-btn" data-demo="thermite" style="background:#27272a;color:#fff;border:1px solid #52525b;border-radius:999px;padding:4px 9px;font-size:10.5px;font-weight:700;cursor:pointer;">Demo: Thermite</button>
          <button class="demo-btn" data-demo="smokeCascade" style="background:#27272a;color:#fff;border:1px solid #52525b;border-radius:999px;padding:4px 9px;font-size:10.5px;font-weight:700;cursor:pointer;">Demo: CO₂ Fog</button>
          <button class="demo-btn" data-demo="goldenRain" style="background:#27272a;color:#fff;border:1px solid #52525b;border-radius:999px;padding:4px 9px;font-size:10.5px;font-weight:700;cursor:pointer;">Demo: Golden Rain</button>
          <button class="demo-btn" data-demo="chemilum" style="background:#27272a;color:#fff;border:1px solid #52525b;border-radius:999px;padding:4px 9px;font-size:10.5px;font-weight:700;cursor:pointer;">Demo: Luminol</button>
          <button class="demo-btn" data-demo="volcano" style="background:#27272a;color:#fff;border:1px solid #52525b;border-radius:999px;padding:4px 9px;font-size:10.5px;font-weight:700;cursor:pointer;">Demo: Volcano</button>
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">+1 / +2 Titration Formula Sheet (Board Exam)</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>Molarity:</b> M₁V₁ / n₁ = M₂V₂ / n₂<br/>
          • <b>Redox n-factors:</b> KMnO₄ = <b>5</b> (acidic), Oxalic Acid = <b>2</b>, Mohr's Salt = <b>1</b><br/>
          • <b>Indicators:</b> KMnO₄ is a <i>self-indicator</i> (colorless → faint permanent pink). HCl/NaOH uses Phenolphthalein (pH 8.2–10).
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">Why Group Reagents Precipitate (Common Ion Effect)</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>Gr II vs Gr IV:</b> HCl suppresses [S²⁻] via common-ion H⁺ so only low-Ksp sulfides (CuS) precipitate; NH₄OH raises [S²⁻] for ZnS, MnS, NiS, CoS!<br/>
          • <b>Amphoteric Zn²⁺:</b> Zn(OH)₂ dissolves in excess NaOH → [Zn(OH)₄]²⁻.
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">Organic Functional Group Quick-Check</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>Aldehyde:</b> Tollens (Silver Mirror) / Fehling (Brick-Red Cu₂O↓)<br/>
          • <b>Phenol:</b> Neutral FeCl₃ (Deep Violet Complex)<br/>
          • <b>Acetate (CH₃COO⁻):</b> Neutral FeCl₃ (Wine Red) / Ethanol + H₂SO₄ (Fruity Ester)
        </div>
      </div>
      <div class="calc-card" style="margin-bottom:8px;">
        <div class="calc-title">Flame Test Spectral Strip (Quick Recall)</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;font-size:10.5px;font-weight:700;margin-top:4px;">
          <span style="background:#f43f5e;color:#fff;padding:2px 6px;border-radius:4px;">Li⁺ Crimson</span>
          <span style="background:#fbbf24;color:#000;padding:2px 6px;border-radius:4px;">Na⁺ Gold</span>
          <span style="background:#c084fc;color:#fff;padding:2px 6px;border-radius:4px;">K⁺ Lilac</span>
          <span style="background:#f97316;color:#fff;padding:2px 6px;border-radius:4px;">Ca²⁺ Brick-Red</span>
          <span style="background:#ef4444;color:#fff;padding:2px 6px;border-radius:4px;">Sr²⁺ Scarlet</span>
          <span style="background:#84cc16;color:#000;padding:2px 6px;border-radius:4px;">Ba²⁺ Apple-Green</span>
          <span style="background:#10b981;color:#fff;padding:2px 6px;border-radius:4px;">Cu²⁺ Emerald</span>
        </div>
      </div>
      <div class="calc-card">
        <div class="calc-title">High-Yield Solubility &amp; Ksp Traps</div>
        <div style="font-size:11.5px;color:#27272a;line-height:1.55;">
          • <b>PbCl₂:</b> White Group I needles, <i>soluble in hot H₂O</i> (unlike AgCl!).<br/>
          • <b>BaSO₄ vs BaSO₃:</b> BaSO₄ is insoluble in conc. HCl; BaSO₃ dissolves → SO₂↑.<br/>
          • <b>Ag Halides in NH₃:</b> AgCl (soluble) • AgBr (sparingly) • AgI (insoluble!).<br/>
          • <b>ZnS:</b> The only <i>white</i> Group IV sulfide (CoS, NiS, FeS are black; MnS buff-pink).
        </div>
      </div>
    `;
    document.getElementById('btn-quick-drill')?.addEventListener('click', () => {
      const pool = EXPERIMENT_CATEGORIES.flatMap((c) => c.items).filter((it) => it.arSteps?.length);
      if (pool.length === 0) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      player.startExperiment(pick);
      player.toggleNotebook(false);
      player.notify(`Quick Drill Active: ${pick.title} — follow Smart Glasses!`, 'ach');
    });
    rightEl.querySelectorAll('.demo-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.getAttribute('data-demo');
        const target = vessels[0];
        if (!target) return;
        const wp = target.mesh.getWorldPosition(new THREE.Vector3());
        const cMap = { thermite: 0xfef08a, smokeCascade: 0xf1f5f9, goldenRain: 0xfde047, chemilum: 0x38bdf8, volcano: 0xf97316 };
        target.mixture.clear();
        target.mixture.addReagent('H2O', 85);
        target.mixture.displayColor.setHex(kind === 'chemilum' ? 0x0284c7 : kind === 'goldenRain' ? 0xfacc15 : kind === 'volcano' ? 0x16a34a : 0xe2e8f0);
        target.mixture.opacity = 0.72;
        target.updateVisuals();
        vfxSystem.trigger(kind, wp, cMap[kind] || 0xfef08a, 1);
        if (kind === 'thermite' || kind === 'volcano') labAudio.playExplosion(0.8);
        else labAudio.playFizz();
        player.toggleNotebook(false);
        player.teleportTo(wp.x - 0.15, wp.z + 1.5, 0);
        player.notify(`Live Showcase Demo: ${kind.toUpperCase()} active!`, 'rxn');
      });
    });
    return;
  }

  if (activeTab === 'quiz') {
    const pool = fcMissedOnly ? FLASHCARDS.filter((c) => missedSet.has(c.id)) : FLASHCARDS;
    if (pool.length === 0) {
      leftFolioEl.textContent = 'SPACED REPETITION DRILL';
      rightFolioEl.textContent = 'MISTAKE NOTEBOOK EMPTY';
      leftEl.innerHTML = `<div class="proto-title">Zero Missed Cards!</div><div class="proto-desc">You cleared every missed flashcard.</div><button id="btn-fc-all" class="j-btn primary">Practice All Flashcards</button>`;
      rightEl.innerHTML = `<div class="proto-desc">Keep testing yourself using Mystery Salt [?] or Smart Glasses QUIZ mode [Y].</div>`;
      document.getElementById('btn-fc-all')?.addEventListener('click', () => { fcMissedOnly = false; fcIndex = 0; renderBook(); });
      return;
    }
    fcIndex = fcIndex % pool.length;
    const card = pool[fcIndex];
    leftFolioEl.textContent = `FLASHCARD ${fcIndex + 1} / ${pool.length}`;
    rightFolioEl.textContent = `MISTAKE NOTEBOOK (${missedSet.size} SAVED)`;
    leftEl.innerHTML = `
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <button id="btn-fc-toggle" class="j-btn">${fcMissedOnly ? 'Show All Cards' : `Drill Missed Only (${missedSet.size})`}</button>
        <button id="btn-fc-next" class="j-btn">Skip / Next →</button>
      </div>
      <div class="proto-title">${card.q}</div>
      <div id="fc-opts" style="display:grid;gap:7px;margin-top:10px;"></div>
    `;
    rightEl.innerHTML = `<div class="proto-title">Study Tip</div><div class="proto-desc">${missedSet.has(card.id) ? 'This card is flagged in your Mistake Notebook — get it right to clear it!' : 'Answering wrong automatically saves the question for revision.'}<br/><br/><b>Quick Reference:</b> Open the <b>Flowcharts</b> tab anytime for Cation &amp; Anion analysis groups.</div>`;
    document.getElementById('btn-fc-toggle')?.addEventListener('click', () => { fcMissedOnly = !fcMissedOnly; fcIndex = 0; renderBook(); });
    document.getElementById('btn-fc-next')?.addEventListener('click', () => { fcIndex++; renderBook(); });
    const optsEl = document.getElementById('fc-opts');
    card.opts.forEach((txt, oi) => {
      const ob = document.createElement('button');
      ob.className = 'j-btn';
      ob.style.textAlign = 'left';
      ob.textContent = `${String.fromCharCode(65 + oi)}. ${txt}`;
      ob.addEventListener('click', () => {
        if (oi === card.ans) {
          missedSet.delete(card.id);
          localStorage.setItem('alchemia_missed_fc', JSON.stringify([...missedSet]));
          player.xp += 15;
          localStorage.setItem('alchemia_xp', String(player.xp));
          player._updateRankHud();
          player.notify(`Correct! ${card.note} (+15 XP)`, 'ach');
          fcIndex++;
        } else {
          missedSet.add(card.id);
          localStorage.setItem('alchemia_missed_fc', JSON.stringify([...missedSet]));
          player.notify(`Saved to Mistake Notebook! Hint: ${card.note}`, 'warn');
        }
        renderBook();
      });
      optsEl?.appendChild(ob);
    });
    return;
  }

  if (activeTab === 'catalog') {
    leftFolioEl.textContent = `REACTION ENCYCLOPEDIA (${REACTION_CATALOG.length} REACTIONS)`;
    rightFolioEl.textContent = 'REACTION MECHANISM & NOTES';
    leftEl.innerHTML = `<input id="cat-search" class="book-search" placeholder="Filter reactions (e.g. Fe3+, Tollens, Thermite, CrO5, AgNO3)..." value="${catalogQuery.replace(/"/g, '&quot;')}" />`;
    const listWrap = document.createElement('div');
    const q = catalogQuery.trim().toLowerCase();
    const filtered = REACTION_CATALOG.filter((r) => !q || `${r.cat} ${r.name} ${r.eq} ${r.note}`.toLowerCase().includes(q));
    for (const r of filtered) {
      const div = document.createElement('div');
      div.className = `book-item ${r === selectedCatalog ? 'selected' : ''}`;
      div.innerHTML = `<div class="book-item-title">${r.name}</div><div class="book-item-eq">${r.eq}</div>`;
      div.addEventListener('click', () => { selectedCatalog = r; renderBook(); });
      listWrap.appendChild(div);
    }
    leftEl.appendChild(listWrap);
    document.getElementById('cat-search').addEventListener('input', (e) => {
      catalogQuery = e.target.value;
      renderBook();
      const el = document.getElementById('cat-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    rightEl.innerHTML = `
      <div class="proto-title">${selectedCatalog.name}</div>
      <div class="proto-eq">${selectedCatalog.eq}</div>
      <div class="proto-desc"><b>Category:</b> ${selectedCatalog.cat}<br/><br/><b>Mechanism &amp; Lab Note:</b><br/>${selectedCatalog.note}</div>
    `;
    return;
  }

  if (activeTab === 'mystery') {
    leftFolioEl.textContent = examMode ? 'JEE PRACTICAL EXAM MODE (TIMED)' : 'JEE UNKNOWN SALT CHALLENGE';
    rightFolioEl.textContent = 'SUBMIT IDENTIFICATION & VIVA';
    const elapsedSec = examMode ? Math.floor((Date.now() - examStartTime) / 1000) : 0;
    leftEl.innerHTML = `
      <div class="proto-title">${examMode ? `Timed Practical Exam (${elapsedSec}s elapsed)` : 'Unknown Sample Analyzer'}</div>
      <div class="proto-desc">
        Walk to the <b>JEE Unknown Salt Generator [?]</b> in the Analytical Suite (or dispense right here) to fill the Mystery Beaker with an unlabeled salt.<br/><br/>
        Use reagents (KSCN, BaCl₂, AgNO₃, NH₄OH, KI, HCl), the <b>pH Meter</b>, and the <b>Platinum Flame Test Loop</b> to identify both Cation and Anion!
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="btn-dispense-mystery" class="btn-ar-guide">Dispense Mystery Salt [?]</button>
        <button id="btn-toggle-exam" class="j-btn">${examMode ? 'Switch to Practice Hints' : 'Start Timed Exam Mode (No Hints)'}</button>
      </div>
    `;
    document.getElementById('btn-dispense-mystery').addEventListener('click', () => {
      dispenseMysterySample(player);
      if (examMode) examStartTime = Date.now();
      renderBook();
    });
    document.getElementById('btn-toggle-exam').addEventListener('click', () => {
      examMode = !examMode;
      examStartTime = Date.now();
      if (examMode && !mysteryBeaker.mixture.mysteryTag) dispenseMysterySample(player);
      renderBook();
    });

    const VIVA_BANK = {
      default: [
        {
          q: 'Why does the Brown Ring Test require conc. H₂SO₄ poured slowly down the test-tube side?',
          opts: ['To form a distinct dense acid interface hosting [Fe(H₂O)₅(NO)]²⁺', 'To precipitate BaSO₄ quickly', 'To cool the water below 0 °C', 'To neutralize NaOH'],
          ans: 0
        },
        {
          q: 'Why must metallic Na or K + H₂O run inside an active chemical Fume Hood?',
          opts: ['It releases explosive H₂↑ gas and caustic alkali mist', 'It absorbs atmospheric nitrogen', 'It freezes the beaker glass', 'It forms harmless CO₂ bubbles'],
          ans: 0
        },
        {
          q: 'What confirms chloride ions (Cl⁻) after adding AgNO₃ + dilute HNO₃?',
          opts: ['Curdy white AgCl↓ soluble in excess NH₄OH', 'Yellow precipitate insoluble in NH₄OH', 'Crimson flame test', 'Instant blue chemiluminescence'],
          ans: 0
        },
        {
          q: 'Which flame color confirms Potassium (K⁺) ions on a clean Platinum wire loop?',
          opts: ['Lilac / Pale Violet', 'Golden Yellow', 'Apple Green', 'Brick Red'],
          ans: 0
        }
      ]
    };
    const vivaList = VIVA_BANK.default;
    const vivaIdx = activeMystery.id.charCodeAt(0) % vivaList.length;
    const viva = vivaList[vivaIdx];
    const vivaKey = `viva_${activeMystery.id}`;
    const vivaDone = Boolean(window._solvedVivas?.has(vivaKey));

    rightEl.innerHTML = `
      <div class="proto-title">${mysteryBeaker.mixture.mysteryTag ? activeMystery.label : 'No Active Sample Yet'}</div>
      <div class="proto-eq">${mysteryBeaker.mixture.mysteryTag ? (examMode ? 'EXAM MODE: Hints Locked! Test physically with reagents.' : `Hint: ${activeMystery.hint}`) : 'Click "Dispense Mystery Salt" on the left page to begin!'}</div>
      <div style="font-size:11px;color:#52525b;margin-bottom:8px;font-family:var(--mono);">Rubric: Salt ID (+45/+80 XP) • Group Reagent • Confirmatory • Viva MCQ (+25 XP once)</div>
      <div class="proto-desc">1. Select the matching Salt Identity:</div>
      <div class="quiz-grid" id="quiz-grid"></div>
      <div class="calc-card" style="margin-top:12px;">
        <div class="calc-title">CBSE / JEE Viva MCQ ${vivaDone ? '(Completed ✓)' : '(+25 XP one-time)'}</div>
        <div style="font-size:12px;color:#27272a;margin-bottom:8px;"><b>Q:</b> ${viva.q}</div>
        <div id="viva-opts" style="display:grid;gap:5px;"></div>
      </div>
    `;
    const vivaOptsEl = document.getElementById('viva-opts');
    viva.opts.forEach((optTxt, oi) => {
      const ob = document.createElement('button');
      ob.className = 'j-btn';
      ob.style.textAlign = 'left';
      ob.textContent = `${String.fromCharCode(65 + oi)}. ${optTxt}`;
      ob.disabled = vivaDone;
      ob.addEventListener('click', () => {
        if (!window._solvedVivas) window._solvedVivas = new Set();
        if (window._solvedVivas.has(vivaKey)) return;
        if (oi === viva.ans) {
          window._solvedVivas.add(vivaKey);
          player.xp += 25;
          localStorage.setItem('alchemia_xp', String(player.xp));
          player._updateRankHud();
          player.notify('Viva MCQ Correct (+25 XP)!', 'ach');
          renderBook();
        } else {
          player.notify('Not quite — review the confirmatory reagent & try again!', 'warn');
        }
      });
      vivaOptsEl?.appendChild(ob);
    });
    const grid = document.getElementById('quiz-grid');
    MYSTERY_SALTS.forEach((ms) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-btn';
      btn.textContent = `${REAGENTS[ms.reagentId].formula} (${ms.cation} / ${ms.anion})`;
      btn.addEventListener('click', () => {
        if (!mysteryBeaker.mixture.mysteryTag) {
          player.notify('Dispense a Mystery Salt first!', 'warn');
          return;
        }
        if (ms.id === mysteryBeaker.mixture.mysteryTag) {
          const secs = examMode ? Math.max(1, Math.floor((Date.now() - examStartTime) / 1000)) : 0;
          const bonus = examMode ? 80 : 45;
          mysteryBeaker.mixture.mysteryTag = null;
          player.unlockAchievement('mystery_solver');
          player.xp += bonus;
          localStorage.setItem('alchemia_xp', String(player.xp));
          player._updateRankHud();
          player.notify(examMode ? `EXAM PASSED (Grade A+ in ${secs}s): Identified ${REAGENTS[ms.reagentId].name} (+${bonus} XP)!` : `CORRECT! Identified ${REAGENTS[ms.reagentId].name} (+45 XP)!`, 'ach');
          renderBook();
        } else {
          player.notify(`Not ${REAGENTS[ms.reagentId].formula} — run another confirmatory test!`, 'warn');
        }
      });
      grid.appendChild(btn);
    });
    return;
  }

  if (activeTab === 'journal') {
    leftFolioEl.textContent = 'SAVED LAB LOGS';
    rightFolioEl.textContent = 'PERSONAL RESEARCH JOURNAL';
    leftEl.innerHTML =
      journalEntries.length === 0
        ? `<div class="proto-desc">No saved observations yet. Write your titration volumes, flame colors, or reaction logs on the right page!</div>`
        : journalEntries
            .map((j) => `<div class="journal-entry"><div class="journal-date">${j.date}</div><div class="journal-text">${j.text.replace(/</g, '&lt;')}</div></div>`)
            .join('');

    rightEl.innerHTML = `
      <div class="proto-title">Record Lab Observation</div>
      <textarea id="journal-input" class="journal-area" placeholder="Record molarities, observed colors, precipitates, temperature changes, or JEE test confirmations..."></textarea>
      <div class="journal-btns" style="flex-wrap:wrap;gap:6px;">
        <button id="btn-insert-rxn" class="j-btn">Insert Last Rxn</button>
        <button id="btn-save-journal" class="j-btn primary">Save Entry (+XP)</button>
        <button id="btn-export-report" class="j-btn">Export .md</button>
        <button id="btn-export-record" class="j-btn">Practical Sheet (.html)</button>
        <button id="btn-export-csv" class="j-btn">Sensor CSV (.csv)</button>
        <button id="btn-save-ws" class="j-btn">Save Workspace</button>
        <button id="btn-load-ws" class="j-btn">Load Workspace</button>
      </div>
      ${sessionRxnLog.length ? `<div class="calc-card" style="margin-top:12px;"><div class="calc-title">Auto-Captured Session Reactions (Click Save to record)</div><div style="font-family:var(--mono);font-size:11px;color:#3f3f46;line-height:1.5;">${sessionRxnLog.slice(0, 6).map((x) => `• [${x.time}] ${x.text.replace(/</g, '&lt;')}`).join('<br/>')}</div></div>` : ''}
    `;
    document.getElementById('btn-export-record')?.addEventListener('click', () => {
      const rows = sessionRxnLog.length
        ? sessionRxnLog.map((r, i) => `<tr><td>${i + 1}</td><td>${r.time}</td><td>${r.text.replace(/</g, '&lt;')}</td></tr>`).join('')
        : '<tr><td colspan="3">Perform experiments to populate observations.</td></tr>';
      const html = `<!doctype html><html><head><meta charset="utf-8"><title>Alchemia Practical Record</title><style>body{font-family:Segoe UI,Arial,sans-serif;max-width:860px;margin:28px auto;color:#111}h1{border-bottom:2px solid #0f172a;padding-bottom:6px}table{width:100%;border-collapse:collapse;margin:14px 0}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left;font-size:13px}th{background:#f1f5f9}.note{background:#f8fafc;border-left:4px solid #0284c7;padding:10px 14px;margin:12px 0}@media print{button{display:none}}</style></head><body><button onclick="window.print()">Print / Save as PDF</button><h1>Alchemia Practical Record Sheet</h1><p><b>Rank:</b> ${document.getElementById('hud-rank')?.textContent || 'Chem'} | <b>XP:</b> ${player.xp} | <b>Safety Score:</b> ${labSafetyScore}% | <b>Date:</b> ${new Date().toLocaleDateString()}</p><div class="note"><b>Aim:</b> Perform qualitative, volumetric, and thermochemical experiments with observation &amp; inference logging.</div><h3>Observation &amp; Reaction Table</h3><table><thead><tr><th>#</th><th>Time</th><th>Balanced Equation / Observation</th></tr></thead><tbody>${rows}</tbody></table><h3>Student Journal Notes</h3><p>${journalEntries.map((j) => `<b>${j.date}:</b> ${j.text.replace(/</g, '&lt;')}`).join('<br/><br/>') || 'None recorded.'}</p><h3>Safety Precautions</h3><ul><li>Perform alkali metal, concentrated acid, and gas-evolution reactions inside an active Fume Hood.</li><li>Wear safety goggles &amp; nitrile gloves; rinse glassware with deionized water between tests.</li></ul></body></html>`;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Alchemia_Practical_Record_${new Date().toISOString().slice(0, 10)}.html`;
      a.click();
      URL.revokeObjectURL(a.href);
      player.notify('Exported Printable Practical Record Sheet (.html)!', 'ach');
    });
    document.getElementById('btn-export-csv')?.addEventListener('click', () => {
      const header = 'Vessel,Volume_mL,pH,Temp_C,Precipitates,Stoichiometry';
      const lines = vessels.map((v) => {
        const m = v.mixture;
        const ppts = m.precipitates.map((p) => p.formula).join('|') || 'None';
        const sto = (m.getStoichiometrySummary?.() || '').replace(/,/g, ';');
        return `"${v.name}",${m.totalVolumeMl.toFixed(1)},${m.pH.toFixed(2)},${m.temperature.toFixed(1)},"${ppts}","${sto}"`;
      });
      const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Alchemia_Sensor_Log_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
      player.notify('Exported CSV Sensor Data Log (.csv)!', 'ach');
    });
    document.getElementById('btn-save-ws')?.addEventListener('click', () => {
      const data = vessels.map((v) => ({
        name: v.name,
        components: { ...v.mixture.components },
        solidGrams: { ...v.mixture.solidGrams },
        precipitates: v.mixture.precipitates.map((p) => ({ ...p })),
        silverMirror: v.mixture.silverMirror,
        foamLevel: v.mixture.foamLevel,
        mysteryTag: v.mixture.mysteryTag,
        temp: v.mixture.temperature,
        pos: [v.mesh.position.x, v.mesh.position.y, v.mesh.position.z]
      }));
      localStorage.setItem('alchemia_workspace_v2', JSON.stringify(data));
      player.notify(`Saved full lab workspace (${data.length} vessels + precipitates)!`, 'ach');
    });
    document.getElementById('btn-load-ws')?.addEventListener('click', () => {
      try {
        const raw = localStorage.getItem('alchemia_workspace_v2') || localStorage.getItem('alchemia_workspace_v1');
        if (!raw) { player.notify('No saved workspace found yet.', 'warn'); return; }
        const data = JSON.parse(raw);
        destruction.restoreAll();
        vessels.forEach((v, i) => {
          if (!data[i]) return;
          v.mixture.clear();
          v.mixture.components = { ...(data[i].components || {}) };
          v.mixture.solidGrams = { ...(data[i].solidGrams || {}) };
          v.mixture.precipitates = Array.isArray(data[i].precipitates) ? data[i].precipitates.map((p) => ({ ...p })) : [];
          v.mixture.silverMirror = data[i].silverMirror || 0;
          v.mixture.foamLevel = data[i].foamLevel || 0;
          v.mixture.mysteryTag = data[i].mysteryTag || null;
          v.mixture.temperature = data[i].temp || 22.0;
          if (Array.isArray(data[i].pos) && data[i].pos.length === 3 && !v.placedSlot) {
            v.mesh.position.set(data[i].pos[0], data[i].pos[1], data[i].pos[2]);
          }
          v.mixture.recomputeVisuals();
          v.updateVisuals();
        });
        player.notify('Loaded full lab workspace (reagents, precipitates, mirrors & temps)!', 'ach');
      } catch {
        player.notify('Failed to load workspace data.', 'warn');
      }
    });
    document.getElementById('btn-export-report')?.addEventListener('click', () => {
      const md = [
        `# Alchemia Laboratory Report`,
        `**Researcher Rank:** ${document.getElementById('hud-rank')?.textContent || 'Chem'} | **XP:** ${player.xp} | **Safety Score:** ${labSafetyScore}%`,
        ``,
        `## Auto-Captured Reactions (${sessionRxnLog.length})`,
        ...(sessionRxnLog.length ? sessionRxnLog.map((r) => `- [${r.time}] ${r.text}`) : ['- None yet']),
        ``,
        `## Saved Lab Journal Notes (${journalEntries.length})`,
        ...(journalEntries.length ? journalEntries.map((j) => `### ${j.date}\n${j.text}\n`) : ['No manual notes recorded.'])
      ].join('\n');
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Alchemia_Lab_Report_${new Date().toISOString().slice(0, 10)}.md`;
      a.click();
      URL.revokeObjectURL(a.href);
      player.notify('Exported Markdown Lab Report (.md)!', 'ach');
    });
    document.getElementById('btn-insert-rxn').addEventListener('click', () => {
      const ta = document.getElementById('journal-input');
      if (player.lastReactionSummary) {
        ta.value = (ta.value ? ta.value + '\n' : '') + `[Observed] ${player.lastReactionSummary}`;
      } else {
        player.notify('Perform a reaction first to insert its live data.', 'warn');
      }
    });
    document.getElementById('btn-save-journal').addEventListener('click', () => {
      const ta = document.getElementById('journal-input');
      const txt = ta.value.trim();
      if (!txt) return;
      journalEntries.unshift({ date: new Date().toLocaleString(), text: txt });
      localStorage.setItem('alchemia_journal', JSON.stringify(journalEntries.slice(0, 40)));
      player.unlockAchievement('journal_author');
      renderBook();
    });
    return;
  }

  if (activeTab === 'ach') {
    leftFolioEl.textContent = 'MILESTONES & BADGES';
    rightFolioEl.textContent = 'CAREER PROFILE';
    leftEl.innerHTML = ACHIEVEMENTS.map((a) => {
      const done = player.unlockedAch.has(a.id);
      return `
        <div class="ach-card ${done ? 'unlocked' : ''}">
          <div class="ach-title"><span>${done ? '★ ' : '☆ '}${a.title}</span><span class="ach-xp">+${a.xp} XP</span></div>
          <div class="ach-desc">${a.desc}</div>
        </div>
      `;
    }).join('');
    rightEl.innerHTML = `
      <div class="proto-title">Researcher Profile</div>
      <div class="proto-eq">Rank: ${document.getElementById('hud-rank').textContent}  |  Total XP: ${player.xp}</div>
      <div class="proto-desc">
        Unlocked Milestones: <b>${player.unlockedAch.size} / ${ACHIEVEMENTS.length}</b><br/><br/>
        Complete JEE qualitative salt tests, +1/+2 volumetric titrations, organic tests, Mystery Salt challenges, and high-energy demonstrations to earn XP!
      </div>
    `;
    return;
  }

  if (activeTab === 'calc') {
    leftFolioEl.textContent = 'STOICHIOMETRY & TITRATION SOLVER';
    rightFolioEl.textContent = 'pH / pOH & INDICATOR LAB CALCULATOR';
    leftEl.innerHTML = `
      <div class="calc-card">
        <div class="calc-title">Titration &amp; Dilution Equation (M₁V₁ = M₂V₂)</div>
        <div class="calc-grid">
          <div class="calc-field"><label>M₁ (mol/L)</label><input id="c-m1" type="number" step="0.1" value="3.0" /></div>
          <div class="calc-field"><label>V₁ (mL)</label><input id="c-v1" type="number" step="1" value="25" /></div>
          <div class="calc-field"><label>M₂ (mol/L)</label><input id="c-m2" type="number" step="0.1" value="2.0" /></div>
        </div>
        <div id="calc-dil-out" class="calc-out">V₂ Needed = 37.50 mL | Moles n = 0.0750 mol</div>
      </div>
      <div class="calc-card">
        <div class="calc-title">Solute Mass Solver (m = M × V(L) × Molar Mass)</div>
        <div class="calc-grid">
          <div class="calc-field"><label>Molarity (M)</label><input id="c-sm" type="number" step="0.1" value="0.5" /></div>
          <div class="calc-field"><label>Volume (mL)</label><input id="c-sv" type="number" step="5" value="250" /></div>
          <div class="calc-field"><label>MM (g/mol)</label><input id="c-smm" type="number" step="0.5" value="158.0" /></div>
        </div>
        <div id="calc-mass-out" class="calc-out">Weigh 19.750 g solid solute cleanly on the Analytical Balance</div>
      </div>
    `;
    rightEl.innerHTML = `
      <div class="calc-card">
        <div class="calc-title">Logarithmic pH / pOH / [H⁺] &amp; Indicator Predictor</div>
        <div class="calc-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
          <div class="calc-field"><label>Solution pH (0–14)</label><input id="c-ph" type="number" step="0.2" min="0" max="14" value="2.4" /></div>
          <div class="calc-field"><label>Temperature (°C)</label><input id="c-temp" type="number" step="1" value="25" /></div>
        </div>
        <div id="calc-ph-out" class="calc-out"></div>
      </div>
      <div class="calc-card">
        <div class="calc-title">Quick JEE Volumetric Reference Constants</div>
        <div style="font-family:var(--mono);font-size:11.5px;color:#27272a;line-height:1.65;">
          • R = 8.314 J·mol⁻¹·K⁻¹ = 0.0821 L·atm·mol⁻¹·K⁻¹<br/>
          • Kw (25 °C) = 1.0 × 10⁻¹⁴ → pH + pOH = 14.00<br/>
          • Phenolphthalein End-Point: pH 8.2 (Clear) → 10.0 (Magenta)<br/>
          • Methyl Orange Transition: pH 3.1 (Red) → 4.4 (Yellow)<br/>
          • Faraday Constant F = 96,485 C·mol⁻¹
        </div>
      </div>
    `;
    const updateCalc = () => {
      const m1 = parseFloat(document.getElementById('c-m1').value) || 0;
      const v1 = parseFloat(document.getElementById('c-v1').value) || 0;
      const m2 = parseFloat(document.getElementById('c-m2').value) || 0.0001;
      const mol = (m1 * v1) / 1000;
      const v2 = (m1 * v1) / m2;
      document.getElementById('calc-dil-out').textContent = `V₂ Needed = ${v2.toFixed(2)} mL  |  Moles n = ${mol.toFixed(4)} mol`;

      const sm = parseFloat(document.getElementById('c-sm').value) || 0;
      const sv = parseFloat(document.getElementById('c-sv').value) || 0;
      const smm = parseFloat(document.getElementById('c-smm').value) || 0;
      const grams = sm * (sv / 1000) * smm;
      document.getElementById('calc-mass-out').textContent = `Weigh ${grams.toFixed(3)} g solid solute on Analytical Balance`;

      const ph = Math.max(0, Math.min(14, parseFloat(document.getElementById('c-ph').value) || 0));
      const poh = 14 - ph;
      const hConc = Math.pow(10, -ph);
      const univHex = ph < 3 ? '#ef4444' : ph < 5.5 ? '#f97316' : ph < 6.5 ? '#eab308' : ph < 7.8 ? '#22c55e' : ph < 10 ? '#06b6d4' : '#7c3aed';
      const phen = ph >= 8.2 ? 'Magenta Pink' : 'Colorless';
      const mo = ph < 3.2 ? 'Crimson Red' : ph < 4.5 ? 'Orange' : 'Golden Yellow';
      document.getElementById('calc-ph-out').innerHTML =
        `pOH = ${poh.toFixed(2)} | [H⁺] = ${hConc.toExponential(2)} M<br/>` +
        `<span class="ph-swatch" style="background:${univHex}"></span>Universal Ind | Phenolphthalein: <b>${phen}</b> | Methyl Orange: <b>${mo}</b>`;
    };
    ['c-m1', 'c-v1', 'c-m2', 'c-sm', 'c-sv', 'c-smm', 'c-ph', 'c-temp'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateCalc);
    });
    updateCalc();
    return;
  }

  const cat = EXPERIMENT_CATEGORIES[Number(activeTab)] || EXPERIMENT_CATEGORIES[0];
  leftFolioEl.textContent = `${cat.category.toUpperCase()} (${cat.items.length} PROTOCOLS)`;
  rightFolioEl.textContent = 'STEP-BY-STEP EXPERIMENT PROTOCOL';

  const pq = protoQuery.trim().toLowerCase();
  const visibleExps = cat.items.filter((e) => !pq || `${e.title} ${e.equation} ${e.steps}`.toLowerCase().includes(pq));
  if (!visibleExps.includes(selectedExp) && visibleExps.length > 0) selectedExp = visibleExps[0];

  leftEl.innerHTML = `<input id="proto-search" class="book-search" placeholder="Search experiments in ${cat.category}..." value="${protoQuery.replace(/"/g, '&quot;')}" />`;
  for (const exp of visibleExps) {
    const item = document.createElement('div');
    item.className = `book-item ${exp === selectedExp ? 'selected' : ''}`;
    item.innerHTML = `<div class="book-item-title">${exp.title}</div><div class="book-item-eq">${exp.equation}</div>`;
    item.addEventListener('click', () => { selectedExp = exp; renderBook(); });
    leftEl.appendChild(item);
  }
  document.getElementById('proto-search').addEventListener('input', (e) => {
    protoQuery = e.target.value;
    renderBook();
    const el = document.getElementById('proto-search');
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  });

  const shelfName = { island: 'Central Island', salt: 'Salt Island', organic: 'Salt/Organic Island', hood: 'Fume Hood' };
  const reqPills = (selectedExp.arSteps || [])
    .map((s) => {
      if (s.targetReagent && REAGENTS[s.targetReagent]) {
        const r = REAGENTS[s.targetReagent];
        return `<span class="need-pill">${r.formula} <span>(${shelfName[r.shelf] || 'Lab'})</span></span>`;
      }
      if (s.targetEquip) return `<span class="need-pill">${s.targetEquip.toUpperCase()} <span>(Apparatus)</span></span>`;
      if (s.targetKind) return `<span class="need-pill">${s.targetKind.toUpperCase()}</span>`;
      return '';
    })
    .filter(Boolean)
    .join('');

  const checklistHtml = (selectedExp.arSteps || [])
    .map((s, idx) => `<div style="margin-bottom:5px;"><b>${idx + 1}.</b> ${s.text}</div>`)
    .join('');

  rightEl.innerHTML = `
    <div class="proto-title">${selectedExp.title}</div>
    <div class="proto-eq">${selectedExp.equation}</div>
    ${reqPills ? `<div class="proto-needs">${reqPills}</div>` : ''}
    <div class="proto-desc">${checklistHtml || selectedExp.steps}<br/><span style="color:#52525b;font-size:12px;">${selectedExp.steps}</span></div>
    <div class="proto-actions" style="flex-wrap:wrap;gap:6px;">
      <button id="btn-track-ar" class="btn-ar-guide">GUIDE ME WITH AI SMART GLASSES</button>
      <button id="btn-jump-ar" class="btn-ar-jump">TELEPORT TO FIRST REAGENT</button>
      <button id="btn-bring-reagents" class="j-btn">Bring Needed Reagents to Island</button>
    </div>
  `;
  document.getElementById('btn-track-ar').addEventListener('click', () => {
    player.startGuidedExperiment(selectedExp);
    player.pinBookAndPlay();
  });
  document.getElementById('btn-jump-ar').addEventListener('click', () => {
    player.startGuidedExperiment(selectedExp);
    player.pinBookAndPlay();
    player.teleportNearTarget(player.arTargetEntity);
  });
  document.getElementById('btn-bring-reagents')?.addEventListener('click', () => {
    const needed = [...new Set((selectedExp.arSteps || []).map((s) => s.targetReagent).filter(Boolean))];
    let placed = 0;
    needed.forEach((rid, idx) => {
      const bot = entities.find((e) => e.type === 'bottle' && e.reagentId === rid);
      if (bot?.mesh) {
        bot.placedSlot = null;
        bot.mesh.position.set(-1.1 + idx * 0.22, 0.933, 0.34);
        bot.mesh.visible = true;
        placed++;
      }
    });
    player.startGuidedExperiment(selectedExp);
    player.pinBookAndPlay();
    player.teleportTo(-0.4, 2.05, 0);
    player.notify(`Staged ${placed} reagent bottle(s) on Synthesis Island for ${selectedExp.title}!`, 'ach');
  });
}

const FLASHCARDS = [
  { id: 'fc1', q: 'Which reagent confirms Fe³⁺ with a blood-red complex?', opts: ['KSCN', 'BaCl₂', 'AgNO₃', 'CaCl₂'], ans: 0, note: 'Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (intense blood red).' },
  { id: 'fc2', q: 'What precipitate forms when Pb²⁺ reacts with KI?', opts: ['White PbCl₂', 'Golden Yellow PbI₂', 'Blue Cu(OH)₂', 'Black CuS'], ans: 1, note: 'Hot saturated PbI₂ recrystallizes as "Golden Rain".' },
  { id: 'fc3', q: 'Color of [Cu(NH₃)₄]²⁺ deep coordination complex?', opts: ['Pale Pink', 'Royal Sapphire Blue', 'Crimson', 'Colorless'], ans: 1, note: 'Excess NH₄OH dissolves pale blue Cu(OH)₂ into deep royal blue.' },
  { id: 'fc4', q: 'Which anion produces brown NO₂ fumes with conc. H₂SO₄ + Cu turnings?', opts: ['NO₃⁻', 'SO₄²⁻', 'Cl⁻', 'CO₃²⁻'], ans: 0, note: 'Nitrate salts evolve choking reddish-brown NO₂ gas.' },
  { id: 'fc5', q: 'Flame test color of Strontium (Sr²⁺)?', opts: ['Apple Green', 'Golden Yellow', 'Crimson Red', 'Lilac'], ans: 2, note: 'Sr²⁺ = Crimson, Ba²⁺ = Apple Green, K⁺ = Lilac, Na⁺ = Golden.' },
  { id: 'fc6', q: 'What causes the pink → electric blue shift in CoCl₂ + HCl?', opts: ['Le Chatelier [CoCl₄]²⁻ shift', 'Oxidation to Co⁴⁺', 'Hydrogen evolution', 'Precipitation of AgCl'], ans: 0, note: 'Excess Cl⁻ drives tetrahedral blue [CoCl₄]²⁻ formation.' }
];
let fcIndex = 0;
let fcMissedOnly = false;
let missedSet = new Set(JSON.parse(localStorage.getItem('alchemia_missed_fc') || '[]'));

// Build Book Tabs
EXPERIMENT_CATEGORIES.forEach((cat, idx) => {
  const b = document.createElement('button');
  b.className = `nb-tab ${idx === 0 ? 'active' : ''}`;
  b.dataset.tab = String(idx);
  b.textContent = idx === 0 ? 'JEE Salt' : idx === 1 ? '+1 / +2' : idx === 2 ? 'Organic' : 'Energetic';
  b.addEventListener('click', () => { activeTab = idx; renderBook(); });
  tabsEl.appendChild(b);
});

[
  ['catalog', 'All Reactions'],
  ['flowchart', 'Flowcharts'],
  ['quiz', 'Quiz & Drill'],
  ['calc', 'Chem Calc'],
  ['mystery', 'Mystery [?]'],
  ['journal', 'Journal'],
  ['ach', 'Badges']
].forEach(([id, label]) => {
  const b = document.createElement('button');
  b.className = 'nb-tab';
  b.dataset.tab = id;
  b.textContent = label;
  b.addEventListener('click', () => { activeTab = id; renderBook(); });
  tabsEl.appendChild(b);
});

player.onAchievementChange = () => {
  if (player.notebookOpen && activeTab === 'ach') renderBook();
};
renderBook();

// Zone Teleport Buttons
const zones = [
  { name: 'Synthesis & Titration Island', x: 0, z: 2.25, yaw: 0 },
  { name: 'Organic & JEE Salt Island', x: 0, z: 2.45, yaw: Math.PI },
  { name: 'Analytical & Mystery Suite', x: -2.0, z: -7.2, yaw: 0 },
  { name: 'Triple Walk-In Fume Hoods', x: 6.8, z: -7.2, yaw: 0 },
  { name: 'Prep & Glassware Vault', x: -10.2, z: -0.5, yaw: Math.PI / 2 },
  { name: 'Wet Sink & Safety Wash', x: 10.2, z: -0.5, yaw: -Math.PI / 2 }
];
const zoneBtns = document.getElementById('zone-buttons');
zones.forEach((z) => {
  const b = document.createElement('button');
  b.className = 'zone-btn';
  b.textContent = z.name;
  b.addEventListener('click', () => player.teleportTo(z.x, z.z, z.yaw));
  zoneBtns.appendChild(b);
});

// Smart Glasses GPS Finder
const gpsSearchEl = document.getElementById('gps-search');
const gpsResultsEl = document.getElementById('gps-results');
const gpsTargets = entities.filter(
  (e) => e.type === 'bottle' || e.type === 'equipment' || e.type === 'fumehood' || e.type === 'faucet' || e.type === 'flameloop'
);

function renderGpsResults(query = '') {
  const q = query.trim().toLowerCase();
  const filtered = gpsTargets
    .filter((e) => {
      if (!q) return true;
      const hay = `${e.name} ${e.badge || ''} ${e.reagent?.formula || ''} ${e.reagent?.kind || ''}`.toLowerCase();
      return hay.includes(q);
    })
    .slice(0, 24);

  gpsResultsEl.innerHTML = '';
  for (const ent of filtered) {
    const btn = document.createElement('button');
    btn.className = 'gps-item';
    btn.innerHTML = `<div class="gps-item-name">${ent.name}</div><div class="gps-item-sub">${ent.badge || ent.type.toUpperCase()}</div>`;
    btn.addEventListener('click', () => player.setGpsWaypoint(ent));
    gpsResultsEl.appendChild(btn);
  }
}
gpsSearchEl?.addEventListener('input', (e) => renderGpsResults(e.target.value));
renderGpsResults('');

// Graphics Quality Presets
document.querySelectorAll('.q-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.q-btn').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    const q = btn.dataset.q;
    if (q === 'low') {
      renderer.shadowMap.enabled = false;
      renderer.setPixelRatio(1);
      bloomEnabled = false;
      envData.setVolumetricVisible(false);
    } else if (q === 'med') {
      renderer.shadowMap.enabled = true;
      envData.keyLight.shadow.mapSize.set(1024, 1024);
      envData.keyLight.shadow.map?.dispose();
      envData.keyLight.shadow.map = null;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.1));
      bloomEnabled = true;
      envData.setVolumetricVisible(true);
    } else {
      renderer.shadowMap.enabled = true;
      envData.keyLight.shadow.mapSize.set(2048, 2048);
      envData.keyLight.shadow.map?.dispose();
      envData.keyLight.shadow.map = null;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
      bloomEnabled = true;
      envData.setVolumetricVisible(true);
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
    bloomPass.setSize(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5)));
    vfxSystem.gpu.setPixelRatio(renderer.getPixelRatio());
    player.notify(`Graphics preset: ${q.toUpperCase()}`);
  });
});

// UI Button Hooks (including Quick-Start Presets, Resume & Reset Lab!)
let selectedQuickStart = 'free';
const allExps = EXPERIMENT_CATEGORIES.flatMap((c) => c.items);
const quickStartButtons = [
  ['qs-free', 'free'],
  ['qs-thermite', 'thermite'],
  ['qs-titration', 'hcl_naoh'],
  ['qs-luminol', 'luminol_glow']
];
quickStartButtons.forEach(([elId, presetId]) => {
  const btn = document.getElementById(elId);
  btn?.addEventListener('click', () => {
    document.querySelectorAll('.qs-btn').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    selectedQuickStart = presetId;
  });
});

document.getElementById('btn-enter-lab').addEventListener('click', () => {
  if (selectedQuickStart !== 'free') {
    const exp = allExps.find((e) => e.id === selectedQuickStart);
    if (exp) {
      player.startGuidedExperiment(exp);
      player.teleportNearTarget(player.arTargetEntity);
    }
  }
  player.lock();
});
document.getElementById('btn-resume-lab').addEventListener('click', () => player.lock());
document.getElementById('btn-reset-lab').addEventListener('click', () => {
  for (const tid of pendingShatterTimers) clearTimeout(tid);
  pendingShatterTimers.clear();
  destruction.restoreAll();
  for (const v of vessels) {
    v.mixture.clear();
    v.updateVisuals();
  }
  waterBeaker.mixture.addReagent('H2O', 140);
  waterBeaker.updateVisuals();
  player.notify('All glassware replaced, rinsed and reset to clean laboratory state.');
  player.lock();
});
document.getElementById('btn-open-guide-start').addEventListener('click', () => player.toggleNotebook(true));
document.getElementById('btn-fullscreen').addEventListener('click', () => window.alchemiaDesktop?.toggleFullscreen());
document.getElementById('btn-notebook-hud').addEventListener('click', () => player.toggleNotebook(true));
document.getElementById('btn-close-notebook').addEventListener('click', () => player.toggleNotebook(false));
document.getElementById('btn-pin-book').addEventListener('click', () => player.pinBookAndPlay());
document.getElementById('btn-unpin-book').addEventListener('click', () => document.getElementById('pinned-book').classList.add('hidden'));
document.getElementById('btn-visor-hud').addEventListener('click', () => player.toggleSmartGlasses());
document.getElementById('btn-cinema-hud')?.addEventListener('click', () => {
  player.cutscenesEnabled = !player.cutscenesEnabled;
  const b = document.getElementById('btn-cinema-hud');
  b.textContent = player.cutscenesEnabled ? 'CINEMA' : 'NO-CAM';
  b.classList.toggle('active', player.cutscenesEnabled);
  player.notify(player.cutscenesEnabled ? 'Reaction Close-Up Cutscenes: ON' : 'Reaction Close-Up Cutscenes: OFF (Fast Lab Mode)');
});
document.getElementById('btn-audio-hud')?.addEventListener('click', () => {
  const muted = labAudio.toggleMute();
  document.getElementById('btn-audio-hud').textContent = muted ? 'MUTE [K]' : 'SFX [K]';
});
document.getElementById('btn-pour-minus')?.addEventListener('click', () => {
  player.pourStepIdx = Math.max(0, player.pourStepIdx - 1);
  player._updatePourHud();
});
document.getElementById('btn-pour-plus')?.addEventListener('click', () => {
  player.pourStepIdx = Math.min(5, player.pourStepIdx + 1);
  player._updatePourHud();
});
const modeBtn = document.getElementById('btn-mode-hud');
const toggleHazardMode = () => {
  realHazardMode = !realHazardMode;
  if (modeBtn) {
    modeBtn.textContent = realHazardMode ? 'HAZARD' : 'SANDBOX';
    modeBtn.classList.toggle('active', !realHazardMode);
  }
  player.notify(
    realHazardMode
      ? 'Real Hazard Mode ON: Uncontained overpressure detonations can fracture glassware!'
      : 'Sandbox Mode ON: Run every reaction freely without glass shattering.'
  );
};
modeBtn?.addEventListener('click', toggleHazardMode);

const qualityBtn = document.getElementById('btn-quality-hud');
const applyQuality = (mode) => {
  qualityMode = mode;
  localStorage.setItem('alchemia_quality', mode);
  if (qualityBtn) {
    qualityBtn.textContent = mode;
    qualityBtn.classList.toggle('active', mode === 'ULTRA');
  }
  const dpr = mode === 'PERF' ? 0.78 : mode === 'ULTRA' ? Math.min(window.devicePixelRatio || 1, 1.35) : 1.0;
  renderer.setPixelRatio(dpr);
  vfxSystem.gpu.setPixelRatio(dpr);
  renderer.shadowMap.enabled = mode !== 'PERF';
  renderer.shadowMap.needsUpdate = mode !== 'PERF';
  bloomEnabled = mode === 'ULTRA';
  player?.notify(`Graphics Quality: ${mode === 'PERF' ? 'PERF (Max FPS)' : mode === 'ULTRA' ? 'ULTRA (Bloom + High DPR)' : 'BALANCED (Fast & Crisp)'}`);
};
if (qualityBtn) {
  qualityBtn.textContent = qualityMode;
  qualityBtn.classList.toggle('active', qualityMode === 'ULTRA');
  qualityBtn.addEventListener('click', () => {
    const next = qualityMode === 'PERF' ? 'BAL' : qualityMode === 'BAL' ? 'ULTRA' : 'PERF';
    applyQuality(next);
  });
}

// Lab Kinetics Stopwatch (Click or [Z] to start/pause/reset)
const timerBtn = document.getElementById('btn-timer-hud');
let timerRunning = false;
let timerSec = 0;
const formatTimer = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const toggleStopwatch = () => {
  if (timerRunning) { timerRunning = false; }
  else if (timerSec > 0.2) { timerSec = 0; if (timerBtn) timerBtn.textContent = '00:00'; }
  else { timerRunning = true; }
  timerBtn?.classList.toggle('active', timerRunning);
};
timerBtn?.addEventListener('click', toggleStopwatch);
window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
  if (e.code === 'KeyZ') toggleStopwatch();
});

const slowBtn = document.getElementById('btn-slowmo-hud');
const toggleSlowMo = () => {
  slowMoFactor = slowMoFactor === 1.0 ? 0.25 : 1.0;
  if (slowBtn) {
    slowBtn.textContent = slowMoFactor < 1 ? '0.25×' : '1×';
    slowBtn.classList.toggle('active', slowMoFactor < 1);
  }
  player.notify(slowMoFactor < 1 ? 'Slow-Mo Replay: 0.25× speed active!' : 'Normal simulation speed (1×).');
};
slowBtn?.addEventListener('click', toggleSlowMo);

const takePhotoMode = () => {
  const hud = document.getElementById('hud');
  hud?.classList.add('hidden');
  renderer.shadowMap.needsUpdate = true;
  if (bloomEnabled) composer.render();
  else renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL('image/png');
  hud?.classList.remove('hidden');
  const a = document.createElement('a');
  a.href = url;
  a.download = `Alchemia_Photo_${Date.now()}.png`;
  a.click();
  player.notify('Saved clean Photo Mode screenshot!', 'ach');
};
document.getElementById('btn-photo-hud')?.addEventListener('click', takePhotoMode);

// Searchable Quick Inventory Dock (Ctrl+K)
const dockEl = document.getElementById('inventory-dock');
const dockSearch = document.getElementById('dock-search');
const dockResults = document.getElementById('dock-results');
const renderDock = (q = '') => {
  if (!dockResults) return;
  const term = q.trim().toLowerCase();
  const list = gpsTargets
    .filter((e) => !term || `${e.name} ${e.badge || ''} ${e.reagent?.formula || ''}`.toLowerCase().includes(term))
    .slice(0, 20);
  dockResults.innerHTML = '';
  for (const ent of list) {
    const b = document.createElement('button');
    b.className = 'gps-item';
    b.style.textAlign = 'left';
    b.innerHTML = `<div class="gps-item-name">${ent.name}</div><div class="gps-item-sub">${ent.badge || ent.type.toUpperCase()} — Click to teleport &amp; highlight</div>`;
    b.addEventListener('click', () => {
      dockEl?.classList.add('hidden');
      player.setGpsWaypoint(ent);
      player.teleportNearTarget(ent);
      player.lock();
    });
    dockResults.appendChild(b);
  }
};
const toggleDock = (open) => {
  if (!dockEl) return;
  const show = open ?? dockEl.classList.contains('hidden');
  dockEl.classList.toggle('hidden', !show);
  if (show) {
    document.exitPointerLock?.();
    renderDock(dockSearch?.value || '');
    setTimeout(() => dockSearch?.focus(), 40);
  }
};
document.getElementById('btn-find-hud')?.addEventListener('click', () => toggleDock(true));
document.getElementById('btn-close-dock')?.addEventListener('click', () => toggleDock(false));
dockSearch?.addEventListener('input', (e) => renderDock(e.target.value));

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.code === 'KeyK') {
    e.preventDefault();
    toggleDock();
    return;
  }
  if (e.code === 'Escape' && dockEl && !dockEl.classList.contains('hidden')) {
    toggleDock(false);
    return;
  }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.code === 'KeyO') toggleSlowMo();
  else if (e.code === 'KeyP') takePhotoMode();
  else if (e.code === 'KeyY') player?.cycleVisorMode?.();
  else if (e.shiftKey && e.code === 'KeyQ' && player?.aimedEntity?.type === 'vessel') {
    player.aimedEntity.mixture.clear();
    player.aimedEntity.updateVisuals();
    player.notify(`Reset ${player.aimedEntity.name}.`);
  }
});
document.getElementById('btn-map-hud').addEventListener('click', () => player.toggleMap(true));
document.getElementById('btn-close-map').addEventListener('click', () => player.toggleMap(false));
document.getElementById('btn-close-detail').addEventListener('click', () => player.toggleInspectDetail(false));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  bloomPass.setSize(Math.max(1, Math.floor(window.innerWidth * 0.5)), Math.max(1, Math.floor(window.innerHeight * 0.5)));
  vfxSystem.gpu.setPixelRatio(renderer.getPixelRatio());
});

// --- 8. Northwind Boot Loader ---
const bootFill = document.getElementById('boot-bar-fill');
const bootStatus = document.getElementById('boot-status');
const bootLoader = document.getElementById('boot-loader');
const controlsPanel = document.getElementById('controls-panel');

renderer.compile(scene, camera);
let bootIdx = 0;
const bootSteps = [
  [35, 'Compiling Sci-Fi Cleanroom PBR Textures, Borosilicate Glass & Volumetric VFX...'],
  [70, 'Stocking 74 Reagents, Salts, Metals & Analytical Instruments...'],
  [100, 'Calibrating Northwind AI Smart Glasses & Telemetry Wallboard...']
];
const bootTick = setInterval(() => {
  if (bootIdx < bootSteps.length) {
    const [pct, msg] = bootSteps[bootIdx++];
    bootFill.style.width = `${pct}%`;
    bootStatus.textContent = msg;
  } else {
    clearInterval(bootTick);
    bootLoader.classList.add('hidden');
    controlsPanel.classList.remove('hidden');
    if (!localStorage.getItem('alchemia_onboarded')) {
      openOnboarding(0);
    }
  }
}, 220);

// --- 8b. First-Launch Onboarding Wizard & Auto-Updater Hook ---
const obModal = document.getElementById('onboarding-modal');
let obStep = 0;
let obExpId = 'fe_kscn';

function renderOnboarding() {
  for (let i = 0; i < 3; i++) {
    document.getElementById(`ob-step-${i}`)?.classList.toggle('hidden', i !== obStep);
  }
  document.querySelectorAll('.ob-dot').forEach((d) => {
    d.classList.toggle('active', Number(d.dataset.step) === obStep);
  });
  document.getElementById('btn-ob-back')?.classList.toggle('hidden', obStep === 0);
  document.getElementById('btn-ob-free')?.classList.toggle('hidden', obStep !== 2);
  const nextBtn = document.getElementById('btn-ob-next');
  if (nextBtn) nextBtn.textContent = obStep === 2 ? 'START GUIDED EXPERIMENT →' : 'NEXT STEP →';
  if (obStep === 2) {
    const exp = allExps.find((e) => e.id === obExpId) || allExps[0];
    const sum = document.getElementById('ob-summary-box');
    if (sum && exp) {
      sum.innerHTML = `<b>Selected Protocol:</b> ${exp.title}<br/><span style="font-family:var(--mono);color:#38bdf8;">${exp.equation}</span><br/><br/>${exp.steps}`;
    }
  }
}

function openOnboarding(step = 0) {
  obStep = step;
  renderOnboarding();
  obModal?.classList.remove('hidden');
}

function closeOnboarding(markDone = true) {
  if (markDone) localStorage.setItem('alchemia_onboarded', '1');
  obModal?.classList.add('hidden');
}

document.querySelectorAll('.ob-track').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ob-track').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    obExpId = btn.dataset.exp || 'fe_kscn';
  });
});

document.getElementById('btn-ob-back')?.addEventListener('click', () => {
  obStep = Math.max(0, obStep - 1);
  renderOnboarding();
});
document.getElementById('btn-ob-skip')?.addEventListener('click', () => closeOnboarding(true));
document.getElementById('btn-ob-free')?.addEventListener('click', () => {
  closeOnboarding(true);
  player.lock();
});
document.getElementById('btn-ob-next')?.addEventListener('click', () => {
  if (obStep < 2) {
    obStep++;
    renderOnboarding();
  } else {
    closeOnboarding(true);
    const exp = allExps.find((e) => e.id === obExpId);
    if (exp) {
      player.startGuidedExperiment(exp);
      player.teleportNearTarget(player.arTargetEntity);
    }
    player.lock();
  }
});
document.getElementById('btn-replay-tour')?.addEventListener('click', () => openOnboarding(0));

const updateTextEl = document.getElementById('update-text');
const updateBtnEl = document.getElementById('btn-update-action');
let updateReadyToInstall = false;
window.alchemiaDesktop?.onUpdateStatus?.((info) => {
  if (!updateTextEl || !updateBtnEl) return;
  if (info.state === 'checking') {
    updateTextEl.textContent = `Desktop v${info.version} • Checking GitHub Releases for updates...`;
  } else if (info.state === 'available') {
    updateTextEl.textContent = `Downloading update v${info.nextVersion}...`;
  } else if (info.state === 'progress') {
    updateTextEl.textContent = `Downloading update: ${info.percent || 0}%`;
  } else if (info.state === 'downloaded') {
    updateReadyToInstall = true;
    updateTextEl.textContent = `Update v${info.nextVersion} ready to install!`;
    updateBtnEl.textContent = `Restart & Update`;
    updateBtnEl.classList.add('ready');
  } else if (info.state === 'latest') {
    updateTextEl.textContent = `Desktop v${info.version} • Up to date (Auto-Updater Ready)`;
  }
});
updateBtnEl?.addEventListener('click', () => {
  if (updateReadyToInstall) window.alchemiaDesktop?.installUpdate?.();
  else window.alchemiaDesktop?.checkForUpdates?.();
});

// --- 9. Main Render Loop ---
const clock = new THREE.Clock();
let elapsed = 0;
let boilCheckAccum = 0;
let timerUiAccum = 0;
let fpsWatchAccum = 0;
let fpsWatchFrames = 0;

function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, clock.getDelta());
  const simDt = rawDt * slowMoFactor;
  elapsed += simDt;

  if (timerRunning) {
    timerSec += rawDt;
    timerUiAccum += rawDt;
    if (timerUiAccum >= 0.25 && timerBtn) {
      timerUiAccum = 0;
      timerBtn.textContent = formatTimer(timerSec);
    }
  }

  player.update(rawDt, elapsed);
  envData.update(simDt, elapsed);
  vfxSystem.update(simDt, camera);
  destruction.update(simDt);
  for (let i = 0; i < updatables.length; i++) {
    const item = updatables[i];
    if (item.update) item.update(simDt, elapsed, onReaction, vfxSystem);
  }

  // Adaptive FPS watchdog: auto-drops DPR slightly if sustained < 26 FPS in ULTRA/BAL
  fpsWatchAccum += rawDt;
  fpsWatchFrames++;
  if (fpsWatchAccum >= 4.0) {
    const avgFps = fpsWatchFrames / fpsWatchAccum;
    fpsWatchAccum = 0;
    fpsWatchFrames = 0;
    if (avgFps < 26 && bloomEnabled) {
      bloomEnabled = false;
      renderer.setPixelRatio(0.9);
      vfxSystem.gpu.setPixelRatio(0.9);
    }
  }

  boilCheckAccum += rawDt;
  if (boilCheckAccum >= 0.5) {
    boilCheckAccum = 0;
    const anyBoiling = vessels.some((v) => v.mixture.totalVolumeMl > 2 && v.mixture.temperature >= 92);
    labAudio.setHumLoop('boil', anyBoiling, 1850, 'bandpass', 0.022);
  }

  if (bloomEnabled) composer.render();
  else renderer.render(scene, camera);
}

window.__alchemia = {
  scene,
  camera,
  renderer,
  player,
  vessels,
  entities,
  vfxSystem,
  destruction,
  envData,
  setRealHazardMode: (v) => { realHazardMode = Boolean(v); }
};

animate();
