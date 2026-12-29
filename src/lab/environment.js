import * as THREE from 'three';
import { labAudio } from './audio.js';
import {
  applySlopeMasking,
  createLabEnvironmentMap,
  createVolumetricLightShafts,
  createRaymarchedPlasmaOrb
} from './shaders.js';
import { InstancedBatch, buildProceduralOverheadInfrastructure } from './procedural.js';
import {
  createFloorTextures,
  createBenchtopTextures,
  createCabinetWoodTexture,
  createWallUpperTextures,
  createWallTileTextures,
  createCeilingTexture,
  createBrushedSteelTexture,
  createPeriodicTableTexture,
  createJeeChartTexture,
  createDynamicLcd
} from './textures.js';

export function buildLabEnvironment(scene, renderer) {
  // Custom procedural HDR Laboratory IBL (replaces generic studio RoomEnvironment)
  scene.environment = createLabEnvironmentMap(renderer);
  scene.environmentIntensity = 0.58;
  scene.background = new THREE.Color(0x0f151e);
  scene.fog = new THREE.FogExp2(0x111822, 0.011);

  const colliders = [];
  const placeSurfaces = [];
  const interactables = [];
  const benchRects = [];

  const addCollider = (minX, maxX, minZ, maxZ) => colliders.push({ minX, maxX, minZ, maxZ });
  const addSurface = (name, minX, maxX, minZ, maxZ, y) => placeSurfaces.push({ name, minX, maxX, minZ, maxZ, y });

  // Balanced non-glaring architectural lighting + tight crisp shadow frustum
  const hemi = new THREE.HemisphereLight(0xc8d4e3, 0x2a3444, 1.08);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xf6efe4, 1.24);
  keyLight.position.set(4.5, 8.2, 5.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 28;
  keyLight.shadow.camera.left = -12.5;
  keyLight.shadow.camera.right = 12.5;
  keyLight.shadow.camera.top = 11.5;
  keyLight.shadow.camera.bottom = -11.5;
  keyLight.shadow.bias = -0.0003;
  keyLight.shadow.normalBias = 0.025;
  scene.add(keyLight);

  // Soft wide architectural fill bounce lights (high elevation + linear decay = bright readability, ZERO white glare!)
  for (const [lx, ly, lz, li] of [
    [-6.5, 3.95, -3.5, 4.6],
    [6.5, 3.95, -3.5, 4.6],
    [0.0, 3.95, 4.8, 4.4],
    [10.2, 3.65, -0.5, 3.4],
    [-3.4, 3.45, -7.8, 4.4],
    [-10.4, 3.4, -0.5, 3.6],
    [-10.4, 3.15, 3.2, 4.2]
  ]) {
    const pt = new THREE.PointLight(0xf3eee6, li, 28, 1.0);
    pt.position.set(lx, ly, lz);
    scene.add(pt);
  }

  // Calibrated PBR Materials with World-Space Slope Masking
  const floorTex = createFloorTextures();
  const floorMat = applySlopeMasking(
    new THREE.MeshStandardMaterial({
      map: floorTex.map,
      roughnessMap: floorTex.roughnessMap,
      bumpMap: floorTex.bumpMap,
      bumpScale: 0.012,
      roughness: 0.86,
      metalness: 0.06
    }),
    { tintHex: 0x1b222c, strength: 0.14, roughBoost: 0.12, scale: 0.85, sharpness: 2.0 }
  );

  const benchTex = createBenchtopTextures();
  const benchtopMat = applySlopeMasking(
    new THREE.MeshStandardMaterial({
      map: benchTex.map,
      roughnessMap: benchTex.roughnessMap,
      bumpMap: benchTex.bumpMap,
      bumpScale: 0.006,
      roughness: 0.92,
      metalness: 0.06
    }),
    { tintHex: 0x202833, strength: 0.18, roughBoost: 0.12, scale: 2.4, sharpness: 2.2 }
  );

  const woodTex = createCabinetWoodTexture();
  const cabinetWoodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.006,
    roughness: 0.68,
    metalness: 0.08
  });

  const wallUpTex = createWallUpperTextures();
  const wallUpperMat = applySlopeMasking(
    new THREE.MeshStandardMaterial({
      map: wallUpTex.map,
      bumpMap: wallUpTex.bumpMap,
      bumpScale: 0.01,
      roughness: 0.86,
      metalness: 0.04
    }),
    { tintHex: 0x2b3340, strength: 0.12, roughBoost: 0.08, scale: 1.5, sharpness: 2.0 }
  );

  const wallTileTex = createWallTileTextures();
  const wallTileMat = new THREE.MeshStandardMaterial({
    map: wallTileTex.map,
    bumpMap: wallTileTex.bumpMap,
    bumpScale: 0.014,
    roughness: 0.48,
    metalness: 0.06
  });

  const ceilingMat = new THREE.MeshStandardMaterial({
    map: createCeilingTexture(),
    roughness: 0.92,
    metalness: 0.02
  });

  const cabinetFrameMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.64, metalness: 0.22 });

  const steelTex = createBrushedSteelTexture();
  const steelMat = new THREE.MeshStandardMaterial({
    map: steelTex,
    color: 0xaab5c2,
    roughness: 0.36,
    metalness: 0.82
  });

  const brassMat = new THREE.MeshStandardMaterial({ color: 0xb88f46, roughness: 0.32, metalness: 0.85 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x141922, roughness: 0.48, metalness: 0.68 });

  const glassWindowMat = new THREE.MeshPhysicalMaterial({
    color: 0x7eaac8,
    transparent: true,
    opacity: 0.14,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.0,
    reflectivity: 0.16,
    envMapIntensity: 0.38,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  // Floor & Ceiling (26m x 20m)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(26.2, 20.2), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(26.2, 20.2), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 4.2;
  scene.add(ceiling);

  // Overhead Industrial HVAC Ducts & Fire Suppression Pipes
  for (const dz of [-5.2, 3.8]) {
    const hvacDuct = new THREE.Mesh(new THREE.BoxGeometry(23.5, 0.28, 0.52), steelMat);
    hvacDuct.position.set(0, 4.02, dz);
    scene.add(hvacDuct);
  }
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x8f1f1f, roughness: 0.48, metalness: 0.52 });
  const firePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 24, 10), pipeMat);
  firePipe.rotation.z = Math.PI / 2;
  firePipe.position.set(0, 3.92, -0.8);
  scene.add(firePipe);

  // Procedural Cleanroom Space-Frame Trusses & Routed Gas/Vacuum Manifold Conduits
  buildProceduralOverheadInfrastructure(scene, steelMat, darkMetalMat);

  // Instanced Warm 4000K Recessed LED Troffers (24 panels -> 2 draw calls!)
  const trofferMat = new THREE.MeshStandardMaterial({
    color: 0xe6dac4,
    emissive: 0xead8b5,
    emissiveIntensity: 0.56,
    roughness: 0.72
  });
  const trofferBezelBatch = new InstancedBatch(new THREE.BoxGeometry(1.78, 0.05, 0.73), darkMetalMat);
  const trofferPanelBatch = new InstancedBatch(new THREE.BoxGeometry(1.68, 0.04, 0.64), trofferMat);
  for (const tx of [-9.0, -3.0, 3.0, 9.0]) {
    for (const tz of [-6.0, 0, 6.0]) {
      trofferBezelBatch.add([tx, 4.185, tz]);
      trofferPanelBatch.add([tx, 4.172, tz]);
    }
  }
  trofferBezelBatch.build(scene);
  trofferPanelBatch.build(scene);

  // Walls (Room: X in [-13, 13], Z in [-10, 10], Y in [0, 4.2])
  const buildWall = (w, h, x, y, z, ry = 0) => {
    const grp = new THREE.Group();
    grp.position.set(x, y, z);
    grp.rotation.y = ry;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.5, 0.18), wallUpperMat);
    upper.position.y = 1.5 + (h - 1.5) / 2;
    upper.receiveShadow = true;
    grp.add(upper);

    const lower = new THREE.Mesh(new THREE.BoxGeometry(w, 1.5, 0.2), wallTileMat);
    lower.position.y = 0.75;
    lower.receiveShadow = true;
    grp.add(lower);

    const chairRail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, 0.23), steelMat);
    chairRail.position.y = 1.5;
    grp.add(chairRail);

    const baseboard = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, 0.24), darkMetalMat);
    baseboard.position.y = 0.055;
    grp.add(baseboard);
    scene.add(grp);
  };

  buildWall(26.2, 4.2, 0, 0, -10.05, 0);
  buildWall(26.2, 4.2, 0, 0, 10.05, Math.PI);
  buildWall(20.2, 4.2, 13.05, 0, 0, -Math.PI / 2);

  // Left Wall with Grand Cleanroom Observation Window
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-13.05, 0, 0);
  leftGroup.rotation.y = Math.PI / 2;
  const lwLower = new THREE.Mesh(new THREE.BoxGeometry(20.2, 1.4, 0.2), wallTileMat);
  lwLower.position.y = 0.7;
  leftGroup.add(lwLower);
  const lwTop = new THREE.Mesh(new THREE.BoxGeometry(20.2, 1.1, 0.2), wallUpperMat);
  lwTop.position.y = 3.65;
  leftGroup.add(lwTop);
  const lwPillar1 = new THREE.Mesh(new THREE.BoxGeometry(5.1, 1.7, 0.2), wallUpperMat);
  lwPillar1.position.set(-7.55, 2.25, 0);
  leftGroup.add(lwPillar1);
  const lwPillar2 = new THREE.Mesh(new THREE.BoxGeometry(5.1, 1.7, 0.2), wallUpperMat);
  lwPillar2.position.set(7.55, 2.25, 0);
  leftGroup.add(lwPillar2);
  const windowGlass = new THREE.Mesh(new THREE.BoxGeometry(10.0, 1.7, 0.04), glassWindowMat);
  windowGlass.position.set(0, 2.25, 0);
  leftGroup.add(windowGlass);
  for (const mx of [-5.0, -1.66, 1.66, 5.0]) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.72, 0.14), darkMetalMat);
    mullion.position.set(mx, 2.25, 0);
    leftGroup.add(mullion);
  }
  scene.add(leftGroup);

  const corridorBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(20.2, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x06101e, emissive: 0x0a2542, emissiveIntensity: 0.55 })
  );
  corridorBackdrop.rotation.y = Math.PI / 2;
  corridorBackdrop.position.set(-15.8, 2.1, 0);
  scene.add(corridorBackdrop);

  // Cleanroom observation corridor depth: Instanced LN2 Cryo-Dewar columns, collars, valve manifolds & light fins
  const corridorGlowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const cryoFrostMat = new THREE.MeshStandardMaterial({ color: 0xbac4cf, roughness: 0.85, metalness: 0.08 });
  const cPlinthB = new InstancedBatch(new THREE.CylinderGeometry(0.34, 0.36, 0.14, 20), darkMetalMat);
  const cTankB = new InstancedBatch(new THREE.CylinderGeometry(0.28, 0.28, 2.35, 20), steelMat);
  const cDomeB = new InstancedBatch(new THREE.SphereGeometry(0.28, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), cryoFrostMat);
  const cCollarB = new InstancedBatch(new THREE.TorusGeometry(0.29, 0.022, 8, 20), darkMetalMat);
  const cHaloB = new InstancedBatch(new THREE.TorusGeometry(0.295, 0.008, 6, 20), corridorGlowMat);
  const cValveB = new InstancedBatch(new THREE.CylinderGeometry(0.055, 0.065, 0.28, 10), brassMat);
  const cFinB = new InstancedBatch(new THREE.BoxGeometry(0.04, 3.6, 0.08), corridorGlowMat);
  for (const cz of [-6.2, -2.1, 2.1, 6.2]) {
    cPlinthB.add([-14.6, 0.07, cz]);
    cTankB.add([-14.6, 1.32, cz]);
    cDomeB.add([-14.6, 2.49, cz]);
    cCollarB.add([-14.6, 2.18, cz], [Math.PI / 2, 0, 0]);
    cHaloB.add([-14.6, 1.95, cz], [Math.PI / 2, 0, 0]);
    cValveB.add([-14.6, 2.86, cz]);
    cFinB.add([-15.6, 2.1, cz]);
  }
  [cPlinthB, cTankB, cDomeB, cCollarB, cHaloB, cValveB, cFinB].forEach((b) => b.build(scene));

  // Reference Wall Posters on Back Wall (subtle backlit cleanroom panels so charts read without glare)
  const pTableTex = createPeriodicTableTexture();
  const periodicPoster = new THREE.Mesh(
    new THREE.PlaneGeometry(3.0, 1.7),
    new THREE.MeshStandardMaterial({
      map: pTableTex,
      emissive: 0xffffff,
      emissiveMap: pTableTex,
      emissiveIntensity: 0.34,
      roughness: 0.65
    })
  );
  periodicPoster.position.set(-5.8, 2.6, -9.92);
  scene.add(periodicPoster);
  const frame1 = new THREE.Mesh(new THREE.BoxGeometry(3.08, 1.78, 0.04), darkMetalMat);
  frame1.position.set(-5.8, 2.6, -9.94);
  scene.add(frame1);

  const jeeTex = createJeeChartTexture();
  const jeePoster = new THREE.Mesh(
    new THREE.PlaneGeometry(3.0, 1.7),
    new THREE.MeshStandardMaterial({
      map: jeeTex,
      emissive: 0xffffff,
      emissiveMap: jeeTex,
      emissiveIntensity: 0.34,
      roughness: 0.65
    })
  );
  jeePoster.position.set(-2.0, 2.6, -9.92);
  scene.add(jeePoster);
  const frame2 = new THREE.Mesh(new THREE.BoxGeometry(3.08, 1.78, 0.04), darkMetalMat);
  frame2.position.set(-2.0, 2.6, -9.94);
  scene.add(frame2);

  // Modular Sci-Fi Lab Bench Builder with GPU Instanced Cabinet Hardware & Stools
  const toeKickLedMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
  const stoolSeatMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.56, metalness: 0.16 });
  const handleBatch = new InstancedBatch(new THREE.BoxGeometry(0.18, 0.014, 0.032), steelMat);
  const lowerHandleBatch = new InstancedBatch(new THREE.BoxGeometry(0.014, 0.14, 0.032), steelMat);
  const doorBatch = new InstancedBatch(new THREE.BoxGeometry(1, 0.48, 0.025), cabinetWoodMat);
  const drawerBatch = new InstancedBatch(new THREE.BoxGeometry(1, 0.17, 0.025), cabinetWoodMat);
  const stoolSeatBatch = new InstancedBatch(new THREE.CylinderGeometry(0.18, 0.17, 0.055, 16), stoolSeatMat);
  const stoolColBatch = new InstancedBatch(new THREE.CylinderGeometry(0.024, 0.028, 0.46, 10), steelMat);
  const stoolRingBatch = new InstancedBatch(new THREE.TorusGeometry(0.14, 0.008, 6, 16), steelMat);
  const stoolLegBatch = new InstancedBatch(new THREE.BoxGeometry(0.22, 0.022, 0.022), steelMat);

  const buildBench = (name, x, z, w, d) => {
    const grp = new THREE.Group();
    grp.position.set(x, 0, z);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, 0.09, d - 0.16), darkMetalMat);
    plinth.position.y = 0.045;
    grp.add(plinth);
    const toeStrip = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, 0.014, d - 0.12), toeKickLedMat);
    toeStrip.position.y = 0.082;
    grp.add(toeStrip);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, 0.79, d - 0.08), cabinetFrameMat);
    body.position.y = 0.485;
    body.castShadow = true;
    body.receiveShadow = true;
    grp.add(body);

    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), benchtopMat);
    top.position.y = 0.905;
    top.castShadow = true;
    top.receiveShadow = true;
    grp.add(top);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.014, 0.016, d + 0.014), steelMat);
    trim.position.y = 0.876;
    grp.add(trim);

    const bays = Math.max(2, Math.floor(w / 0.95));
    const bayW = (w - 0.18) / bays;
    for (let i = 0; i < bays; i++) {
      const bx = x - w / 2 + 0.09 + bayW * (i + 0.5);
      for (const side of [-1, 1]) {
        const zFace = z + side * ((d - 0.065) / 2);
        doorBatch.add([bx, 0.36, zFace], null, [bayW - 0.06, 1, 1]);
        drawerBatch.add([bx, 0.735, zFace], null, [bayW - 0.06, 1, 1]);
        handleBatch.add([bx, 0.735, zFace + side * 0.016]);
        lowerHandleBatch.add([bx + bayW * 0.28, 0.48, zFace + side * 0.016]);
      }
    }

    if (w >= 6.0 && d >= 1.4) {
      for (const [sx, sz] of [[x - w * 0.28, z + d * 0.5 + 0.34], [x + w * 0.26, z - d * 0.5 - 0.34]]) {
        stoolSeatBatch.add([sx, 0.58, sz]);
        stoolColBatch.add([sx, 0.34, sz]);
        stoolRingBatch.add([sx, 0.22, sz], [Math.PI / 2, 0, 0]);
        for (let l = 0; l < 5; l++) {
          const la = (l / 5) * Math.PI * 2;
          stoolLegBatch.add([sx + Math.cos(la) * 0.1, 0.04, sz - Math.sin(la) * 0.1], [0, la, 0]);
        }
      }
    }

    scene.add(grp);
    benchRects.push({ name, x, z, w, d, kind: 'bench' });
    addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    addSurface(name, x - w / 2 + 0.08, x + w / 2 - 0.08, z - d / 2 + 0.08, z + d / 2 - 0.08, 0.933);
    return grp;
  };

  // Helper for Riser Shelf + Guard Rails + Benchtop Utility Gas/Vac/N2 Turrets
  const addIslandRiser = (name, x, z, len) => {
    for (const px of [-len * 0.45, -len * 0.15, len * 0.15, len * 0.45]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.52, 0.08), darkMetalMat);
      post.position.set(x + px, 1.18, z);
      scene.add(post);
    }
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(len, 0.032, 0.38), benchtopMat);
    shelf.position.set(x, 1.44, z);
    shelf.castShadow = true;
    shelf.receiveShadow = true;
    scene.add(shelf);

    // Brushed steel reagent guard rails on front and back of riser
    for (const rz of [-0.18, 0.18]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, len, 8), steelMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.set(x, 1.505, z + rz);
      scene.add(rail);
    }

    // Cool Cyan Under-Shelf LED Task Strip
    const ledStrip = new THREE.Mesh(
      new THREE.BoxGeometry(len - 0.2, 0.01, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    ledStrip.position.set(x, 1.422, z);
    scene.add(ledStrip);

    // Twin Brass/Chrome Dual-Port Gas & Vacuum Service Turrets at bench ends
    for (const tx of [x - len / 2 - 0.18, x + len / 2 + 0.18]) {
      const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.14, 12), steelMat);
      turret.position.set(tx, 1.0, z);
      scene.add(turret);
      const knob = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, 0.014), brassMat);
      knob.position.set(tx, 1.08, z);
      scene.add(knob);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.01, 0.05, 8), brassMat);
      nozzle.rotation.z = tx < x ? Math.PI / 3 : -Math.PI / 3;
      nozzle.position.set(tx + (tx < x ? 0.025 : -0.025), 1.04, z);
      scene.add(nozzle);
    }

    addSurface(name, x - len / 2 + 0.06, x + len / 2 - 0.06, z - 0.16, z + 0.16, 1.455);
  };

  // 1. Central Synthesis & Titration Island
  buildBench('Synthesis & Titration Island', 0, 0.1, 7.6, 1.65);
  addIslandRiser('Central Reagent Riser', 0, 0.1, 6.6);

  // 2. Organic & JEE Salt Analysis Island
  buildBench('Organic & Salt Analysis Island', 0, 4.4, 7.6, 1.55);
  addIslandRiser('Salts & Organic Riser', 0, 4.4, 6.6);

  // 3. Back Analytical Instrumentation Bench
  buildBench('Analytical Instrumentation Bench', -3.4, -9.35, 10.6, 1.15);

  // 4. Left Prep & Glassware Wall Bench
  buildBench('Prep & Glassware Bench', -12.35, -0.5, 1.15, 10.5);

  // 5. Right Wet Sink & Wash Bench
  buildBench('Wet Sink Station', 12.35, -0.5, 1.15, 7.2);

  // Flush all GPU-instanced cabinet hardware & pneumatic stools (~140+ draw calls -> 8 draw calls!)
  [doorBatch, drawerBatch, handleBatch, lowerHandleBatch, stoolSeatBatch, stoolColBatch, stoolRingBatch, stoolLegBatch].forEach((b) => b.build(scene));

  // True 3D Countertop Drop-In Stainless Apron Sink (sits cleanly ON 0.933 so zero clipping with benchtop!)
  const sinkGroup = new THREE.Group();
  sinkGroup.position.set(12.3, 0.933, -0.5);
  const sinkRimMat = steelMat;
  const sinkWallMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.24, metalness: 0.88 });
  // Tall 12.5 cm stainless outer apron walls + broad rear faucet ledge
  const wallF = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.125, 0.98), sinkRimMat); wallF.position.set(-0.315, 0.0625, 0); sinkGroup.add(wallF);
  const wallB = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.125, 0.98), sinkRimMat); wallB.position.set(0.32, 0.0625, 0); sinkGroup.add(wallB);
  const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.125, 0.06), sinkRimMat); wallL.position.set(0, 0.0625, -0.46); sinkGroup.add(wallL);
  const wallR = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.125, 0.06), sinkRimMat); wallR.position.set(0, 0.0625, 0.46); sinkGroup.add(wallR);
  // Inner stainless basin floor cleanly above benchtop (y = +0.015 = world 0.948)
  const basinFloor = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.014, 0.86),
    new THREE.MeshPhysicalMaterial({ color: 0x334155, roughness: 0.12, metalness: 0.85, clearcoat: 0.75 })
  );
  basinFloor.position.set(-0.02, 0.015, 0);
  sinkGroup.add(basinFloor);
  const basinInnerBevel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.004, 0.84), sinkWallMat);
  basinInnerBevel.position.set(-0.02, 0.023, 0);
  sinkGroup.add(basinInnerBevel);
  const drainStrainer = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.008, 18), steelMat);
  drainStrainer.position.set(0.08, 0.027, 0);
  sinkGroup.add(drainStrainer);
  const drainHole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.01, 14), darkMetalMat);
  drainHole.position.set(0.08, 0.029, 0);
  sinkGroup.add(drainHole);
  scene.add(sinkGroup);

  // Wall-Mounted Framed Epoxied Glassware Drying Pegboard above Wet Sink
  const pegFrame = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.76, 0.96), darkMetalMat);
  pegFrame.position.set(12.94, 1.72, -0.5);
  scene.add(pegFrame);
  const pegBoard = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.7, 0.9), steelMat);
  pegBoard.position.set(12.922, 1.72, -0.5);
  scene.add(pegBoard);
  const pegTrough = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.92), steelMat);
  pegTrough.position.set(12.89, 1.35, -0.5);
  scene.add(pegTrough);
  const pegBatch = new InstancedBatch(new THREE.CylinderGeometry(0.006, 0.009, 0.13, 8), darkMetalMat);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const py = 1.5 + r * 0.2;
      const pz = -0.82 + c * 0.21;
      pegBatch.add([12.86, py, pz], [0, 0, Math.PI / 3.2]);
      if ((r === 1 && (c === 1 || c === 2)) || (r === 2 && c === 0)) {
        const dryFlask = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.11, 16), glassWindowMat);
        dryFlask.rotation.z = -Math.PI * 0.72;
        dryFlask.position.set(12.82, py + 0.02, pz);
        scene.add(dryFlask);
      }
    }
  }
  pegBatch.build(scene);

  const faucetGroup = new THREE.Group();
  faucetGroup.position.set(12.64, 1.058, -0.5);
  const escutcheon = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.016, 0.28), steelMat);
  escutcheon.position.set(0, 0.008, 0);
  faucetGroup.add(escutcheon);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.28, 14), steelMat);
  stem.position.y = 0.14;
  faucetGroup.add(stem);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.015, 10, 20, Math.PI), steelMat);
  arc.position.set(-0.115, 0.28, 0);
  faucetGroup.add(arc);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.05, 12), steelMat);
  spout.position.set(-0.23, 0.255, 0);
  faucetGroup.add(spout);
  const aerator = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.015, 0.022, 12), brassMat);
  aerator.position.set(-0.23, 0.224, 0);
  faucetGroup.add(aerator);

  // Hot & Cold wrist-blade control valves
  for (const [hz, clr] of [[-0.095, 0x2563eb], [0.095, 0xdc2626]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.055, 10), steelMat);
    post.position.set(0, 0.036, hz);
    faucetGroup.add(post);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.01, 0.014), steelMat);
    blade.position.set(-0.028, 0.064, hz);
    faucetGroup.add(blade);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 8), new THREE.MeshBasicMaterial({ color: clr }));
    cap.position.set(0, 0.066, hz);
    faucetGroup.add(cap);
  }

  // Multi-layer realistic animated water jet with scrolling ripple streaks reaching cleanly to sink floor
  const waterCanvas = document.createElement('canvas');
  waterCanvas.width = 64;
  waterCanvas.height = 128;
  const wctx = waterCanvas.getContext('2d');
  wctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
  wctx.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 18; i++) {
    wctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.55)' : 'rgba(125, 211, 252, 0.42)';
    wctx.fillRect((i * 11) % 60, (i * 19) % 100, 3, 28);
  }
  const waterFlowTex = new THREE.CanvasTexture(waterCanvas);
  waterFlowTex.wrapS = waterFlowTex.wrapT = THREE.RepeatWrapping;
  waterFlowTex.repeat.set(2, 2);

  const waterOuterMat = new THREE.MeshPhysicalMaterial({
    color: 0xdcf4ff,
    map: waterFlowTex,
    transparent: true,
    opacity: 0.72,
    roughness: 0.04,
    metalness: 0.05,
    clearcoat: 1.0,
    depthWrite: false
  });
  const waterOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.019, 0.325, 14, 6, true), waterOuterMat);
  waterOuter.position.set(-0.23, 0.058, 0);
  waterOuter.visible = false;
  faucetGroup.add(waterOuter);

  const waterCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.005, 0.009, 0.325, 10),
    new THREE.MeshBasicMaterial({ color: 0xe0f7ff, map: waterFlowTex, transparent: true, opacity: 0.85, depthWrite: false })
  );
  waterCore.position.set(-0.23, 0.058, 0);
  waterCore.visible = false;
  faucetGroup.add(waterCore);

  const waterDrops = [];
  const wDropGeo = new THREE.SphereGeometry(0.0055, 6, 6);
  const wDropMat = new THREE.MeshBasicMaterial({ color: 0xe0f7ff, transparent: true, opacity: 0.88 });
  for (let i = 0; i < 6; i++) {
    const wd = new THREE.Mesh(wDropGeo, wDropMat);
    wd.visible = false;
    faucetGroup.add(wd);
    waterDrops.push({ mesh: wd, phase: i / 6, ox: (Math.random() - 0.5) * 0.012, oz: (Math.random() - 0.5) * 0.012 });
  }

  const sinkRipple = new THREE.Mesh(
    new THREE.RingGeometry(0.025, 0.052, 22),
    new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })
  );
  sinkRipple.rotation.x = -Math.PI / 2;
  sinkRipple.position.set(-0.23, -0.098, 0);
  sinkRipple.visible = false;
  faucetGroup.add(sinkRipple);

  scene.add(faucetGroup);

  const faucetState = {
    type: 'faucet',
    name: 'Deionized Water Wash Faucet',
    badge: 'WATER SUPPLY',
    isOpen: false,
    _splashTimer: 0,
    _splashPos: new THREE.Vector3(12.41, 0.962, -0.5),
    mesh: faucetGroup,
    getDetails: () => `Status: ${faucetState.isOpen ? 'RUNNING (2.4 L/min DI Water)' : 'CLOSED'}\nAim while holding a vessel: [F] Fill with DI Water (+mL) • [Q] Rinse Empty.`,
    getActions: (player) =>
      player?.heldItem?.type === 'vessel'
        ? [`[F] Fill +${player.pourVolume} mL H₂O`, '[E] Toggle Water', '[Q] Rinse Empty']
        : ['[E] Toggle Water', '[Q] Rinse Held Vessel'],
    interact: (player) => {
      faucetState.isOpen = !faucetState.isOpen;
      waterOuter.visible = faucetState.isOpen;
      waterCore.visible = faucetState.isOpen;
      sinkRipple.visible = faucetState.isOpen;
      for (const wd of waterDrops) wd.mesh.visible = faucetState.isOpen;
      labAudio.setWaterRunning(faucetState.isOpen, 1.0);
      player.notify(`Sink water ${faucetState.isOpen ? 'turned ON — aim a vessel & press [F] to fill H₂O!' : 'turned OFF'}.`);
    },
    update: (dt, time, _onRxn, vfxSystem) => {
      if (!faucetState.isOpen) return;
      waterFlowTex.offset.y += dt * 4.2;
      const pulse = 0.9 + Math.sin(time * 38) * 0.12 + Math.cos(time * 57) * 0.08;
      waterOuter.scale.set(pulse, 1, 2 - pulse);
      waterOuter.rotation.y += dt * 14;
      waterCore.scale.set(0.85 + Math.cos(time * 44) * 0.18, 1, 0.85 + Math.sin(time * 44) * 0.18);
      sinkRipple.scale.setScalar(1 + ((time * 2.4) % 1) * 2.1);
      sinkRipple.material.opacity = 0.58 * (1 - ((time * 2.4) % 1));
      for (const wd of waterDrops) {
        wd.phase = (wd.phase + dt * 3.8) % 1;
        wd.mesh.position.set(-0.23 + wd.ox, 0.215 - wd.phase * 0.31, wd.oz);
        wd.mesh.scale.set(0.8, 1.5 + wd.phase * 0.8, 0.8);
      }
      faucetState._splashTimer += dt;
      if (vfxSystem && faucetState._splashTimer >= 0.07) {
        faucetState._splashTimer = 0;
        vfxSystem.trigger('splash', faucetState._splashPos, 0xbae6fd, 4);
        if (Math.random() < 0.4) vfxSystem.trigger('ripple', faucetState._splashPos, 0xe0f2fe, 1);
      }
    }
  };
  faucetGroup.traverse((c) => { c.userData.entity = faucetState; });
  interactables.push(faucetState);

  // 6. Triple Walk-In Chemical Fume Hoods (Hood A @ X=3.6, Hood B @ X=6.9, Energetic Hood C @ X=10.2)
  const hoodStates = [];
  const buildFumeHood = (label, hx, hz) => {
    const hoodGroup = new THREE.Group();
    hoodGroup.position.set(hx, 0, hz);

    const hoodBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 1.2), cabinetFrameMat);
    hoodBase.position.y = 0.45;
    hoodBase.castShadow = true;
    hoodGroup.add(hoodBase);

    const hoodDeck = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.055, 1.15), benchtopMat);
    hoodDeck.position.y = 0.925;
    hoodDeck.receiveShadow = true;
    hoodGroup.add(hoodDeck);

    const hoodWallMat = new THREE.MeshStandardMaterial({ color: 0x3b4452, roughness: 0.55, metalness: 0.2 });
    const hLeft = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.0, 1.15), hoodWallMat);
    hLeft.position.set(-1.25, 1.95, 0);
    hoodGroup.add(hLeft);
    const hRight = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.0, 1.15), hoodWallMat);
    hRight.position.set(1.25, 2.0 / 2 + 0.95, 0);
    hoodGroup.add(hRight);
    const hBack = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.0, 0.1), hoodWallMat);
    hBack.position.set(0, 1.95, -0.52);
    hoodGroup.add(hBack);
    // Airfoil stainless front intake sill + slotted rear exhaust baffle + digital airflow bar
    const airfoilSill = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 10), steelMat);
    airfoilSill.rotation.z = Math.PI / 2;
    airfoilSill.position.set(0, 0.96, 0.56);
    hoodGroup.add(airfoilSill);
    for (const by of [1.22, 1.95, 2.6]) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.045, 0.04), darkMetalMat);
      slot.position.set(0, by, -0.46);
      hoodGroup.add(slot);
    }
    const flowLed = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    flowLed.position.set(0, 2.98, 0.59);
    hoodGroup.add(flowLed);

    // High-visibility Yellow Hazard Diamond Placard on Fume Hood side
    const hazPlacard = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.11, 0.012),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    hazPlacard.rotation.z = Math.PI / 4;
    hazPlacard.position.set(-1.12, 2.68, 0.59);
    hoodGroup.add(hazPlacard);
    const hTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.6, 1.2), cabinetFrameMat);
    hTop.position.set(0, 3.22, 0);
    hoodGroup.add(hTop);
    const hDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.72, 14), steelMat);
    hDuct.position.set(0, 3.8, -0.15);
    hoodGroup.add(hDuct);

    const sashMesh = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.9, 0.03), glassWindowMat);
    sashMesh.position.set(0, 2.08, 0.55);
    hoodGroup.add(sashMesh);
    const sashHandle = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.04, 0.05), darkMetalMat);
    sashHandle.position.set(0, -0.45, 0);
    sashMesh.add(sashHandle);

    const hoodLight = new THREE.PointLight(0xfff1d6, 2.2, 3.8);
    hoodLight.position.set(0, 2.68, 0);
    hoodGroup.add(hoodLight);

    const switchBox = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.25, 0.07), darkMetalMat);
    switchBox.position.set(1.3, 1.5, 0.54);
    hoodGroup.add(switchBox);
    const switchLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.4 })
    );
    switchLed.position.set(0, 0.05, 0.04);
    switchBox.add(switchLed);

    scene.add(hoodGroup);
    benchRects.push({ name: label, x: hx, z: hz, w: 2.6, d: 1.2, kind: 'hood' });
    addCollider(hx - 1.32, hx + 1.32, hz - 0.62, hz + 0.62);
    addSurface(label, hx - 1.12, hx + 1.12, hz - 0.44, hz + 0.44, 0.955);

    const state = {
      type: 'fumehood',
      equipKind: 'fumehood',
      name: label,
      badge: 'VENTILATION',
      fanOn: false,
      sashOpen: true,
      mesh: switchBox,
      getDetails: () => `Exhaust Fan: ${state.fanOn ? 'ACTIVE (120 FPM)' : 'STANDBY'}\nSash Position: ${state.sashOpen ? 'RAISED' : 'LOWERED'}`,
      getActions: () => ['[E] Toggle Exhaust Fan & Sash'],
      interact: (player) => {
        state.fanOn = !state.fanOn;
        state.sashOpen = !state.fanOn;
        switchLed.material.color.setHex(state.fanOn ? 0x10b981 : 0xef4444);
        switchLed.material.emissive.setHex(state.fanOn ? 0x10b981 : 0xef4444);
        const hoodChip = document.getElementById('hud-hood-status');
        if (hoodChip) {
          const anyOn = hoodStates.some((h) => h.fanOn);
          hoodChip.textContent = anyOn ? 'Hood: ACTIVE' : 'Hood: OFF';
          hoodChip.style.color = anyOn ? '#34d399' : '#cbd5e1';
        }
        labAudio.setHumLoop('hood', hoodStates.some((h) => h.fanOn), 165, 'lowpass', 0.035);
        player.notify(`${label} exhaust ${state.fanOn ? 'engaged & sash lowered' : 'turned off & sash raised'}.`);
      },
      update: (dt) => {
        const targetY = state.sashOpen ? 2.08 : 1.56;
        sashMesh.position.y += (targetY - sashMesh.position.y) * Math.min(1, dt * 6);
      }
    };
    switchBox.traverse((c) => { c.userData.entity = state; });
    interactables.push(state);
    hoodStates.push(state);
    return state;
  };

  const fumeHoodState = buildFumeHood('Chemical Fume Hood A', 3.6, -9.35);
  buildFumeHood('Energetic Reactions Hood B', 6.9, -9.35);
  buildFumeHood('Containment Fume Hood C', 10.2, -9.35);

  // Floor Hazard Caution Strip marking Fume Hood containment perimeter
  const hoodCautionStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 0.065),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  hoodCautionStrip.rotation.x = -Math.PI / 2;
  hoodCautionStrip.position.set(6.9, 0.004, -8.52);
  scene.add(hoodCautionStrip);

  // 7. Emergency Safety Shower & Eyewash Station (Front-Right Corner)
  const showerGrp = new THREE.Group();
  showerGrp.position.set(12.0, 0, 6.8);
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.35, metalness: 0.4 });
  const showerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 2.65, 12), greenMat);
  showerPole.position.y = 1.325;
  showerGrp.add(showerPole);
  const showerArm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 10), greenMat);
  showerArm.rotation.z = Math.PI / 2;
  showerArm.position.set(-0.27, 2.55, 0);
  showerGrp.add(showerArm);
  const showerHead = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.12, 14), steelMat);
  showerHead.position.set(-0.52, 2.47, 0);
  showerGrp.add(showerHead);
  const eyewashBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.12, 14), steelMat);
  eyewashBowl.position.set(-0.22, 1.02, 0);
  showerGrp.add(eyewashBowl);
  const pullRing = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 8, 16), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 }));
  pullRing.position.set(-0.48, 2.05, 0);
  showerGrp.add(pullRing);
  const safetyPad = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.52, 28),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  safetyPad.rotation.x = -Math.PI / 2;
  safetyPad.position.set(-0.42, 0.005, 0);
  showerGrp.add(safetyPad);
  scene.add(showerGrp);
  addCollider(11.65, 12.35, 6.5, 7.1);

  const showerState = {
    type: 'equipment',
    equipKind: 'shower',
    name: 'Emergency Deluge Shower & Eyewash',
    badge: 'SAFETY DELUGE',
    active: false,
    _timer: 0,
    _sprayPos: new THREE.Vector3(11.48, 2.38, 6.8),
    mesh: showerGrp,
    getDetails: () => `Status: ${showerState.active ? 'DELUGE ACTIVE' : 'STANDBY — Pull Ring to Test'}`,
    getActions: () => ['[E] Pull Emergency Shower Ring'],
    interact: (player) => {
      showerState.active = !showerState.active;
      labAudio.setWaterRunning(showerState.active, 1.2);
      player.notify(`Emergency Safety Shower ${showerState.active ? 'ACTIVATED!' : 'shut off.'}`, showerState.active ? 'warn' : 'info');
    },
    update: (dt, _t, _r, vfxSystem) => {
      if (!showerState.active || !vfxSystem) return;
      showerState._timer += dt;
      if (showerState._timer >= 0.06) {
        showerState._timer = 0;
        vfxSystem.trigger('splash', showerState._sprayPos, 0xbae6fd, 6);
      }
    }
  };
  showerGrp.traverse((c) => { c.userData.entity = showerState; });
  interactables.push(showerState);

  // Hazardous Waste Recovery Carboy beside Analytical Bench (X = 2.0, Z = -9.35)
  const carboy = new THREE.Group();
  carboy.position.set(2.05, 0, -9.35);
  const carboyBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.44, 16),
    new THREE.MeshStandardMaterial({ color: 0xc2cbd4, transparent: true, opacity: 0.78, roughness: 0.62 })
  );
  carboyBody.position.y = 0.22;
  carboy.add(carboyBody);
  const carboyStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.11, 16), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  carboyStripe.position.y = 0.24;
  carboy.add(carboyStripe);
  const funnel = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.1, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0xdc2626, side: THREE.DoubleSide }));
  funnel.rotation.x = Math.PI;
  funnel.position.y = 0.5;
  carboy.add(funnel);
  scene.add(carboy);

  // 8. Pressurized Gas Cylinder Rack (N2, O2, H2) with Brass Regulators
  const cylSpecs = [
    { x: -10.4, color: 0x1e293b, label: 'N2' },
    { x: -10.85, color: 0x166534, label: 'O2' },
    { x: -11.3, color: 0x991b1b, label: 'H2' }
  ];
  for (const cs of cylSpecs) {
    const cg = new THREE.Group();
    cg.position.set(cs.x, 0, -9.45);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1.35, 16),
      new THREE.MeshStandardMaterial({ color: cs.color, roughness: 0.35, metalness: 0.45 })
    );
    body.position.y = 0.675;
    body.castShadow = true;
    cg.add(body);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: cs.color, roughness: 0.35, metalness: 0.45 })
    );
    dome.position.y = 1.35;
    cg.add(dome);
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 0.14, 10), brassMat);
    valve.position.y = 1.52;
    cg.add(valve);
    const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.025, 12), steelMat);
    gauge.rotation.x = Math.PI / 2;
    gauge.position.set(0.05, 1.55, 0.03);
    cg.add(gauge);
    scene.add(cg);
  }
  addCollider(-11.55, -10.15, -9.75, -9.15);

  // 9. Wall-Mounted Live Reaction Telemetry Monitor (Back Wall X=1.0, Y=2.65, Z=-9.91)
  const wallBoardLcd = createDynamicLcd(768, 300);
  const updateWallBoard = (eq = 'READY • PERFORM A REACTION TO VIEW TELEMETRY', detail = '74 Reagents • 69+ Encyclopedia Reactions • JEE / +1 / +2 Suite') => {
    wallBoardLcd.update((ctx, w, h) => {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 4;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 21px Consolas, monospace';
      ctx.fillText('NORTHWIND ALCHEMIA // LIVE REACTION TELEMETRY', 24, 42);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px Segoe UI, sans-serif';
      ctx.fillText(eq.slice(0, 44), 24, 130);
      if (eq.length > 44) ctx.fillText(eq.slice(44, 88), 24, 168);
      ctx.fillStyle = '#a1a1aa';
      ctx.font = '19px Consolas, monospace';
      ctx.fillText(detail.slice(0, 62), 24, 248);
    });
  };
  updateWallBoard();

  const wallScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.86),
    new THREE.MeshBasicMaterial({ map: wallBoardLcd.texture })
  );
  wallScreen.position.set(1.0, 2.65, -9.91);
  scene.add(wallScreen);
  const wallScreenFrame = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.94, 0.05), darkMetalMat);
  wallScreenFrame.position.set(1.0, 2.65, -9.94);
  scene.add(wallScreenFrame);

  // 10. Precision Ergonomic Micropipette Linear Stand & 96-Well Tip Box (matching real biotech labware!)
  const pipStand = new THREE.Group();
  pipStand.position.set(-3.45, 0.933, 0.58);
  const pBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.12), darkMetalMat);
  pBase.position.y = 0.008;
  pipStand.add(pBase);
  for (const px of [-0.1, 0.1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.23, 10), steelMat);
    leg.position.set(px, 0.125, -0.02);
    pipStand.add(leg);
  }
  const pRackBar = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.014, 0.026), steelMat);
  pRackBar.position.set(0, 0.24, -0.02);
  pipStand.add(pRackBar);
  const pClrs = [0x0284c7, 0x38bdf8, 0xdc2626, 0xf4f4f5];
  for (let i = 0; i < 4; i++) {
    const px = -0.075 + i * 0.05;
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.006, 0.14, 10),
      new THREE.MeshStandardMaterial({ color: pClrs[i], roughness: 0.3 })
    );
    body.position.set(px, 0.19, 0);
    pipStand.add(body);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0045, 0.055, 8), glassWindowMat);
    tip.rotation.x = Math.PI;
    tip.position.set(px, 0.095, 0);
    pipStand.add(tip);
    const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.028, 8), darkMetalMat);
    plunger.position.set(px, 0.27, 0);
    pipStand.add(plunger);
  }
  // Companion Cobalt 96-Well Pipette Tip Box
  const tipBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.048, 0.075),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25 })
  );
  tipBox.position.set(0, 0.024, 0.12);
  pipStand.add(tipBox);
  scene.add(pipStand);

  // 11. Instanced Structural Wall Pilasters / Sci-Fi Cyan Light Spine Columns
  const pilasterGlowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const pilasterBatch = new InstancedBatch(new THREE.BoxGeometry(0.3, 4.2, 0.14), darkMetalMat);
  const pilasterGlowBatch = new InstancedBatch(new THREE.BoxGeometry(0.025, 3.8, 0.015), pilasterGlowMat);
  for (const px of [-9.0, -3.0, 3.0, 9.0]) {
    pilasterBatch.add([px, 2.1, -10.04]);
    pilasterGlowBatch.add([px, 2.1, -9.965]);
    pilasterBatch.add([px, 2.1, 10.04]);
    pilasterGlowBatch.add([px, 2.1, 9.965]);
  }
  pilasterBatch.build(scene);
  pilasterGlowBatch.build(scene);

  // 12. Double Laboratory Entry Doors (Front Wall Z = +9.95)
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.45, 0.14), darkMetalMat);
  doorFrame.position.set(0, 1.225, 9.96);
  scene.add(doorFrame);
  const doorLeafMat = new THREE.MeshStandardMaterial({ color: 0x263140, roughness: 0.42, metalness: 0.3 });
  for (const sx of [-0.54, 0.54]) {
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.04, 2.34, 0.08), doorLeafMat);
    leaf.position.set(sx, 1.18, 9.91);
    scene.add(leaf);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.65, 0.095), glassWindowMat);
    win.position.set(sx, 1.56, 9.91);
    scene.add(win);
    const pushBar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.045, 0.06), steelMat);
    pushBar.position.set(sx, 1.02, 9.86);
    scene.add(pushBar);
  }

  // 13. Overhead Articulated Fume Extraction Snorkel Hoods above Islands
  for (const [sx, sz] of [[-2.5, 0.1], [2.4, 0.1], [-2.5, 4.4], [2.4, 4.4]]) {
    const dropPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 10), darkMetalMat);
    dropPipe.position.set(sx, 3.42, sz);
    scene.add(dropPipe);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.22, 14, 1, true), steelMat);
    cone.position.set(sx, 2.6, sz);
    scene.add(cone);
  }

  // 14. Wall-Mounted Fire Extinguisher & First Aid Cabinet (Right Wall near Safety Shower)
  const extGroup = new THREE.Group();
  extGroup.position.set(12.82, 0.85, 5.4);
  const extCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.48, 14),
    new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.3, metalness: 0.45 })
  );
  extGroup.add(extCyl);
  const extTop = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.08, 10), darkMetalMat);
  extTop.position.y = 0.27;
  extGroup.add(extTop);
  scene.add(extGroup);

  const aidBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.44, 0.36),
    new THREE.MeshStandardMaterial({ color: 0xc2cbd4, roughness: 0.65 })
  );
  aidBox.position.set(12.88, 1.52, 5.4);
  scene.add(aidBox);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.16), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  crossH.position.set(12.88, 1.52, 5.4);
  scene.add(crossH);
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.16, 0.05), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  crossV.position.set(12.88, 1.52, 5.4);
  scene.add(crossV);

  // 15. Volumetric Light Shafts (Ceiling Troffers & Cleanroom Window God-Rays)
  const volShafts = createVolumetricLightShafts(scene);

  // 16. Analytical Bench Raymarched Holographic Containment Plasma Orb
  const orbPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.088, 0.045, 20), darkMetalMat);
  orbPedestal.position.set(-0.45, 0.956, -9.2);
  scene.add(orbPedestal);
  const orbCollar = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.005, 6, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  orbCollar.rotation.x = Math.PI / 2;
  orbCollar.position.set(-0.45, 0.978, -9.2);
  scene.add(orbCollar);
  const plasmaOrb = createRaymarchedPlasmaOrb(0.095);
  plasmaOrb.mesh.position.set(-0.45, 1.078, -9.2);
  scene.add(plasmaOrb.mesh);

  // 17. Baked Architectural Corner & Floor Ambient Occlusion Gradient Strips (zero full-screen SSAO lag!)
  const aoCanvas = document.createElement('canvas');
  aoCanvas.width = 16; aoCanvas.height = 64;
  const aoCtx = aoCanvas.getContext('2d');
  const aoGrad = aoCtx.createLinearGradient(0, 0, 0, 64);
  aoGrad.addColorStop(0, 'rgba(0,0,0,0)');
  aoGrad.addColorStop(1, 'rgba(0,0,0,0.44)');
  aoCtx.fillStyle = aoGrad;
  aoCtx.fillRect(0, 0, 16, 64);
  const aoTex = new THREE.CanvasTexture(aoCanvas);
  const aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  const addAoStrip = (w, h, x, y, z, rx = 0, ry = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), aoMat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    scene.add(m);
  };
  addAoStrip(26.0, 0.52, 0, 0.003, -9.7, -Math.PI / 2, 0);
  addAoStrip(26.0, 0.52, 0, 0.003, 9.7, -Math.PI / 2, Math.PI);
  addAoStrip(20.0, 0.52, -12.7, 0.003, 0, -Math.PI / 2, Math.PI / 2);
  addAoStrip(20.0, 0.52, 12.7, 0.003, 0, -Math.PI / 2, -Math.PI / 2);
  for (const br of benchRects) {
    addAoStrip(br.w + 0.35, br.d + 0.35, br.x, 0.002, br.z, -Math.PI / 2, 0);
  }

  // 18. Realistic Laboratory Storytelling Clutter (Clock, Waste Bins, Spill Kit, Outlets, Power Strips, Signage, Lab Coats, Towels, Clipboard)
  const clkGrp = new THREE.Group();
  clkGrp.position.set(3.2, 3.35, -9.93);
  const clkRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 10, 28), darkMetalMat);
  clkGrp.add(clkRim);
  const clkFace = new THREE.Mesh(new THREE.CircleGeometry(0.23, 28), new THREE.MeshStandardMaterial({ color: 0xc5ced7, roughness: 0.8 }));
  clkFace.position.z = -0.005;
  clkGrp.add(clkFace);
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.12, 0.01), darkMetalMat);
  hourHand.geometry.translate(0, 0.045, 0);
  hourHand.position.z = 0.006;
  clkGrp.add(hourHand);
  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.17, 0.01), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  minHand.geometry.translate(0, 0.065, 0);
  minHand.position.z = 0.012;
  clkGrp.add(minHand);
  scene.add(clkGrp);

  const addBin = (x, z, colorHex, h = 0.56) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.145, h, 14), new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.65 }));
    b.position.set(x, h / 2, z);
    b.castShadow = true;
    scene.add(b);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.015, 6, 14), darkMetalMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, h, z);
    scene.add(rim);
  };
  addBin(11.35, -3.7, 0x334155, 0.56);
  addBin(11.35, -4.25, 0x991b1b, 0.52);
  addBin(11.35, 4.75, 0xca8a04, 0.44);

  const towelDisp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.28), new THREE.MeshStandardMaterial({ color: 0xc2cbd4, roughness: 0.62 }));
  towelDisp.position.set(12.88, 1.68, -1.65);
  scene.add(towelDisp);
  const towelLip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.2), new THREE.MeshStandardMaterial({ color: 0xd0d7de, roughness: 0.9 }));
  towelLip.position.set(12.86, 1.48, -1.65);
  scene.add(towelLip);

  const rackBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 1.5), steelMat);
  rackBar.position.set(12.94, 1.82, 7.6);
  scene.add(rackBar);
  for (const cz of [7.15, 7.6, 8.05]) {
    const coat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.16, 0.95, 10),
      new THREE.MeshStandardMaterial({ color: 0xbcc5cf, roughness: 0.92 })
    );
    coat.scale.set(0.45, 1, 1);
    coat.position.set(12.84, 1.32, cz);
    scene.add(coat);
  }

  const pwrStripBatch = new InstancedBatch(new THREE.BoxGeometry(0.28, 0.032, 0.062), darkMetalMat);
  pwrStripBatch.add([-2.9, 0.949, -0.58]);
  pwrStripBatch.add([2.8, 0.949, -0.58]);
  pwrStripBatch.add([-2.9, 0.949, 3.72]);
  pwrStripBatch.add([-6.2, 0.949, -9.62]);
  pwrStripBatch.build(scene);

  // Textured NEMA Dual-Socket Laboratory Wall Outlets (no plain grey boxes!)
  const oc = document.createElement('canvas');
  oc.width = 64; oc.height = 96;
  const octx = oc.getContext('2d');
  octx.fillStyle = '#9aa6b2'; octx.fillRect(0, 0, 64, 96);
  octx.strokeStyle = '#475569'; octx.lineWidth = 4; octx.strokeRect(3, 3, 58, 90);
  for (const oy of [26, 68]) {
    octx.fillStyle = '#1e293b';
    octx.fillRect(19, oy - 9, 6, 13);
    octx.fillRect(39, oy - 9, 6, 13);
    octx.beginPath(); octx.arc(32, oy + 10, 4.5, 0, Math.PI * 2); octx.fill();
  }
  octx.fillStyle = '#dc2626'; octx.fillRect(28, 45, 8, 6);
  const outletTex = new THREE.CanvasTexture(oc);
  outletTex.colorSpace = THREE.SRGBColorSpace;
  const outletBatch = new InstancedBatch(new THREE.BoxGeometry(0.085, 0.125, 0.02), new THREE.MeshStandardMaterial({ map: outletTex, roughness: 0.62 }));
  for (const ox of [-7.2, -4.6, -1.2, 1.6]) outletBatch.add([ox, 1.18, -9.94]);
  outletBatch.build(scene);

  // Instrument power cords routed EXACTLY into the NEMA dual-socket wall outlets (zero floating ends!)
  const cordMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
  const plugMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
  for (const [instX, ox] of [[-7.25, -7.2], [-4.55, -4.6], [-1.15, -1.2], [1.55, 1.6]]) {
    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(instX, 0.94, -9.5),
      new THREE.Vector3(instX, 0.92, -9.82),
      new THREE.Vector3(ox, 1.03, -9.9),
      new THREE.Vector3(ox, 1.15, -9.92)
    ]);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 12, 0.005, 6, false), cordMat));
    const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.028, 10), plugMat);
    plug.rotation.x = Math.PI / 2;
    plug.position.set(ox, 1.15, -9.92);
    scene.add(plug);
  }

  // Realistic West Microscope Bench Clutter (Slide Box, Petri Dishes, Kimwipes, Staining Bottles, Clipboard)
  const clutterWhite = new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.68 });
  const clutterWood = new THREE.MeshStandardMaterial({ color: 0x6b4f35, roughness: 0.78 });
  const slideBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.048, 0.14), clutterWood);
  slideBox.position.set(-12.24, 0.957, 4.35);
  scene.add(slideBox);
  const kimBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.088, 0.12), new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.62 }));
  kimBox.position.set(-12.28, 0.977, 4.05);
  scene.add(kimBox);
  const kimPaper = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.055, 6), clutterWhite);
  kimPaper.position.set(-12.28, 1.038, 4.05);
  scene.add(kimPaper);
  const petriGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.016, 20);
  const petriMat = new THREE.MeshPhysicalMaterial({ color: 0xdceef8, transparent: true, opacity: 0.42, roughness: 0.08 });
  for (let i = 0; i < 3; i++) {
    const pDish = new THREE.Mesh(petriGeo, petriMat);
    pDish.position.set(-12.16 + i * 0.06, 0.941 + (i === 2 ? 0.016 : 0), 3.72 + (i === 1 ? 0.08 : 0));
    scene.add(pDish);
  }
  const clipMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 });
  const clipboard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.008, 0.3), clipMat);
  clipboard.position.set(-12.02, 0.937, 2.72);
  clipboard.rotation.y = 0.28;
  scene.add(clipboard);
  const microPaper = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.26), clutterWhite);
  microPaper.rotation.x = -Math.PI / 2;
  microPaper.rotation.z = -0.28;
  microPaper.position.set(-12.02, 0.943, 2.72);
  scene.add(microPaper);
  const deskLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 16), darkMetalMat);
  deskLampBase.position.set(-12.35, 0.943, 2.65);
  scene.add(deskLampBase);
  const lampNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.34, 8), steelMat);
  lampNeck.position.set(-12.35, 1.11, 2.65);
  scene.add(lampNeck);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.09, 14, 1, false), darkMetalMat);
  lampShade.rotation.z = -0.35;
  lampShade.position.set(-12.24, 1.25, 2.65);
  scene.add(lampShade);

  // Subtle Analytical Bench Clutter (Sample Vial Rack + Wash Bottle + Notebook)
  const vialTray = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.026, 0.11), new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.52 }));
  vialTray.position.set(-2.55, 0.946, -9.25);
  scene.add(vialTray);
  for (let i = 0; i < 6; i++) {
    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.056, 10), petriMat);
    vial.position.set(-2.64 + i * 0.036, 0.974, -9.25);
    scene.add(vial);
  }
  const logBook = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.28), new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.72 }));
  logBook.position.set(-1.75, 0.942, -9.02);
  logBook.rotation.y = -0.22;
  scene.add(logBook);

  // Subtle matte floor walkway scuff decals (breaks up sterile floor uniformity)
  const scfCanvas = document.createElement('canvas');
  scfCanvas.width = 128; scfCanvas.height = 128;
  const scfCtx = scfCanvas.getContext('2d');
  const scfG = scfCtx.createRadialGradient(64, 64, 8, 64, 64, 60);
  scfG.addColorStop(0, 'rgba(148,163,184,0.11)');
  scfG.addColorStop(1, 'rgba(148,163,184,0)');
  scfCtx.fillStyle = scfG;
  scfCtx.fillRect(0, 0, 128, 128);
  const scfTex = new THREE.CanvasTexture(scfCanvas);
  const scuffBatch = new InstancedBatch(
    new THREE.PlaneGeometry(1.4, 0.9),
    new THREE.MeshBasicMaterial({ map: scfTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  for (const [sx, sz, sry] of [[-2.0, 2.2, 0.2], [2.4, 2.3, -0.35], [0.0, -3.5, 0.1], [-4.5, -7.2, 0.4], [5.8, -7.0, -0.25], [10.1, -0.4, 1.2], [-10.0, 0.2, 1.4]]) {
    scuffBatch.add([sx, 0.003, sz], [-Math.PI / 2, 0, sry]);
  }
  scuffBatch.build(scene);

  const makeSign = (txt, sub, bg, fg, x, y, z, ry = 0) => {
    const sc = document.createElement('canvas');
    sc.width = 256; sc.height = 128;
    const sctx = sc.getContext('2d');
    sctx.fillStyle = bg; sctx.fillRect(0, 0, 256, 128);
    sctx.strokeStyle = fg; sctx.lineWidth = 6; sctx.strokeRect(6, 6, 244, 116);
    sctx.fillStyle = fg; sctx.font = 'bold 28px Segoe UI, sans-serif'; sctx.textAlign = 'center';
    sctx.fillText(txt, 128, 58);
    sctx.fillStyle = '#cbd5e1'; sctx.font = 'bold 16px Consolas, monospace';
    sctx.fillText(sub, 128, 94);
    const tex = new THREE.CanvasTexture(sc);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.28), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65 }));
    m.position.set(x, y, z); m.rotation.y = ry;
    scene.add(m);
  };
  makeSign('CAUTION', 'WEAR GOGGLES & GLOVES', '#1e293b', '#eab308', 2.9, 1.85, 9.93, Math.PI);
  makeSign('FLAMMABLE', 'HOOD REQUIRED FOR ALKALI', '#450a0a', '#f87171', 6.9, 3.68, -9.93, 0);
  makeSign('EYE WASH', 'EMERGENCY DELUGE ZONE', '#064e3b', '#34d399', 12.93, 2.25, 6.8, -Math.PI / 2);

  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.008, 0.3), new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.85 }));
  clip.position.set(2.9, 0.937, 0.45);
  clip.rotation.y = -0.25;
  scene.add(clip);
  const paper = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.004, 0.25), new THREE.MeshStandardMaterial({ color: 0xc8d1da, roughness: 0.92 }));
  paper.position.set(2.9, 0.943, 0.45);
  paper.rotation.y = -0.25;
  scene.add(paper);

  return {
    colliders,
    placeSurfaces,
    interactables,
    benchRects,
    keyLight,
    fumeHoodState,
    hoodStates,
    isAnyHoodActive: () => hoodStates.some((h) => h.fanOn),
    isPointInActiveHood: (worldPos) =>
      hoodStates.some(
        (h) => h.fanOn && Math.abs(worldPos.x - (h.mesh?.parent?.position?.x ?? 0)) < 1.85 && Math.abs(worldPos.z - (h.mesh?.parent?.position?.z ?? -9.35)) < 2.1
      ),
    faucetState,
    updateWallBoard,
    setVolumetricVisible: (v) => volShafts.setVisible(v),
    update: (_dt, time) => {
      volShafts.update(time);
      plasmaOrb.update(time);
      const d = new Date();
      minHand.rotation.z = -((d.getMinutes() + d.getSeconds() / 60) / 60) * Math.PI * 2;
      hourHand.rotation.z = -(((d.getHours() % 12) + d.getMinutes() / 60) / 12) * Math.PI * 2;
    }
  };
}
