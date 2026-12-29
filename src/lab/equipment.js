import * as THREE from 'three';
import { ChemicalMixture } from '../chemistry/engine.js';
import { REAGENTS } from '../chemistry/reagents.js';
import {
  createReagentLabelTexture,
  createBeakerGraduationsTexture,
  createWireGauzeTexture,
  createInstrumentFaceplateTexture,
  createVentGrilleTexture,
  createContactShadowTexture,
  createVolumetricFlameTexture,
  createDynamicLcd
} from './textures.js';
import { labAudio } from './audio.js';
import { applySlopeMasking, createRaymarchedFlame } from './shaders.js';

function tagEntity(obj, entity) {
  obj.traverse((child) => {
    child.userData.entity = entity;
  });
}

let sharedShadowPlaneGeo = null;
function addContactShadow(root, rx, rz = rx, opacity = 0.62) {
  if (!sharedShadowPlaneGeo) sharedShadowPlaneGeo = new THREE.PlaneGeometry(2, 2);
  const mat = new THREE.MeshBasicMaterial({
    map: createContactShadowTexture(),
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1
  });
  const m = new THREE.Mesh(sharedShadowPlaneGeo, mat);
  m.rotation.x = -Math.PI / 2;
  m.scale.set(rx, rz, 1);
  m.position.y = 0.0012;
  root.add(m);
  return m;
}

// Shared high-FPS crystal PBR glass materials & rounded-housing cache
let sharedBoroMat = null;
let sharedThickGlassMat = null;
let sharedClearBottleMat = null;
let sharedAmberBottleMat = null;
let sharedPorcelainMat = null;
let sharedBubbleGeo = null;
let sharedFumeGeo = null;
const bottleGeoCache = new Map();
const roundedBoxCache = new Map();

function createRoundedBoxGeo(w, h, d, r = 0.012) {
  const key = `${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}_${r.toFixed(3)}`;
  if (roundedBoxCache.has(key)) return roundedBoxCache.get(key);
  const hw = w / 2 - r;
  const hd = d / 2 - r;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hd - r);
  shape.lineTo(hw, -hd - r);
  shape.quadraticCurveTo(hw + r, -hd - r, hw + r, -hd);
  shape.lineTo(hw + r, hd);
  shape.quadraticCurveTo(hw + r, hd + r, hw, hd + r);
  shape.lineTo(-hw, hd + r);
  shape.quadraticCurveTo(-hw - r, hd + r, -hw - r, hd);
  shape.lineTo(-hw - r, -hd);
  shape.quadraticCurveTo(-hw - r, -hd - r, -hw, -hd - r);

  const bev = Math.min(0.008, r * 0.45);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, h - bev * 2),
    bevelEnabled: true,
    bevelThickness: bev,
    bevelSize: bev,
    bevelSegments: 2,
    curveSegments: 6
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  roundedBoxCache.set(key, geo);
  return geo;
}

function getBoroMat() {
  if (!sharedBoroMat) {
    sharedBoroMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9eee9,
      transparent: true,
      opacity: 0.25,
      roughness: 0.08,
      metalness: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.06,
      reflectivity: 0.72,
      envMapIntensity: 1.05,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    // Optical borosilicate Fresnel rim thickness tint (subtle green-cyan edge without slow transmission pass)
    sharedBoroMat.customProgramCacheKey = () => 'boro_rim_v1';
    sharedBoroMat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `float _boroF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.6);
         outgoingLight = mix(outgoingLight, vec3(0.62, 0.86, 0.84), _boroF * 0.45);
         diffuseColor.a = clamp(diffuseColor.a + _boroF * 0.42, 0.14, 0.78);
         #include <opaque_fragment>`
      );
    };
  }
  return sharedBoroMat;
}

function getThickGlassMat() {
  if (!sharedThickGlassMat) {
    sharedThickGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8f0ff,
      transparent: true,
      opacity: 0.54,
      roughness: 0.05,
      metalness: 0.08,
      clearcoat: 1.0,
      envMapIntensity: 1.9
    });
  }
  return sharedThickGlassMat;
}

function getBottleGlassMat(type) {
  if (type === 'amber' || type === 'dropper') {
    if (!sharedAmberBottleMat) {
      sharedAmberBottleMat = new THREE.MeshStandardMaterial({
        color: 0x7c2d12,
        transparent: true,
        opacity: 0.76,
        roughness: 0.1,
        metalness: 0.08,
        envMapIntensity: 1.4
      });
    }
    return sharedAmberBottleMat;
  }
  if (!sharedClearBottleMat) {
    sharedClearBottleMat = new THREE.MeshStandardMaterial({
      color: 0xe6f4ff,
      transparent: true,
      opacity: 0.36,
      roughness: 0.08,
      metalness: 0.1,
      envMapIntensity: 1.5
    });
  }
  return sharedClearBottleMat;
}

function getPorcelainMat() {
  if (!sharedPorcelainMat) {
    sharedPorcelainMat = applySlopeMasking(
      new THREE.MeshStandardMaterial({
        color: 0xc2cbd4,
        roughness: 0.74,
        metalness: 0.04
      }),
      { tintHex: 0xaab4bf, strength: 0.14, roughBoost: 0.1, scale: 6.0, sharpness: 2.2 }
    );
  }
  return sharedPorcelainMat;
}

function makeSteelMat(color = 0xcbd5e1, roughness = 0.24) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.88 });
}

export function createVessel(kind, position, labelOverride = null) {
  const specs = {
    beaker250: { name: '250 mL Borosilicate Beaker', cap: 250, tare: 112.4, rBottom: 0.048, rTop: 0.049, h: 0.125 },
    beaker500: { name: '500 mL Borosilicate Beaker', cap: 500, tare: 176.2, rBottom: 0.062, rTop: 0.064, h: 0.155 },
    flask250: { name: '250 mL Erlenmeyer Flask', cap: 250, tare: 124.8, rBottom: 0.056, rTop: 0.02, h: 0.165 },
    volumetric250: { name: '250 mL Volumetric Flask', cap: 250, tare: 138.0, rBottom: 0.052, rTop: 0.014, h: 0.21 },
    roundbottom500: { name: '500 mL Round-Bottom Flask', cap: 500, tare: 162.5, rBottom: 0.06, rTop: 0.019, h: 0.185 },
    crucible: { name: '50 mL Porcelain Crucible', cap: 50, tare: 42.5, rBottom: 0.024, rTop: 0.036, h: 0.055 },
    cylinder100: { name: '100 mL Graduated Cylinder', cap: 100, tare: 96.5, rBottom: 0.024, rTop: 0.024, h: 0.24 },
    testtube: { name: '25 mL Glass Test Tube', cap: 25, tare: 24.1, rBottom: 0.014, rTop: 0.014, h: 0.14 }
  };
  const spec = specs[kind] || specs.beaker250;
  const mixture = new ChemicalMixture(spec.tare, spec.cap);

  const root = new THREE.Group();
  root.position.copy(position);

  const isPorcelain = kind === 'crucible';
  const glassMat = isPorcelain ? getPorcelainMat() : getBoroMat();
  let glassGeo;
  let liquidGeo;

  if (kind === 'flask250') {
    const pts = [
      new THREE.Vector2(0.001, 0.002),
      new THREE.Vector2(spec.rBottom, 0.004),
      new THREE.Vector2(spec.rBottom, 0.024),
      new THREE.Vector2(0.02, 0.115),
      new THREE.Vector2(0.02, 0.162),
      new THREE.Vector2(0.025, 0.166)
    ];
    glassGeo = new THREE.LatheGeometry(pts, 28);
    const lPts = [
      new THREE.Vector2(0.001, 0.005),
      new THREE.Vector2(spec.rBottom - 0.004, 0.007),
      new THREE.Vector2(spec.rBottom - 0.004, 0.022),
      new THREE.Vector2(0.021, 0.108),
      new THREE.Vector2(0.001, 0.108)
    ];
    liquidGeo = new THREE.LatheGeometry(lPts, 24);
  } else if (kind === 'volumetric250') {
    const pts = [
      new THREE.Vector2(0.001, 0.002),
      new THREE.Vector2(0.044, 0.004),
      new THREE.Vector2(0.052, 0.036),
      new THREE.Vector2(0.038, 0.082),
      new THREE.Vector2(0.014, 0.11),
      new THREE.Vector2(0.014, 0.205),
      new THREE.Vector2(0.018, 0.21)
    ];
    glassGeo = new THREE.LatheGeometry(pts, 28);
    const lPts = [
      new THREE.Vector2(0.001, 0.005),
      new THREE.Vector2(0.041, 0.006),
      new THREE.Vector2(0.049, 0.036),
      new THREE.Vector2(0.034, 0.08),
      new THREE.Vector2(0.012, 0.108),
      new THREE.Vector2(0.001, 0.108)
    ];
    liquidGeo = new THREE.LatheGeometry(lPts, 22);
  } else if (kind === 'roundbottom500') {
    const pts = [
      new THREE.Vector2(0.001, 0.004),
      new THREE.Vector2(0.045, 0.018),
      new THREE.Vector2(0.06, 0.062),
      new THREE.Vector2(0.048, 0.108),
      new THREE.Vector2(0.019, 0.132),
      new THREE.Vector2(0.019, 0.18),
      new THREE.Vector2(0.024, 0.185)
    ];
    glassGeo = new THREE.LatheGeometry(pts, 28);
    const lPts = [
      new THREE.Vector2(0.001, 0.007),
      new THREE.Vector2(0.042, 0.02),
      new THREE.Vector2(0.056, 0.062),
      new THREE.Vector2(0.042, 0.104),
      new THREE.Vector2(0.001, 0.104)
    ];
    liquidGeo = new THREE.LatheGeometry(lPts, 22);
  } else if (kind === 'crucible') {
    const pts = [
      new THREE.Vector2(0.001, 0.001),
      new THREE.Vector2(spec.rBottom, 0.002),
      new THREE.Vector2(spec.rTop, spec.h),
      new THREE.Vector2(spec.rTop + 0.003, spec.h)
    ];
    glassGeo = new THREE.LatheGeometry(pts, 24);
    liquidGeo = new THREE.CylinderGeometry(spec.rTop * 0.8, spec.rBottom * 0.88, spec.h * 0.72, 20);
    liquidGeo.translate(0, (spec.h * 0.72) / 2 + 0.004, 0);
  } else if (kind === 'testtube') {
    const pts = [
      new THREE.Vector2(0.001, 0.002),
      new THREE.Vector2(0.011, 0.006),
      new THREE.Vector2(spec.rBottom, 0.018),
      new THREE.Vector2(spec.rTop, spec.h),
      new THREE.Vector2(spec.rTop + 0.0025, spec.h + 0.002)
    ];
    glassGeo = new THREE.LatheGeometry(pts, 20);
    liquidGeo = new THREE.CylinderGeometry(spec.rBottom - 0.002, spec.rBottom - 0.002, spec.h * 0.78, 16);
    liquidGeo.translate(0, (spec.h * 0.78) / 2 + 0.005, 0);
  } else {
    const pts = [
      new THREE.Vector2(0.001, 0.002),
      new THREE.Vector2(spec.rBottom, 0.003),
      new THREE.Vector2(spec.rTop, spec.h),
      new THREE.Vector2(spec.rTop + 0.0035, spec.h + 0.003)
    ];
    glassGeo = new THREE.LatheGeometry(pts, 28);
    liquidGeo = new THREE.CylinderGeometry(spec.rBottom - 0.003, spec.rBottom - 0.003, spec.h * 0.84, 24);
    liquidGeo.translate(0, (spec.h * 0.84) / 2 + 0.005, 0);
  }

  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.castShadow = false;
  glassMesh.renderOrder = 4;
  root.add(glassMesh);

  if (kind === 'roundbottom500') {
    const corkStand = new THREE.Mesh(
      new THREE.TorusGeometry(0.036, 0.008, 8, 22),
      new THREE.MeshStandardMaterial({ color: 0x85583a, roughness: 0.88 })
    );
    corkStand.rotation.x = Math.PI / 2;
    corkStand.position.y = 0.008;
    root.add(corkStand);
  }

  // Solid thick glass base disk + crisp rolled lip rim + V-beak pouring spout on beakers/cylinders
  if (!isPorcelain && kind !== 'testtube') {
    const baseDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(spec.rBottom * 0.99, spec.rBottom * 1.01, 0.006, 26),
      getThickGlassMat()
    );
    baseDisk.position.y = 0.003;
    root.add(baseDisk);

    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(spec.rTop + 0.0014, 0.0024, 8, 26),
      getThickGlassMat()
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = spec.h + 0.0015;
    root.add(rimRing);

    if (kind === 'beaker250' || kind === 'beaker500' || kind === 'cylinder100') {
      const spout = new THREE.Mesh(
        new THREE.ConeGeometry(0.0065, 0.013, 8, 1, true),
        getThickGlassMat()
      );
      spout.rotation.z = -Math.PI / 2.6;
      spout.position.set(spec.rTop + 0.003, spec.h + 0.0015, 0);
      root.add(spout);
    }
  }

  if (kind === 'volumetric250') {
    const calMark = new THREE.Mesh(
      new THREE.TorusGeometry(0.0145, 0.0009, 6, 20),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    calMark.rotation.x = Math.PI / 2;
    calMark.position.y = 0.165;
    root.add(calMark);
  }

  if (kind === 'beaker250' || kind === 'beaker500' || kind === 'cylinder100') {
    const gradMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(spec.rTop + 0.0006, spec.rBottom + 0.0006, spec.h * 0.72, 24, 1, true, 0, Math.PI * 0.75),
      new THREE.MeshBasicMaterial({
        map: createBeakerGraduationsTexture(),
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    gradMesh.position.y = spec.h * 0.46;
    gradMesh.renderOrder = 5;
    root.add(gradMesh);
  }

  if (kind === 'cylinder100') {
    const baseHex = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.042, 0.01, 6),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
    );
    baseHex.position.y = 0.005;
    root.add(baseHex);
  }

  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbe9f7,
    transparent: true,
    opacity: 0.42,
    roughness: 0.03,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 0.92,
    envMapIntensity: 1.9,
    depthWrite: false
  });
  // Optical Beer-Lambert absorption depth gradient + crisp backlit rim translucency
  liquidMat.customProgramCacheKey = () => 'liq_beerlambert_v2';
  liquidMat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float _liqF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
       outgoingLight = mix(outgoingLight * 0.92, outgoingLight * 1.18 + vec3(0.06, 0.08, 0.1), _liqF * 0.55);
       diffuseColor.a = clamp(diffuseColor.a + _liqF * 0.24, 0.2, 0.94);
       #include <opaque_fragment>`
    );
  };
  const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
  liquidMesh.visible = false;
  liquidMesh.renderOrder = 2;
  root.add(liquidMesh);

  // Glossy top surface disc + concave capillary meniscus collar hugging borosilicate glass wall
  const surfaceCapMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbe9f7,
    transparent: true,
    opacity: 0.55,
    roughness: 0.02,
    metalness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.2,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const surfaceCap = new THREE.Mesh(
    new THREE.CircleGeometry(Math.max(0.01, spec.rBottom - 0.003), 26),
    surfaceCapMat
  );
  surfaceCap.rotation.x = -Math.PI / 2;
  surfaceCap.visible = false;
  surfaceCap.renderOrder = 3;
  root.add(surfaceCap);

  const meniscusCollar = new THREE.Mesh(
    new THREE.TorusGeometry(Math.max(0.009, spec.rBottom - 0.0045), 0.0018, 8, 28),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.48,
      roughness: 0.04,
      clearcoat: 1.0,
      depthWrite: false
    })
  );
  meniscusCollar.rotation.x = Math.PI / 2;
  meniscusCollar.visible = false;
  meniscusCollar.renderOrder = 3;
  root.add(meniscusCollar);

  // Immiscible upper organic phase layer (appears when organic solvents stratify above dense aqueous layer)
  const upperPhaseMat = new THREE.MeshPhysicalMaterial({
    color: 0xfef3c7,
    transparent: true,
    opacity: 0.44,
    roughness: 0.04,
    clearcoat: 1.0,
    depthWrite: false
  });
  const upperPhaseMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(spec.rBottom * 0.9, spec.rBottom * 0.9, spec.h * 0.16, 20),
    upperPhaseMat
  );
  upperPhaseMesh.visible = false;
  upperPhaseMesh.renderOrder = 3;
  root.add(upperPhaseMesh);

  // Inner reflective metallic Silver Mirror sleeve (Tollens' aldehyde test)
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.98,
    roughness: 0.06,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide
  });
  const silverMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(spec.rBottom * 0.92, spec.rBottom * 0.92, spec.h * 0.58, 22, 1, true),
    silverMat
  );
  silverMesh.position.y = spec.h * 0.31;
  silverMesh.visible = false;
  root.add(silverMesh);

  const meniscusRing = new THREE.Mesh(
    new THREE.RingGeometry(spec.rBottom * 0.65, spec.rBottom * 0.92, 20),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false })
  );
  meniscusRing.rotation.x = -Math.PI / 2;
  meniscusRing.visible = false;
  root.add(meniscusRing);

  // Volumetric chem-fume spawn state & reusable world vector
  const _vesselWp = new THREE.Vector3();
  let _vfxEmitTimer = 0;

  // Precipitate settled layer at bottom
  const precipMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(spec.rBottom * 0.85, spec.rBottom * 0.88, 0.012, 20),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.65 })
  );
  precipMesh.position.y = 0.01;
  precipMesh.visible = false;
  precipMesh.renderOrder = 1;
  root.add(precipMesh);

  // Solid metal chunks + conical fine powder bed
  const solidGroup = new THREE.Group();
  const chunksGroup = new THREE.Group();
  const chunkGeo = new THREE.DodecahedronGeometry(0.0052, 0);
  const chunkMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.3 });
  for (let i = 0; i < 6; i++) {
    const chunk = new THREE.Mesh(chunkGeo, chunkMat);
    const a = (i / 6) * Math.PI * 2;
    chunk.position.set(Math.cos(a) * spec.rBottom * 0.4, 0.009, Math.sin(a) * spec.rBottom * 0.4);
    chunksGroup.add(chunk);
  }
  solidGroup.add(chunksGroup);

  const powderMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.94, metalness: 0.05 });
  const powderMound = new THREE.Mesh(new THREE.ConeGeometry(spec.rBottom * 0.68, spec.h * 0.16, 18), powderMat);
  powderMound.position.y = spec.h * 0.08 + 0.004;
  powderMound.visible = false;
  solidGroup.add(powderMound);
  solidGroup.visible = false;
  root.add(solidGroup);

  const contactShadow = addContactShadow(root, spec.rBottom * 1.48, spec.rBottom * 1.48, 0.56);

  // PTFE magnetic stir bar
  const stirBar = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.0034, 0.015, 4, 8),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
  );
  stirBar.rotation.z = Math.PI / 2;
  stirBar.position.y = 0.009;
  stirBar.visible = kind !== 'testtube' && kind !== 'cylinder100' && kind !== 'crucible';
  root.add(stirBar);

  // Swirling colloidal precipitate cloud (visible while precipitate suspends & settles)
  const turbidMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0,
    roughness: 0.75,
    depthWrite: false
  });
  const turbidCloud = new THREE.Mesh(
    new THREE.CylinderGeometry(spec.rBottom * 0.82, spec.rBottom * 0.84, spec.h * 0.55, 16),
    turbidMat
  );
  turbidCloud.position.y = spec.h * 0.3;
  turbidCloud.visible = false;
  root.add(turbidCloud);

  // Segmented growing Foam / Carbon Serpent extrusion column (replaces fake single sphere!)
  const foamGroup = new THREE.Group();
  const foamMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88 });
  const foamLobeGeo = new THREE.IcosahedronGeometry(spec.rTop * 0.44, 1);
  const foamLobes = [];
  for (let i = 0; i < 12; i++) {
    const lobe = new THREE.Mesh(foamLobeGeo, foamMat);
    const t = i / 11;
    const ang = i * 1.45;
    lobe.position.set(
      Math.cos(ang) * spec.rTop * 0.22 * (1 - t * 0.3),
      spec.h * 0.22 + t * spec.h * 1.35,
      Math.sin(ang) * spec.rTop * 0.22 * (1 - t * 0.3)
    );
    const baseS = 0.72 + Math.sin(t * Math.PI) * 0.55;
    lobe.userData.baseS = baseS;
    lobe.userData.thresh = t * 0.75;
    foamGroup.add(lobe);
    foamLobes.push(lobe);
  }
  foamGroup.visible = false;
  root.add(foamGroup);
  let _foamGrowth = 0;

  // Internal rotating chemical diffusion plume + glowing surface flash core (zero extra PointLights!)
  const plumeMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const swirlPlume = new THREE.Mesh(
    new THREE.TorusGeometry(spec.rBottom * 0.42, spec.rBottom * 0.14, 8, 20),
    plumeMat
  );
  swirlPlume.rotation.x = Math.PI / 2;
  swirlPlume.position.y = spec.h * 0.25;
  swirlPlume.visible = false;
  root.add(swirlPlume);

  // Micro-effervescence bubble pool
  if (!sharedBubbleGeo) sharedBubbleGeo = new THREE.SphereGeometry(0.0021, 5, 5);
  if (!sharedFumeGeo) sharedFumeGeo = new THREE.SphereGeometry(0.018, 6, 6);

  const bubbleParticles = [];
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.68 });
  const bubbleGroup = new THREE.Group();
  for (let i = 0; i < 18; i++) {
    const b = new THREE.Mesh(sharedBubbleGeo, bubbleMat);
    b.visible = false;
    bubbleGroup.add(b);
    bubbleParticles.push({ mesh: b, phase: Math.random(), r: Math.random() * spec.rBottom * 0.66, ang: Math.random() * Math.PI * 2 });
  }
  root.add(bubbleGroup);

  const vessel = {
    type: 'vessel',
    kind,
    name: labelOverride || spec.name,
    badge: isPorcelain ? 'CERAMIC' : 'BOROSILICATE',
    mesh: root,
    mixture,
    spec,
    placedSlot: null,
    heatReceivedWatts: 0,
    stirRpmReceived: 0,
    moveTiltX: 0,
    moveTiltZ: 0,
    contactShadow,
    stirBar,
    updateVisuals() {
      const vol = mixture.totalVolumeMl;
      const ratio = Math.min(1, vol / spec.cap);
      if (ratio > 0.005) {
        liquidMesh.visible = true;
        liquidMesh.scale.y = Math.max(0.05, ratio);
        liquidMat.color.copy(mixture.displayColor);
        liquidMat.opacity = Math.max(0.32, mixture.opacity);
        const surfY = 0.005 + ratio * spec.h * (kind === 'testtube' ? 0.78 : kind === 'crucible' ? 0.72 : 0.84);
        if (kind === 'beaker250' || kind === 'beaker500' || kind === 'cylinder100' || kind === 'testtube') {
          surfaceCap.visible = true;
          surfaceCap.position.y = surfY;
          surfaceCapMat.color.copy(mixture.displayColor);
          surfaceCapMat.opacity = Math.min(0.86, Math.max(0.42, mixture.opacity + 0.14));
          meniscusCollar.visible = true;
          meniscusCollar.position.y = surfY + 0.0012;
          meniscusRing.visible = kind !== 'testtube';
          meniscusRing.position.y = surfY + 0.0005;
        } else {
          surfaceCap.visible = false;
          meniscusCollar.visible = false;
        }
        const orgVol = (mixture.components.BromineWater || 0) + (mixture.components.Glycerin || 0) + (mixture.components.Acetone || 0);
        const aqVol = (mixture.components.H2O || 0) + (mixture.components.H2SO4 || 0) + (mixture.components.NaCl || 0);
        if (orgVol >= 2 && aqVol >= 5 && ratio > 0.08 && !isPorcelain) {
          upperPhaseMesh.visible = true;
          upperPhaseMesh.position.y = Math.max(0.015, ratio * spec.h * 0.84 - spec.h * 0.075);
          upperPhaseMat.color.setHex(mixture.components.BromineWater ? 0xc2410c : mixture.components.Glycerin ? 0xf8fafc : 0xdbeafe);
        } else {
          upperPhaseMesh.visible = false;
        }
      } else {
        liquidMesh.visible = false;
        surfaceCap.visible = false;
        meniscusCollar.visible = false;
        upperPhaseMesh.visible = false;
        meniscusRing.visible = false;
      }

      if (mixture.silverMirror > 0.05) {
        silverMesh.visible = true;
        silverMat.opacity = Math.min(0.88, mixture.silverMirror);
      } else {
        silverMesh.visible = false;
      }

      if (mixture.precipitates.length > 0) {
        const p = mixture.precipitates[0];
        precipMesh.visible = p.settledRatio > 0.1 || mixture.centrifuged;
        precipMesh.material.color.setHex(p.color);
        precipMesh.scale.y = Math.min(2.4, 0.5 + p.grams * 0.25);

        const susp = Math.max(0, 1 - p.settledRatio);
        if (susp > 0.08 && !mixture.centrifuged && ratio > 0.05) {
          turbidCloud.visible = true;
          turbidMat.color.setHex(p.color);
          turbidMat.opacity = Math.min(0.55, susp * 0.62);
          turbidCloud.scale.y = Math.max(0.15, ratio);
          turbidCloud.position.y = (ratio * spec.h * 0.55) * 0.52;
        } else {
          turbidCloud.visible = false;
        }
      } else {
        precipMesh.visible = false;
        turbidCloud.visible = false;
      }

      const hasSolid = Object.values(mixture.solidGrams).some((g) => g > 0.05);
      solidGroup.visible = hasSolid;
      if (hasSolid) {
        const isPowder =
          (mixture.solidGrams.AlPowder || 0) > 0.05 ||
          (mixture.solidGrams.Sulfur || 0) > 0.05 ||
          (mixture.solidGrams.Fe2O3 || 0) > 0.05 ||
          (mixture.solidGrams.Sucrose || 0) > 0.05 ||
          (mixture.solidGrams.KNO3Solid || 0) > 0.05 ||
          (mixture.solidGrams.KClO3 || 0) > 0.05 ||
          (mixture.solidGrams.NH4Cr2O7 || 0) > 0.05 ||
          (mixture.solidGrams.MnO2 || 0) > 0.05 ||
          (mixture.solidGrams.Charcoal || 0) > 0.05 ||
          (mixture.solidGrams.KMnO4Solid || 0) > 0.05;
        const solidColor = mixture.solidGrams.CuTurnings
          ? 0xd97745
          : mixture.solidGrams.NH4Cr2O7
          ? 0xf97316
          : mixture.solidGrams.Fe2O3
          ? 0x991b1b
          : mixture.solidGrams.KMnO4Solid
          ? 0x831843
          : mixture.solidGrams.IodineSolid
          ? 0x312e81
          : mixture.solidGrams.Sulfur
          ? 0xfacc15
          : mixture.solidGrams.Charcoal
          ? 0x18181b
          : mixture.solidGrams.MnO2 || mixture.solidGrams.CaC2
          ? 0x1e293b
          : 0xe2e8f0;
        chunksGroup.visible = !isPowder;
        powderMound.visible = isPowder;
        chunkMat.color.setHex(solidColor);
        powderMat.color.setHex(solidColor);
      }

      if (mixture.has('LuminolGlow', 2)) {
        liquidMat.emissive.setHex(0x0369a1);
        liquidMat.emissiveIntensity = 0.68;
      } else if (mixture.flashTimer > 0) {
        liquidMat.emissive.setHex(mixture.flashColor);
        liquidMat.emissiveIntensity = 0.46;
      } else {
        liquidMat.emissiveIntensity = 0;
      }

      const targetFoam = mixture.foamLevel > 0.1 ? mixture.foamLevel : 0;
      if (targetFoam > 0.05) {
        foamGroup.visible = true;
        foamMat.color.setHex(mixture.precipitates.some((p) => p.formula === 'C(s)') ? 0x18181b : 0xcbd5df);
        for (const lobe of foamLobes) {
          const g = Math.max(0, Math.min(1, (_foamGrowth - lobe.userData.thresh) / 0.28));
          lobe.visible = g > 0.02;
          lobe.scale.setScalar(lobe.userData.baseS * g);
        }
      } else {
        foamGroup.visible = false;
      }
    },
    update(dt, time, onReaction, vfxSystem) {
      mixture.step(dt, vessel.heatReceivedWatts, vessel.stirRpmReceived, onReaction);
      vessel.heatReceivedWatts = 0;
      vessel.stirRpmReceived = 0;
      if (mixture.foamLevel > 0.12) _foamGrowth = Math.min(1.0, _foamGrowth + dt * 0.36);
      else _foamGrowth = Math.max(0, _foamGrowth - dt * 0.45);
      vessel.updateVisuals();

      if (vfxSystem && mixture.pendingVfx.length > 0) {
        root.getWorldPosition(_vesselWp);
        while (mixture.pendingVfx.length > 0) {
          const ev = mixture.pendingVfx.shift();
          vfxSystem.trigger(ev.kind, _vesselWp, ev.color, ev.count);
        }
      }

      // Continuous volumetric fume/steam puffs & liquid surface slosh animation
      const fRate = Math.max(mixture.steamRate, mixture.fumeRate);
      if (vfxSystem && fRate > 0.22) {
        _vfxEmitTimer += dt;
        if (_vfxEmitTimer >= 0.14) {
          _vfxEmitTimer = 0;
          root.getWorldPosition(_vesselWp);
          _vesselWp.y += spec.h * 0.42;
          const vCol = mixture.fumeRate > mixture.steamRate ? mixture.fumeColor : 0xe2e8f0;
          vfxSystem.trigger('smoke', _vesselWp, vCol, 1);
        }
      }

      if (liquidMesh.visible) {
        const stirX = mixture.stirSpeed > 10 ? Math.cos(time * 18) * 0.025 : 0;
        const stirZ = mixture.stirSpeed > 10 ? Math.sin(time * 18) * 0.025 : 0;
        const tx = Math.max(-0.14, Math.min(0.14, stirX + vessel.moveTiltX));
        const tz = Math.max(-0.14, Math.min(0.14, stirZ + vessel.moveTiltZ));
        liquidMesh.rotation.x += (tx - liquidMesh.rotation.x) * Math.min(1, dt * 12);
        liquidMesh.rotation.z += (tz - liquidMesh.rotation.z) * Math.min(1, dt * 12);
        if (meniscusRing.visible) {
          meniscusRing.rotation.x = Math.PI / 2 + liquidMesh.rotation.x;
          meniscusRing.rotation.y = liquidMesh.rotation.z;
        }
        vessel.moveTiltX *= Math.exp(-8 * dt);
        vessel.moveTiltZ *= Math.exp(-8 * dt);
      }

      if (liquidMesh.visible && (mixture.bubbleRate > 0.12 || mixture.flashTimer > 0 || mixture.chameleonTimer > 0)) {
        swirlPlume.visible = true;
        plumeMat.color.copy(mixture.flashTimer > 0 ? new THREE.Color(mixture.flashColor) : mixture.displayColor);
        plumeMat.opacity = Math.min(0.42, 0.14 + mixture.bubbleRate * 0.25 + (mixture.flashTimer > 0 ? 0.22 : 0));
        swirlPlume.rotation.z += dt * 4.5;
        swirlPlume.position.y = Math.max(0.014, (Math.min(1, mixture.totalVolumeMl / spec.cap) * spec.h * 0.45));
        if (meniscusRing.visible) {
          const mp = 1 + Math.sin(time * 22) * 0.03 * Math.min(1, mixture.bubbleRate + 0.3);
          meniscusRing.scale.setScalar(mp);
        }
      } else {
        swirlPlume.visible = false;
        meniscusRing.scale.setScalar(1);
      }

      if (stirBar.visible && mixture.stirSpeed > 10) {
        stirBar.rotation.y += dt * (mixture.stirSpeed * 0.06);
      }

      const bRate = mixture.bubbleRate;
      const fillH = Math.max(0.02, Math.min(1, mixture.totalVolumeMl / spec.cap) * spec.h * 0.82);
      for (const bp of bubbleParticles) {
        if (bRate > 0.06 && mixture.totalVolumeMl > 2) {
          bp.mesh.visible = true;
          bp.phase = (bp.phase + dt * (0.55 + bRate * 1.35)) % 1;
          bp.mesh.position.set(
            Math.cos(bp.ang + time * 1.4) * bp.r,
            0.008 + bp.phase * fillH,
            Math.sin(bp.ang + time * 1.4) * bp.r
          );
        } else {
          bp.mesh.visible = false;
        }
      }
    },
    getDetails: () => {
      const lines = mixture.getSummaryLines();
      const stoich = mixture.getStoichiometrySummary?.();
      if (stoich) lines.push(stoich);
      return lines.join('\n');
    },
    getActions: (player) => {
      if (player.heldItem && player.heldItem !== vessel) {
        if (player.heldItem.type === 'bottle') return [`[F] Dispense ${player.heldItem.reagent.formula} (${player.pourVolume} mL)`, '[E] Place / Swap'];
        if (player.heldItem.type === 'vessel') return [`[F] Pour (${player.pourVolume} mL)`, '[E] Pick up'];
        if (player.heldItem.type === 'flameloop') return ['[G] / [F] Dip Pt Wire in sample'];
      }
      return ['[E] Pick up', '[T] Swirl / Stir', '[Q] Rinse clean'];
    }
  };

  tagEntity(root, vessel);
  return vessel;
}

const capMatCache = new Map();
function getBottleCapMat(colorHex) {
  if (!capMatCache.has(colorHex)) {
    capMatCache.set(colorHex, new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.42 }));
  }
  return capMatCache.get(colorHex);
}
let sharedDropperBulbMat = null;
let sharedBottleCollarMat = null;

export function createReagentBottle(reagentId, position) {
  const reagent = REAGENTS[reagentId];
  const root = new THREE.Group();
  root.position.copy(position);

  const isDropper = reagent.bottleType === 'dropper';
  const isJar = reagent.bottleType === 'jar';
  const r = isDropper ? 0.022 : isJar ? 0.036 : 0.038;
  const h = isDropper ? 0.095 : isJar ? 0.115 : 0.155;
  const geoKey = `${reagent.bottleType}_${r}_${h}`;

  if (!bottleGeoCache.has(geoKey)) {
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(r, 0.003),
      new THREE.Vector2(r, h * 0.68),
      new THREE.Vector2(r * 0.48, h * 0.84),
      new THREE.Vector2(r * 0.48, h),
      new THREE.Vector2(r * 0.54, h)
    ];
    bottleGeoCache.set(geoKey, {
      body: new THREE.LatheGeometry(pts, 18),
      fill: new THREE.CylinderGeometry(r * 0.88, r * 0.88, h * 0.56, 14),
      cap: new THREE.CylinderGeometry(r * 0.56, r * 0.56, 0.026, 14),
      collar: new THREE.TorusGeometry(r * 0.5, 0.0025, 6, 14),
      label: new THREE.CylinderGeometry(r + 0.0008, r + 0.0008, h * 0.44, 18, 1, true, -Math.PI * 0.55, Math.PI * 1.1)
    });
  }
  const geos = bottleGeoCache.get(geoKey);

  const bodyMesh = new THREE.Mesh(geos.body, getBottleGlassMat(reagent.bottleType));
  root.add(bodyMesh);

  if (!sharedBottleCollarMat) sharedBottleCollarMat = makeSteelMat(0x94a3b8, 0.4);
  const collarMesh = new THREE.Mesh(geos.collar, sharedBottleCollarMat);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.y = h * 0.85;
  root.add(collarMesh);

  const fillMesh = new THREE.Mesh(
    geos.fill,
    new THREE.MeshStandardMaterial({
      color: reagent.color,
      transparent: true,
      opacity: Math.max(0.48, reagent.opacity),
      roughness: 0.16
    })
  );
  fillMesh.position.y = h * 0.31;
  root.add(fillMesh);

  const capColor =
    reagent.kind === 'acid'
      ? 0xdc2626
      : reagent.kind === 'base'
      ? 0x2563eb
      : reagent.kind === 'oxidizer'
      ? 0xd97706
      : reagent.kind === 'indicator'
      ? 0x0f766e
      : reagent.kind === 'organic'
      ? 0x0369a1
      : 0x18181b;
  const capMesh = new THREE.Mesh(geos.cap, getBottleCapMat(capColor));
  capMesh.position.y = h + 0.01;
  root.add(capMesh);

  if (isDropper) {
    if (!sharedDropperBulbMat) sharedDropperBulbMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), sharedDropperBulbMat);
    bulb.position.y = h + 0.03;
    root.add(bulb);
  }

  const labelTex = createReagentLabelTexture(reagent);
  const labelMesh = new THREE.Mesh(
    geos.label,
    new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.45, side: THREE.DoubleSide })
  );
  labelMesh.position.y = h * 0.38;
  root.add(labelMesh);

  const bottleShadow = addContactShadow(root, r * 1.52, r * 1.52, 0.58);

  const bottle = {
    type: 'bottle',
    reagentId,
    reagent,
    name: reagent.name,
    badge: reagent.formula,
    mesh: root,
    capMesh,
    capHomeY: h + 0.01,
    contactShadow: bottleShadow,
    placedSlot: null,
    getDetails: () =>
      `${reagent.formula} • ${reagent.molarity} M • ρ = ${reagent.density} g/mL\nNominal pH: ${reagent.pH.toFixed(1)} • NFPA: ${reagent.hazard}`,
    getActions: (player) => {
      if (player.heldItem === bottle) return [`[F] Dispense (${player.pourVolume} mL)`, '[E] Place back'];
      return ['[E] Pick up reagent bottle'];
    }
  };
  tagEntity(root, bottle);
  return bottle;
}

export function createFlameTestLoop(position) {
  const root = new THREE.Group();
  root.position.copy(position);

  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.007, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
  );
  handle.rotation.z = Math.PI / 2;
  handle.position.y = 0.008;
  root.add(handle);

  const wire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0012, 0.0012, 0.12, 8),
    makeSteelMat(0xe2e8f0, 0.15)
  );
  wire.rotation.z = Math.PI / 2;
  wire.position.set(0.12, 0.008, 0);
  root.add(wire);

  const loop = new THREE.Mesh(
    new THREE.TorusGeometry(0.006, 0.0012, 6, 14),
    makeSteelMat(0xf8fafc, 0.1)
  );
  loop.position.set(0.184, 0.008, 0);
  root.add(loop);

  const ptLoop = {
    type: 'flameloop',
    name: 'Platinum Flame Test Loop',
    badge: 'FLAME TEST',
    mesh: root,
    dippedSalt: null,
    dippedColor: null,
    placedSlot: null,
    getDetails: () =>
      ptLoop.dippedSalt
        ? `Sample on Loop: ${ptLoop.dippedSalt}\nAim at lit Bunsen Burner & press [F] or [G] for atomic emission!`
        : 'Pick up [E], aim at a salt bottle/vessel & press [F] to coat loop, then test in Bunsen flame!',
    getActions: () => ['[E] Pick up / Place Platinum Loop', '[F] Coat loop / Test in Flame']
  };
  tagEntity(root, ptLoop);
  return ptLoop;
}

export function createBunsenStation(position) {
  const root = new THREE.Group();
  root.position.copy(position);

  const castIron = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.55 });
  const steel = makeSteelMat();
  const brass = makeSteelMat(0xd4a84f, 0.22);

  const standBase = new THREE.Mesh(createRoundedBoxGeo(0.24, 0.018, 0.32, 0.018), castIron);
  standBase.position.y = 0.009;
  standBase.castShadow = true;
  root.add(standBase);
  // 4 rubber leveling feet under cast-iron retort base
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.92 });
  for (const fx of [-0.095, 0.095]) {
    for (const fz of [-0.135, 0.135]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.005, 10), footMat);
      foot.position.set(fx, 0.0025, fz);
      root.add(foot);
    }
  }

  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.52, 12), steel);
  rod.position.set(0, 0.26, -0.11);
  root.add(rod);

  const ringY = 0.22;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.006, 8, 22), steel);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, ringY, 0.01);
  root.add(ring);

  const ringArm = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.12, 8), steel);
  ringArm.rotation.x = Math.PI / 2;
  ringArm.position.set(0, ringY, -0.055);
  root.add(ringArm);

  // Bosshead clamp on stand rod
  const bosshead = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.026, 0.028), castIron);
  bosshead.position.set(0, ringY, -0.11);
  root.add(bosshead);

  const gauze = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.004, 0.15),
    new THREE.MeshStandardMaterial({ map: createWireGauzeTexture(), roughness: 0.65, metalness: 0.45 })
  );
  gauze.position.set(0, ringY + 0.006, 0.01);
  root.add(gauze);

  const gauzeGlowMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const gauzeGlow = new THREE.Mesh(new THREE.CircleGeometry(0.042, 18), gauzeGlowMat);
  gauzeGlow.rotation.x = -Math.PI / 2;
  gauzeGlow.position.set(0, ringY + 0.009, 0.01);
  root.add(gauzeGlow);

  const burnerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.018, 16), castIron);
  burnerBase.position.set(0, 0.026, 0.01);
  root.add(burnerBase);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.12, 14), brass);
  barrel.position.set(0, 0.09, 0.01);
  root.add(barrel);

  // Air-intake collar sleeve + dark air vents + brass knurled gas barb + rubber tubing
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.026, 16), steel);
  collar.position.set(0, 0.048, 0.01);
  root.add(collar);
  const airSlotMat = new THREE.MeshBasicMaterial({ color: 0x050507 });
  for (let a = 0; a < 2; a++) {
    const slot = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.028, 8), airSlotMat);
    slot.rotation.z = Math.PI / 2;
    slot.rotation.y = a * Math.PI * 0.5;
    slot.position.set(0, 0.048, 0.01);
    root.add(slot);
  }
  const brassBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0065, 0.022, 12), brass);
  brassBarb.rotation.z = Math.PI / 2;
  brassBarb.position.set(-0.036, 0.032, 0.01);
  root.add(brassBarb);
  const flameRing = new THREE.Mesh(new THREE.TorusGeometry(0.0102, 0.0018, 8, 18), brass);
  flameRing.rotation.x = Math.PI / 2;
  flameRing.position.set(0, 0.148, 0.01);
  root.add(flameRing);

  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, 0.032, 0.01),
    new THREE.Vector3(-0.12, 0.016, -0.04),
    new THREE.Vector3(-0.18, 0.012, -0.14)
  ]);
  const rubberHose = new THREE.Mesh(
    new THREE.TubeGeometry(hoseCurve, 12, 0.006, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85 })
  );
  root.add(rubberHose);

  const knob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.02, 12),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
  );
  knob.rotation.z = Math.PI / 2;
  knob.position.set(0.035, 0.035, 0.01);
  root.add(knob);

  // Real GLSL SDF Raymarched Volumetric Bunsen Flame (zero sprite-popping from any angle!)
  const rayFlame = createRaymarchedFlame(0.036, 0.145, 0x38bdf8);
  rayFlame.mesh.position.set(0, 0.215, 0.01);
  rayFlame.mesh.visible = false;
  root.add(rayFlame.mesh);

  const flameGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  flameGlow.position.set(0, 0.185, 0.01);
  flameGlow.visible = false;
  root.add(flameGlow);

  addContactShadow(root, 0.18, 0.22, 0.65);

  const flameLight = new THREE.PointLight(0x93c5fd, 0, 1.25, 2.2);
  flameLight.position.set(0, 0.22, 0.01);
  root.add(flameLight);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + ringY + 0.008, position.z + 0.01),
    occupant: null
  };

  const station = {
    type: 'equipment',
    equipKind: 'bunsen',
    name: 'Bunsen Burner & Ring Stand',
    badge: 'HEATING',
    mesh: root,
    isLit: false,
    loopFlameTimer: 0,
    loopFlameColor: 0x38bdf8,
    slot,
    getDetails: () => {
      const occ = slot.occupant ? `${slot.occupant.name} (${slot.occupant.mixture.temperature.toFixed(1)} °C)` : 'No vessel on gauze';
      return `Gas Valve: ${station.isLit ? 'OPEN — FLAME ACTIVE (950 °C)' : 'CLOSED'}\nMounted: ${occ}`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'flameloop') return ['[F] Test Platinum Loop in Flame', '[E] Toggle Gas Valve'];
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place vessel on ring stand'];
      return [`[E] ${station.isLit ? 'Extinguish' : 'Ignite'} Bunsen Burner`];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      station.isLit = !station.isLit;
      rayFlame.mesh.visible = station.isLit;
      flameGlow.visible = station.isLit;
      flameLight.intensity = station.isLit ? 0.45 : 0;
      knob.rotation.x += Math.PI / 2;
      if (station.isLit) {
        labAudio.playIgnite();
        labAudio.setHumLoop('bunsen', true, 320, 'bandpass', 0.024);
        player.unlockAchievement?.('first_flame');
      } else {
        labAudio.setHumLoop('bunsen', false);
        labAudio.playBeep(640);
      }
      player.notify(`Bunsen Burner ${station.isLit ? 'ignited' : 'extinguished'}.`);
    },
    update: (dt, time) => {
      if (station.loopFlameTimer > 0) station.loopFlameTimer -= dt;
      if (station.isLit) {
        const flicker = 0.93 + Math.sin(time * 28) * 0.07 + Math.cos(time * 43) * 0.04;
        rayFlame.update(time);

        let flameHex = 0x38bdf8;
        if (station.loopFlameTimer > 0) flameHex = station.loopFlameColor;
        else if (slot.occupant) {
          slot.occupant.heatReceivedWatts = 520;
          const customFlame = slot.occupant.mixture.getFlameColorHex();
          if (customFlame) flameHex = customFlame;
        }
        rayFlame.setColor(flameHex);
        flameGlow.material.color.setHex(flameHex);
        flameLight.color.setHex(flameHex);
        flameLight.intensity = 1.55 * flicker;
        gauzeGlowMat.opacity = 0.36 * flicker;
      } else {
        gauzeGlowMat.opacity *= 0.92;
      }
    }
  };
  slot.owner = station;
  tagEntity(root, station);
  return { entity: station, slot };
}

export function createHotplate(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.16, 0.18, 0.62);

  const housing = new THREE.Mesh(
    createRoundedBoxGeo(0.24, 0.075, 0.28, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.36, metalness: 0.45 })
  );
  housing.position.y = 0.042;
  housing.castShadow = true;
  root.add(housing);

  const sideVent = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.045),
    new THREE.MeshStandardMaterial({ map: createVentGrilleTexture(), roughness: 0.5 })
  );
  sideVent.rotation.y = Math.PI / 2;
  sideVent.position.set(0.121, 0.042, 0);
  root.add(sideVent);

  // Rubber feet + twin rotary Heat/Stir control knobs
  const footMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.9 });
  for (const [fx, fz] of [[-0.1, -0.11], [0.1, -0.11], [-0.1, 0.11], [0.1, 0.11]]) {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.008, 8), footMat);
    foot.position.set(fx, 0.004, fz);
    root.add(foot);
  }
  const dialMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.3 });
  const dials = [];
  for (const kx of [-0.095, 0.095]) {
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.015, 0.018, 12), dialMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(kx, 0.044, 0.145);
    const pointer = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.02, 0.01), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    pointer.position.set(0, 0.006, -0.008);
    dial.add(pointer);
    root.add(dial);
    dials.push(dial);
  }

  const plateMat = applySlopeMasking(
    new THREE.MeshStandardMaterial({ color: 0xbcc6d1, emissive: 0xff3b00, emissiveIntensity: 0, roughness: 0.72, metalness: 0.04 }),
    { tintHex: 0xa2adb8, strength: 0.14, roughBoost: 0.1, scale: 6.5 }
  );
  const ceramicPlate = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.014, 0.19), plateMat);
  ceramicPlate.position.set(0, 0.086, -0.025);
  root.add(ceramicPlate);

  const heatRingMat = new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true, opacity: 0 });
  const heatRing = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.068, 24), heatRingMat);
  heatRing.rotation.x = -Math.PI / 2;
  heatRing.position.set(0, 0.094, -0.025);
  root.add(heatRing);

  const lcd = createDynamicLcd(300, 110);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.048), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0, 0.046, 0.141);
  root.add(lcdMesh);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.089, position.z - 0.025),
    occupant: null
  };

  const modes = [
    { label: 'STANDBY', rpm: 0, watts: 0, targetC: 22 },
    { label: 'STIR 500 RPM', rpm: 500, watts: 0, targetC: 22 },
    { label: 'STIR + HEAT (85°C)', rpm: 650, watts: 280, targetC: 85 },
    { label: 'MAX BOIL (220°C)', rpm: 800, watts: 560, targetC: 120 }
  ];

  const hotplate = {
    type: 'equipment',
    equipKind: 'hotplate',
    name: 'Magnetic Stirrer / Hotplate',
    badge: 'STIR & HEAT',
    mesh: root,
    modeIdx: 0,
    slot,
    getDetails: () => {
      const m = modes[hotplate.modeIdx];
      const occ = slot.occupant ? `${slot.occupant.name} (${slot.occupant.mixture.temperature.toFixed(1)} °C)` : 'Plate Empty';
      return `Mode: ${m.label}\nOn Plate: ${occ}`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place vessel on hotplate'];
      return ['[E] Cycle Stir / Heat Mode'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      hotplate.modeIdx = (hotplate.modeIdx + 1) % modes.length;
      dials.forEach((d, idx) => { d.rotation.y = (idx === 0 ? 1 : -1) * hotplate.modeIdx * 0.65; });
      labAudio.playBeep(980 + hotplate.modeIdx * 120);
      player.notify(`Hotplate set to: ${modes[hotplate.modeIdx].label}`);
    },
    update: (dt, time) => {
      const m = modes[hotplate.modeIdx];
      const targetGlow = m.watts > 0 ? 0.25 + (m.watts / 560) * 0.55 : 0;
      plateMat.emissiveIntensity += (targetGlow - plateMat.emissiveIntensity) * Math.min(1, dt * 3);
      heatRingMat.opacity += ((m.watts > 0 ? 0.65 : 0) - heatRingMat.opacity) * Math.min(1, dt * 3);

      if (slot.occupant) {
        slot.occupant.heatReceivedWatts = m.watts;
        slot.occupant.stirRpmReceived = m.rpm;
      }

      if (Math.floor(time * 6) !== Math.floor((time - dt) * 6)) {
        const vesselTemp = slot.occupant ? slot.occupant.mixture.temperature : m.targetC;
        lcd.update((ctx, w, h) => {
          ctx.fillStyle = '#071324';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = m.watts > 0 ? '#fb7185' : '#38bdf8';
          ctx.font = 'bold 26px Consolas, monospace';
          ctx.fillText(`TEMP: ${vesselTemp.toFixed(1)} C`, 14, 42);
          ctx.fillStyle = '#34d399';
          ctx.fillText(`STIR: ${m.rpm} RPM`, 14, 86);
        });
      }
    }
  };
  slot.owner = hotplate;
  tagEntity(root, hotplate);
  return { entity: hotplate, slot };
}

export function createAnalyticalBalance(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.18, 0.22, 0.64);

  const body = new THREE.Mesh(
    createRoundedBoxGeo(0.28, 0.08, 0.34, 0.016),
    new THREE.MeshStandardMaterial({ color: 0xbac4ce, roughness: 0.64, metalness: 0.14 })
  );
  body.position.y = 0.04;
  body.castShadow = true;
  root.add(body);

  // Leveling screws under feet + sloped front OLED control console + membrane pad
  for (const [fx, fz] of [[-0.12, -0.15], [0.12, -0.15], [-0.12, 0.15], [0.12, 0.15]]) {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.012, 8), makeSteelMat(0x1e293b));
    screw.position.set(fx, 0.006, fz);
    root.add(screw);
  }
  const bezel = new THREE.Mesh(
    createRoundedBoxGeo(0.26, 0.058, 0.06, 0.009),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.4 })
  );
  bezel.position.set(0, 0.036, 0.175);
  bezel.rotation.x = -0.45;
  root.add(bezel);

  const shieldGlass = getBoroMat();
  const sLeft = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.2, 0.22), shieldGlass);
  sLeft.position.set(-0.11, 0.18, -0.02);
  root.add(sLeft);
  const sRight = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.2, 0.22), shieldGlass);
  sRight.position.set(0.11, 0.18, -0.02);
  root.add(sRight);
  const sBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.008), shieldGlass);
  sBack.position.set(0, 0.18, -0.13);
  root.add(sBack);
  const sTop = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.008, 0.22), shieldGlass);
  sTop.position.set(0, 0.28, -0.02);
  root.add(sTop);

  // Corner aluminum draft-shield rails + front pan guard ring + level bubble
  const railMat = makeSteelMat(0x64748b, 0.35);
  for (const [rx, rz] of [[-0.11, -0.13], [0.11, -0.13], [-0.11, 0.09], [0.11, 0.09]]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.205, 0.012), railMat);
    rail.position.set(rx, 0.18, rz);
    root.add(rail);
  }
  const panRing = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.004, 6, 22), makeSteelMat(0x1e293b));
  panRing.rotation.x = Math.PI / 2;
  panRing.position.set(0, 0.084, -0.02);
  root.add(panRing);

  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.008, 22), makeSteelMat());
  pan.position.set(0, 0.086, -0.02);
  root.add(pan);

  const lcd = createDynamicLcd(320, 110);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.048), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0, 0.052, 0.2);
  lcdMesh.rotation.x = -0.45;
  root.add(lcdMesh);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.09, position.z - 0.02),
    occupant: null
  };

  const balance = {
    type: 'equipment',
    equipKind: 'balance',
    name: 'Digital Analytical Balance (0.001 g)',
    badge: 'MASS',
    mesh: root,
    tareOffset: 0,
    slot,
    getDetails: () => {
      const raw = slot.occupant ? slot.occupant.mixture.totalMassGrams : 0;
      const shown = Math.max(0, raw - balance.tareOffset);
      return `Reading: ${shown.toFixed(3)} g\nSample: ${slot.occupant ? slot.occupant.name : 'Pan Empty'}`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place on weighing pan'];
      return ['[E] Zero / Tare Balance'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        player.unlockAchievement?.('precision_mass');
        return;
      }
      balance.tareOffset = slot.occupant ? slot.occupant.mixture.totalMassGrams : 0;
      labAudio.playBeep(1450);
      player.notify('Analytical Balance tared to 0.000 g.');
    },
    update: (dt, time) => {
      if (Math.floor(time * 6) !== Math.floor((time - dt) * 6)) {
        const raw = slot.occupant ? slot.occupant.mixture.totalMassGrams : 0;
        const val = Math.max(0, raw - balance.tareOffset);
        lcd.update((ctx, w, h) => {
          ctx.fillStyle = '#071c16';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#4ade80';
          ctx.font = 'bold 42px Consolas, monospace';
          ctx.fillText(`${val.toFixed(3)} g`, 18, 62);
          ctx.font = '16px Segoe UI, sans-serif';
          ctx.fillStyle = '#86efac';
          ctx.fillText(slot.occupant ? 'STABLE • ANALYTICAL' : 'READY • PLACE SAMPLE', 18, 94);
        });
      }
    }
  };
  slot.owner = balance;
  tagEntity(root, balance);
  return { entity: balance, slot };
}

export function createPhMeter(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.15, 0.15, 0.6);

  const consoleBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.11, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
  );
  consoleBox.position.set(-0.08, 0.055, 0);
  consoleBox.castShadow = true;
  root.add(consoleBox);

  const lcd = createDynamicLcd(280, 140);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.075), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(-0.08, 0.065, 0.091);
  root.add(lcdMesh);

  const stage = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.014, 20), makeSteelMat(0x475569));
  stage.position.set(0.11, 0.007, 0);
  root.add(stage);

  const armPost = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.32, 10), makeSteelMat());
  armPost.position.set(0.04, 0.16, -0.05);
  root.add(armPost);

  const probeArm = new THREE.Group();
  probeArm.position.set(0.04, 0.28, -0.05);
  const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.014), makeSteelMat());
  armBar.position.set(0.04, 0, 0.025);
  probeArm.add(armBar);
  const probeBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.17, 10),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25 })
  );
  probeBody.position.set(0.07, -0.08, 0.05);
  probeArm.add(probeBody);

  const glassTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.007, 8, 8),
    getThickGlassMat()
  );
  glassTip.position.set(0.07, -0.168, 0.05);
  probeArm.add(glassTip);
  root.add(probeArm);

  // Flexible BNC Electrode Cable
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.08, 0.07, -0.08),
    new THREE.Vector3(-0.02, 0.22, -0.12),
    new THREE.Vector3(0.11, 0.29, 0.0)
  ]);
  const cableMesh = new THREE.Mesh(
    new THREE.TubeGeometry(cableCurve, 12, 0.0035, 6, false),
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.8 })
  );
  root.add(cableMesh);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x + 0.11, position.y + 0.014, position.z),
    occupant: null
  };

  const meter = {
    type: 'equipment',
    equipKind: 'phmeter',
    name: 'Digital pH / mV Meter',
    badge: 'ELECTRODE',
    mesh: root,
    probeDipped: false,
    slot,
    getDetails: () => {
      if (!slot.occupant) return 'Place a beaker/flask on the pH stage to measure.';
      const ph = slot.occupant.mixture.pH;
      const mv = (7.0 - ph) * 59.16;
      return `Live pH: ${ph.toFixed(2)}  (${mv >= 0 ? '+' : ''}${mv.toFixed(1)} mV)\nTemp: ${slot.occupant.mixture.temperature.toFixed(1)} °C`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place vessel on pH stage'];
      return ['[E] Dip / Raise Glass Electrode'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        meter.probeDipped = true;
        return;
      }
      meter.probeDipped = !meter.probeDipped;
      labAudio.playBeep(1180);
      if (meter.probeDipped && slot.occupant) {
        player.notify(`pH Probe reading: pH ${slot.occupant.mixture.pH.toFixed(2)}`);
      }
    },
    update: (dt, time) => {
      const targetY = meter.probeDipped && slot.occupant ? 0.21 : 0.285;
      probeArm.position.y += (targetY - probeArm.position.y) * Math.min(1, dt * 8);

      if (Math.floor(time * 6) !== Math.floor((time - dt) * 6)) {
        const hasSample = slot.occupant && slot.occupant.mixture.totalVolumeMl > 1;
        const ph = hasSample ? slot.occupant.mixture.pH : 7.0;
        const mv = hasSample ? (7.0 - ph) * 59.16 : 0;
        lcd.update((ctx, w, h) => {
          ctx.fillStyle = '#08182b';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = ph < 6.5 ? '#fb7185' : ph > 7.5 ? '#60a5fa' : '#34d399';
          ctx.font = 'bold 46px Consolas, monospace';
          ctx.fillText(hasSample ? `pH ${ph.toFixed(2)}` : 'pH --.--', 16, 62);
          ctx.fillStyle = '#cbd5e1';
          ctx.font = '20px Consolas, monospace';
          ctx.fillText(`${mv >= 0 ? '+' : ''}${mv.toFixed(1)} mV`, 18, 108);
        });
      }
    }
  };
  slot.owner = meter;
  tagEntity(root, meter);
  return { entity: meter, slot };
}

export function createConductivityMeter(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.19, 0.14, 0.6);

  const box = new THREE.Mesh(
    createRoundedBoxGeo(0.2, 0.1, 0.18, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.35 })
  );
  box.position.set(-0.07, 0.05, 0);
  box.castShadow = true;
  root.add(box);

  const lcd = createDynamicLcd(280, 140);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.075), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(-0.07, 0.062, 0.091);
  root.add(lcdMesh);

  const stage = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.068, 0.014, 22), makeSteelMat(0x475569));
  stage.position.set(0.12, 0.007, 0);
  root.add(stage);

  // Articulated stainless electrode stand + twin-ring Pt conductivity probe + BNC cord
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.32, 10), makeSteelMat());
  post.position.set(0.05, 0.16, -0.05);
  root.add(post);

  const condArm = new THREE.Group();
  condArm.position.set(0.05, 0.275, -0.05);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.014), makeSteelMat());
  bar.position.set(0.04, 0, 0.025);
  condArm.add(bar);
  const cell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.007, 0.16, 10),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25 })
  );
  cell.position.set(0.07, -0.08, 0.05);
  condArm.add(cell);
  const ptTip = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 10), makeSteelMat(0xe2e8f0));
  ptTip.position.set(0.07, -0.165, 0.05);
  condArm.add(ptTip);
  root.add(condArm);

  const cord = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.07, 0.07, -0.08),
        new THREE.Vector3(-0.01, 0.21, -0.12),
        new THREE.Vector3(0.12, 0.285, 0)
      ]),
      10,
      0.0035,
      6,
      false
    ),
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
  );
  root.add(cord);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x + 0.12, position.y + 0.014, position.z),
    occupant: null
  };

  function computeConductivity(mix) {
    if (!mix || mix.totalVolumeMl < 1) return 0;
    let ions = 0;
    for (const [id, vol] of Object.entries(mix.components)) {
      const r = REAGENTS[id];
      if (!r) { ions += vol * 0.45; continue; }
      if (r.kind === 'acid' || r.kind === 'base') ions += vol * r.molarity * (r.strength || 1) * 0.35;
      else if (r.kind === 'salt') ions += vol * r.molarity * 0.42;
    }
    return Math.min(240, (ions / mix.totalVolumeMl) * 85);
  }

  const cond = {
    type: 'equipment',
    equipKind: 'conductivity',
    name: 'Digital Conductivity / TDS Meter',
    badge: 'ELECTROLYTE',
    mesh: root,
    slot,
    getDetails: () => {
      if (!slot.occupant) return 'Place a solution to measure ionic conductivity (mS/cm).';
      const ms = computeConductivity(slot.occupant.mixture);
      return `Conductivity: ${ms.toFixed(2)} mS/cm\nTDS: ${(ms * 640).toFixed(0)} ppm`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place sample on conductivity stage'];
      return ['[E] Measure Conductivity'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      if (slot.occupant) {
        const ms = computeConductivity(slot.occupant.mixture);
        labAudio.playBeep(1360);
        player.notify(`Conductivity: ${ms.toFixed(2)} mS/cm (${ms > 20 ? 'Strong Electrolyte' : ms > 2 ? 'Weak Electrolyte' : 'Non-Electrolyte'})`);
      }
    },
    update: (dt, time) => {
      if (Math.floor(time * 5) !== Math.floor((time - dt) * 5)) {
        const ms = slot.occupant ? computeConductivity(slot.occupant.mixture) : 0;
        lcd.update((ctx, w, h) => {
          ctx.fillStyle = '#091526';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 34px Consolas, monospace';
          ctx.fillText(`${ms.toFixed(2)} mS/cm`, 16, 62);
          ctx.fillStyle = '#93c5fd';
          ctx.font = '18px Consolas, monospace';
          ctx.fillText(`TDS: ${(ms * 640).toFixed(0)} ppm`, 16, 108);
        });
      }
    }
  };
  slot.owner = cond;
  tagEntity(root, cond);
  return { entity: cond, slot };
}

export function createSpectrophotometer(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.24, 0.22, 0.66);

  const chassis = new THREE.Mesh(
    createRoundedBoxGeo(0.46, 0.15, 0.34, 0.022),
    new THREE.MeshStandardMaterial({ color: 0xb8c2cc, roughness: 0.64, metalness: 0.14 })
  );
  chassis.position.y = 0.075;
  chassis.castShadow = true;
  root.add(chassis);

  // Dark brushed aluminum trim & front instrument keypad strip
  const frontPad = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.065),
    new THREE.MeshStandardMaterial({
      map: createInstrumentFaceplateTexture('ALCHEMIA UV-1900i', 'DUAL-BEAM SPECTROPHOTOMETER', '#38bdf8', ['SCAN', 'ZERO', 'LAMP'])
    })
  );
  frontPad.position.set(0, 0.058, 0.171);
  root.add(frontPad);

  const hoodCover = new THREE.Mesh(
    createRoundedBoxGeo(0.21, 0.042, 0.26, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.5 })
  );
  hoodCover.position.set(-0.09, 0.165, -0.02);
  root.add(hoodCover);

  const bayDeck = new THREE.Mesh(
    createRoundedBoxGeo(0.14, 0.015, 0.14, 0.008),
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.55 })
  );
  bayDeck.position.set(-0.09, 0.186, 0);
  root.add(bayDeck);

  const opticalRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.052, 0.004, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  opticalRing.rotation.x = Math.PI / 2;
  opticalRing.position.set(-0.09, 0.195, 0);
  root.add(opticalRing);

  const lcdBezel = new THREE.Mesh(
    createRoundedBoxGeo(0.22, 0.125, 0.024, 0.01),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  lcdBezel.position.set(0.1, 0.175, 0.04);
  lcdBezel.rotation.x = -Math.PI / 3.2;
  root.add(lcdBezel);

  const lcd = createDynamicLcd(360, 200);
  // Pre-populate vibrant boot-ready rainbow spectrum UI so screen is never blank!
  lcd.update((ctx, w, h) => {
    ctx.fillStyle = '#040b16';
    ctx.fillRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(25, 0, w - 20, 0);
    grad.addColorStop(0, '#6366f1');
    grad.addColorStop(0.28, '#38bdf8');
    grad.addColorStop(0.52, '#22c55e');
    grad.addColorStop(0.75, '#eab308');
    grad.addColorStop(1, '#ef4444');
    ctx.fillStyle = grad;
    ctx.fillRect(25, h - 22, w - 45, 8);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 25; x <= w - 20; x += 5) {
      const y = h - 36 - Math.exp(-Math.pow((x - 190) / 48, 2)) * 80;
      if (x === 25) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 16px Consolas, monospace';
    ctx.fillText('UV-VIS READY • LOAD SAMPLE [E]', 22, 26);
  });
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.105), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0.1, 0.189, 0.049);
  lcdMesh.rotation.x = -Math.PI / 3.2;
  root.add(lcdMesh);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x - 0.09, position.y + 0.194, position.z),
    occupant: null
  };

  const spec = {
    type: 'equipment',
    equipKind: 'spectro',
    name: 'UV-Vis Spectrophotometer',
    badge: 'OPTICS 380–750nm',
    mesh: root,
    lastScanPeak: null,
    slot,
    getDetails: () => {
      if (!slot.occupant) return 'Place a filled sample vessel on the optical bay and press [E] to scan.';
      return `Sample: ${slot.occupant.name}\n${spec.lastScanPeak ? `Peak λ_max: ${spec.lastScanPeak} nm` : 'Press [E] to run wavelength scan'}`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Load sample onto optical bay'];
      return ['[E] Run UV-Vis Absorbance Scan'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      if (!slot.occupant || slot.occupant.mixture.totalVolumeMl < 1) {
        player.notify('Place a filled sample vessel on the Spectrophotometer first.', 'warn');
        return;
      }
      const mix = slot.occupant.mixture;
      const comps = mix.components || {};
      const bands = [];
      if ((comps.KMnO4 || 0) > 0.2) bands.push([525, 1.35, 22], [546, 1.25, 24]);
      if ((comps.FeSCNComplex || 0) > 0.2) bands.push([462, 1.45, 36]);
      if ((comps.CuNH3Complex || 0) > 0.2) bands.push([612, 1.38, 44]);
      if ((comps.CuSO4 || 0) > 0.5 || (comps.CuCl2 || 0) > 0.5) bands.push([710, 0.95, 58]);
      if ((comps.CrO5Blue || 0) > 0.2) bands.push([582, 1.42, 34]);
      if ((comps.CoCl2 || 0) > 0.2) bands.push([512, 0.92, 30]);
      if ((comps.CoCl4Complex || 0) > 0.2) bands.push([665, 1.36, 36]);
      if ((comps.BrownRingComplex || 0) > 0.2) bands.push([452, 1.4, 42]);
      if ((comps.LuminolGlow || 0) > 0.2) bands.push([425, 1.5, 28]);
      if ((comps.NiSO4 || 0) > 0.4) bands.push([395, 0.85, 32], [655, 0.65, 42]);
      if (bands.length === 0) {
        const c = mix.color;
        const rAbs = 1 - c.r;
        const gAbs = 1 - c.g;
        const bAbs = 1 - c.b;
        const fallbackNm = rAbs >= gAbs && rAbs >= bAbs ? 635 : gAbs >= rAbs && gAbs >= bAbs ? 530 : 435;
        bands.push([fallbackNm, Math.min(1.6, 0.35 + mix.opacity * 1.2), 46]);
      }

      let peakNm = bands[0][0];
      let peakAbs = 0;
      for (const [nm, amp] of bands) {
        if (amp > peakAbs) { peakAbs = amp; peakNm = nm; }
      }
      spec.lastScanPeak = peakNm;

      lcd.update((ctx, w, h) => {
        ctx.fillStyle = '#040b16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1e3a5f';
        ctx.lineWidth = 1;
        for (let gx = 30; gx < w; gx += 50) {
          ctx.beginPath();
          ctx.moveTo(gx, 16);
          ctx.lineTo(gx, h - 28);
          ctx.stroke();
        }
        const grad = ctx.createLinearGradient(25, 0, w - 15, 0);
        grad.addColorStop(0, '#6366f1');
        grad.addColorStop(0.28, '#38bdf8');
        grad.addColorStop(0.52, '#22c55e');
        grad.addColorStop(0.75, '#eab308');
        grad.addColorStop(1, '#ef4444');
        ctx.fillStyle = grad;
        ctx.fillRect(25, h - 22, w - 40, 7);

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 25; x <= w - 15; x += 4) {
          const nm = 380 + ((x - 25) / (w - 40)) * 370;
          let abs = 0;
          for (const [bnm, bamp, bwid] of bands) {
            const d = (nm - bnm) / bwid;
            abs += Math.exp(-d * d) * bamp;
          }
          abs = Math.min(1.85, abs);
          const y = h - 32 - abs * 74;
          if (x === 25) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 16px Consolas, monospace';
        ctx.fillText(`λ_max=${peakNm}nm | A=${peakAbs.toFixed(2)} | BEER-LAMBERT`, 18, 22);
      });
      labAudio.playBeep(1560);
      player.unlockAchievement?.('spectro_scan');
      player.notify(`UV-Vis Scan Complete: Peak absorbance at λ = ${peakNm} nm`);
    },
    update: () => {}
  };
  slot.owner = spec;
  tagEntity(root, spec);
  return { entity: spec, slot };
}

export function createCentrifuge(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.19, 0.19, 0.64);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.16, 0.17, 22),
    new THREE.MeshStandardMaterial({ color: 0xb6c0cb, roughness: 0.68, metalness: 0.14 })
  );
  base.position.y = 0.085;
  base.castShadow = true;
  root.add(base);

  const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.03, 12), makeSteelMat(0x334155));
  rotor.position.y = 0.175;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const well = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.034, 8),
      new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.6 })
    );
    well.position.set(Math.cos(a) * 0.068, 0.004, Math.sin(a) * 0.068);
    rotor.add(well);
    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.006, 0.04, 8),
      getThickGlassMat()
    );
    tube.position.set(Math.cos(a) * 0.068, 0.022, Math.sin(a) * 0.068);
    rotor.add(tube);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.006, 8),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
    );
    cap.position.set(Math.cos(a) * 0.068, 0.044, Math.sin(a) * 0.068);
    rotor.add(cap);
  }
  root.add(rotor);

  // Angled front centrifuge OLED speed panel + textured membrane readout
  const centPanel = new THREE.Mesh(
    createRoundedBoxGeo(0.18, 0.068, 0.04, 0.008),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  centPanel.position.set(0, 0.06, 0.145);
  centPanel.rotation.x = -0.35;
  root.add(centPanel);
  const centLcd = createDynamicLcd(240, 84);
  centLcd.update((ctx, w, h) => {
    ctx.fillStyle = '#041224';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px Consolas, monospace';
    ctx.fillText('6000 RPM', 14, 38);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '14px Consolas, monospace';
    ctx.fillText('ROTOR LOCKED • READY', 14, 66);
  });
  const centScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.048),
    new THREE.MeshBasicMaterial({ map: centLcd.texture })
  );
  centScreen.position.set(0, 0.064, 0.166);
  centScreen.rotation.x = -0.35;
  root.add(centScreen);

  const centLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const centLed = new THREE.Mesh(new THREE.TorusGeometry(0.146, 0.003, 6, 28), centLedMat);
  centLed.rotation.x = Math.PI / 2;
  centLed.position.y = 0.172;
  root.add(centLed);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.175, -0.14);
  // Crisp low-profile beveled centrifuge rotor safety cover + rubber gasket seal + latch
  const domePts = [
    new THREE.Vector2(0.146, 0),
    new THREE.Vector2(0.146, 0.028),
    new THREE.Vector2(0.125, 0.056),
    new THREE.Vector2(0.068, 0.068),
    new THREE.Vector2(0.001, 0.07)
  ];
  const lid = new THREE.Mesh(
    new THREE.LatheGeometry(domePts, 28),
    new THREE.MeshPhysicalMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.72,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 0.85,
      side: THREE.DoubleSide
    })
  );
  lid.position.set(0, 0, 0.14);
  lidPivot.add(lid);
  const lidGasket = new THREE.Mesh(
    new THREE.TorusGeometry(0.144, 0.005, 8, 28),
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
  );
  lidGasket.rotation.x = Math.PI / 2;
  lidGasket.position.set(0, 0.002, 0.14);
  lidPivot.add(lidGasket);
  const hinge = new THREE.Mesh(
    createRoundedBoxGeo(0.058, 0.022, 0.026, 0.004),
    makeSteelMat(0x475569, 0.35)
  );
  hinge.position.set(0, 0, 0);
  lidPivot.add(hinge);
  const latch = new THREE.Mesh(
    createRoundedBoxGeo(0.044, 0.016, 0.02, 0.003),
    new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.28, metalness: 0.85 })
  );
  latch.position.set(0, 0.012, 0.285);
  lidPivot.add(latch);
  lidPivot.rotation.x = -Math.PI * 0.44;
  root.add(lidPivot);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.185, position.z),
    occupant: null
  };

  const cent = {
    type: 'equipment',
    equipKind: 'centrifuge',
    name: 'Benchtop Centrifuge (6,000 RPM)',
    badge: 'SEPARATION',
    mesh: root,
    spinning: false,
    spinTimer: 0,
    slot,
    getDetails: () =>
      `Status: ${cent.spinning ? `SPINNING 6,000 RPM (${cent.spinTimer.toFixed(1)}s)` : 'IDLE'}\nSample: ${slot.occupant ? slot.occupant.name : 'Rotor Empty'}`,
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Load tube/vessel into rotor'];
      return ['[E] Start / Stop Centrifuge'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      if (!slot.occupant) {
        player.notify('Load a sample vessel into the centrifuge first.', 'warn');
        return;
      }
      cent.spinning = !cent.spinning;
      cent.spinTimer = cent.spinning ? 4.0 : 0;
      labAudio.playBeep(cent.spinning ? 1320 : 720);
      if (cent.spinning) {
        player.unlockAchievement?.('centrifuge_spin');
        player.notify('Centrifuge spinning up to 6,000 RPM...');
      }
    },
    update: (dt) => {
      const targetLidRot = cent.spinning ? 0 : -Math.PI * 0.45;
      lidPivot.rotation.x += (targetLidRot - lidPivot.rotation.x) * Math.min(1, dt * 10);
      if (cent.spinning) {
        rotor.rotation.y += dt * 32;
        if (slot.occupant) slot.occupant.mesh.rotation.y += dt * 32;
        cent.spinTimer -= dt;
        if (cent.spinTimer <= 0) {
          cent.spinning = false;
          if (slot.occupant) {
            slot.occupant.mixture.centrifuged = true;
            for (const p of slot.occupant.mixture.precipitates) p.settledRatio = 1.0;
            slot.occupant.mixture.recomputeVisuals();
            slot.occupant.updateVisuals();
          }
          labAudio.playBeep(1640);
        }
      }
    }
  };
  slot.owner = cent;
  tagEntity(root, cent);
  return { entity: cent, slot };
}

export function createVortexMixer(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.12, 0.12, 0.58);

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.095, 0.11, 20),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.38, metalness: 0.35 })
  );
  body.position.y = 0.055;
  body.castShadow = true;
  root.add(body);

  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.032, 0.025, 18),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.55 })
  );
  cup.position.y = 0.12;
  root.add(cup);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.128, position.z),
    occupant: null
  };

  const vortex = {
    type: 'equipment',
    equipKind: 'vortex',
    name: 'Vortex Orbital Mixer (2,800 RPM)',
    badge: 'MIXING',
    mesh: root,
    active: false,
    slot,
    getDetails: () => `Status: ${vortex.active ? 'MIXING 2,800 RPM' : 'STANDBY'}\nSample: ${slot.occupant ? slot.occupant.name : 'Empty'}`,
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place tube/vessel on cup'];
      return ['[E] Toggle Vortex Mixing'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        vortex.active = true;
        return;
      }
      vortex.active = !vortex.active;
      labAudio.playBeep(vortex.active ? 1420 : 680);
      player.notify(`Vortex Mixer ${vortex.active ? 'started (2,800 RPM)' : 'stopped'}.`);
    },
    update: (dt, time) => {
      if (vortex.active) {
        cup.position.x = Math.cos(time * 55) * 0.005;
        cup.position.z = Math.sin(time * 55) * 0.005;
        if (slot.occupant) {
          slot.occupant.stirRpmReceived = 1800;
          slot.occupant.mesh.position.x = slot.worldPos.x + cup.position.x;
          slot.occupant.mesh.position.z = slot.worldPos.z + cup.position.z;
        }
      } else {
        cup.position.x = 0;
        cup.position.z = 0;
        if (slot.occupant) {
          slot.occupant.mesh.position.x = slot.worldPos.x;
          slot.occupant.mesh.position.z = slot.worldPos.z;
        }
      }
    }
  };
  slot.owner = vortex;
  tagEntity(root, vortex);
  return { entity: vortex, slot };
}

export function createTitrationStand(position, titrantId = 'NaOH', onReaction = null) {
  const root = new THREE.Group();
  root.position.copy(position);
  const titrant = REAGENTS[titrantId] || REAGENTS.NaOH;

  const whiteBase = new THREE.Mesh(
    createRoundedBoxGeo(0.24, 0.02, 0.28, 0.012),
    applySlopeMasking(
      new THREE.MeshStandardMaterial({ color: 0xb6c0cb, roughness: 0.72, metalness: 0.08 }),
      { tintHex: 0x9aa6b2, strength: 0.15, roughBoost: 0.1, scale: 5.5 }
    )
  );
  whiteBase.position.y = 0.01;
  whiteBase.castShadow = true;
  root.add(whiteBase);

  // Ceramic high-contrast endpoint detection tile + PTFE pad
  const whiteTile = new THREE.Mesh(
    createRoundedBoxGeo(0.16, 0.006, 0.16, 0.008),
    new THREE.MeshStandardMaterial({ color: 0xc5ced7, roughness: 0.68, metalness: 0.02 })
  );
  whiteTile.position.set(0, 0.022, 0.01);
  root.add(whiteTile);

  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.68, 10), makeSteelMat());
  rod.position.set(0, 0.35, -0.1);
  root.add(rod);

  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.11), makeSteelMat(0x475569));
  clamp.position.set(0, 0.48, -0.045);
  root.add(clamp);

  // Double-jaw butterfly burette clamp prongs + top funnel flare
  for (const jx of [-0.016, 0.016]) {
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.022, 0.026), makeSteelMat(0x94a3b8));
    jaw.position.set(jx, 0.48, 0.01);
    root.add(jaw);
  }

  const buretteTube = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.46, 14), getBoroMat());
  buretteTube.position.set(0, 0.44, 0.01);
  root.add(buretteTube);

  const funnelTop = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.01, 0.024, 14, 1, true), getBoroMat());
  funnelTop.position.set(0, 0.68, 0.01);
  root.add(funnelTop);

  // Anchor liquid scale cleanly at the bottom stopcock valve (y = 0.23) so level drains downward!
  const liquidAnchor = new THREE.Group();
  liquidAnchor.position.set(0, 0.235, 0.01);
  const titrantLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0075, 0.0075, 0.4, 12),
    new THREE.MeshStandardMaterial({ color: titrant.color, transparent: true, opacity: Math.max(0.55, titrant.opacity) })
  );
  titrantLiquid.position.y = 0.2;
  liquidAnchor.add(titrantLiquid);
  root.add(liquidAnchor);

  const stopcock = new THREE.Mesh(
    new THREE.BoxGeometry(0.038, 0.012, 0.012),
    new THREE.MeshStandardMaterial({ color: titrantId === 'KMnO4' ? 0x7e22ce : 0x0284c7, roughness: 0.3 })
  );
  stopcock.position.set(0, 0.22, 0.01);
  root.add(stopcock);

  const tipNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.0022, 0.032, 10), getThickGlassMat());
  tipNozzle.position.set(0, 0.195, 0.01);
  root.add(tipNozzle);

  const droplet = new THREE.Mesh(
    new THREE.SphereGeometry(0.0048, 8, 8),
    new THREE.MeshBasicMaterial({ color: titrant.color })
  );
  droplet.position.set(0, 0.17, 0.01);
  droplet.visible = false;
  root.add(droplet);

  addContactShadow(root, 0.16, 0.19, 0.62);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.022, position.z + 0.01),
    occupant: null
  };

  const burette = {
    type: 'equipment',
    equipKind: 'burette',
    name: `Titration Burette (${titrant.formula})`,
    badge: 'TITRATION',
    mesh: root,
    remainingMl: 50.0,
    dispensedMl: 0.0,
    curvePoints: [],
    dropAnim: 0,
    slot,
    getDetails: () => {
      const curveStr = burette.curvePoints.length
        ? `\nCurve (${burette.curvePoints.length} pts): ${burette.curvePoints.slice(-4).map((p) => `${p.vol.toFixed(1)}mL→pH ${p.ph.toFixed(1)}`).join(' | ')}`
        : '';
      return `Titrant: ${titrant.name} (${burette.remainingMl.toFixed(2)} mL left • ΔV = ${burette.dispensedMl.toFixed(2)} mL)\nFlask Below: ${slot.occupant ? `${slot.occupant.name} (pH ${slot.occupant.mixture.pH.toFixed(2)})` : 'Place flask on white tile'}${curveStr}`;
    },
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place flask under burette'];
      return [`[E] Drip 2.0 mL ${titrant.formula}`, `[F] Micro-Drip 0.25 mL`, '[R] Refill Burette'];
    },
    _doDrip: (player, vol) => {
      if (burette.remainingMl < vol) {
        burette.remainingMl = 50.0;
        burette.dispensedMl = 0.0;
        burette.curvePoints = [];
        player.notify(`Refilled 50.0 mL Burette with ${titrant.formula}.`);
        return;
      }
      burette.remainingMl -= vol;
      burette.dispensedMl += vol;
      burette.dropAnim = 0.25;
      stopcock.rotation.y += Math.PI / 2;
      labAudio.playPour();
      if (slot.occupant) {
        slot.occupant.mixture.addReagent(titrantId, vol, 22.0, onReaction);
        slot.occupant.updateVisuals();
        burette.curvePoints.push({ vol: burette.dispensedMl, ph: slot.occupant.mixture.pH });
        if (burette.curvePoints.length > 36) burette.curvePoints.shift();
        player.notify(`+${vol.toFixed(2)} mL ${titrant.formula} (Total ${burette.dispensedMl.toFixed(2)} mL) → pH ${slot.occupant.mixture.pH.toFixed(2)}`);
      } else {
        player.notify(`Dripped ${vol.toFixed(2)} mL ${titrant.formula} onto titration plate.`, 'warn');
      }
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      burette._doDrip(player, 2.0);
    },
    dripPrecision: (player) => {
      burette._doDrip(player, 0.25);
    },
    update: (dt, _time, _onRxn, vfxSystem) => {
      liquidAnchor.scale.y = Math.max(0.02, burette.remainingMl / 50);
      if (burette.dropAnim > 0) {
        const prev = burette.dropAnim;
        burette.dropAnim -= dt;
        droplet.visible = true;
        const p = 1 - burette.dropAnim / 0.25;
        droplet.position.y = 0.18 - p * 0.11;
        if (prev > 0.04 && burette.dropAnim <= 0.04 && vfxSystem && slot.occupant) {
          vfxSystem.trigger('splash', slot.worldPos.clone().add(new THREE.Vector3(0, 0.06, 0)), titrant.color, 4);
        }
      } else {
        droplet.visible = false;
      }
    }
  };
  slot.owner = burette;
  tagEntity(root, burette);
  return { entity: burette, slot };
}

export function createSmartGlasses(position) {
  const root = new THREE.Group();
  root.position.copy(position);

  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.22, metalness: 0.85 });
  const accentMat = makeSteelMat(0x38bdf8, 0.2);
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.42,
    roughness: 0.04,
    clearcoat: 1.0,
    envMapIntensity: 2.0
  });

  // Curved wrap-around optical holographic visor shield + browbar
  const shield = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.032, 20, 1, true, -Math.PI * 0.34, Math.PI * 0.68),
    lensMat
  );
  shield.position.set(0, 0.024, -0.014);
  root.add(shield);

  const brow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.008, 20, 1, true, -Math.PI * 0.36, Math.PI * 0.72),
    frameMat
  );
  brow.position.set(0, 0.042, -0.014);
  root.add(brow);

  for (const sx of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.032), accentMat);
    pod.position.set(sx * 0.068, 0.032, 0.01);
    root.add(pod);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.009, 0.125), frameMat);
    arm.position.set(sx * 0.068, 0.032, -0.055);
    root.add(arm);
  }

  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.0045, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  led.position.set(0.071, 0.035, 0.024);
  root.add(led);

  const glasses = {
    type: 'smartglasses',
    name: 'Northwind AI Smart Glasses',
    badge: 'AR VISOR',
    mesh: root,
    getDetails: () =>
      'Wearable Sci-Fi AR Lab Assistant Glasses\nProjects live 3D holographic waypoints, telemetry, reaction previews & step guidance.',
    getActions: () => ['[E] Put On AI Smart Glasses'],
    interact: (player) => {
      player.wearSmartGlasses(glasses);
    }
  };
  tagEntity(root, glasses);
  return glasses;
}

export function createMeltingPointApparatus(position) {
  const root = new THREE.Group();
  root.position.copy(position);

  const body = new THREE.Mesh(
    createRoundedBoxGeo(0.24, 0.12, 0.24, 0.012),
    new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.38, metalness: 0.38 })
  );
  body.position.y = 0.06;
  body.castShadow = true;
  root.add(body);

  const mpFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.036),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('MELT-PT // 400°C', 'CAPILLARY OPTICAL BLOCK', '#f97316', ['RAMP', 'HOLD', 'READ']) })
  );
  mpFace.position.set(0, 0.022, 0.121);
  root.add(mpFace);

  const block = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.022, 24), makeSteelMat(0x475569));
  block.position.set(0, 0.128, -0.02);
  root.add(block);
  const heaterGlow = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.004, 8, 24), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
  heaterGlow.rotation.x = Math.PI / 2;
  heaterGlow.position.set(0, 0.139, -0.02);
  root.add(heaterGlow);

  const lcd = createDynamicLcd(300, 120);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.055), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0, 0.075, 0.121);
  root.add(lcdMesh);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.14, position.z - 0.02),
    occupant: null
  };

  const mp = {
    type: 'equipment',
    equipKind: 'melting',
    name: 'Digital Thermal / Boiling Analyzer',
    badge: 'THERMAL',
    mesh: root,
    heating: false,
    slot,
    getDetails: () =>
      `Heating Ramp: ${mp.heating ? 'ACTIVE (150 W)' : 'STANDBY'}\nSample: ${slot.occupant ? `${slot.occupant.name} (${slot.occupant.mixture.temperature.toFixed(1)} °C)` : 'Empty'}`,
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place sample on thermal block'];
      return ['[E] Toggle Thermal Ramp'];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      mp.heating = !mp.heating;
      labAudio.playBeep(mp.heating ? 1240 : 660);
      player.notify(`Thermal Analyzer ${mp.heating ? 'ramping temperature' : 'stopped'}.`);
    },
    update: (dt, time) => {
      if (mp.heating && slot.occupant) slot.occupant.heatReceivedWatts = 340;
      if (Math.floor(time * 5) !== Math.floor((time - dt) * 5)) {
        const t = slot.occupant ? slot.occupant.mixture.temperature : 22.0;
        lcd.update((ctx, w, h) => {
          ctx.fillStyle = '#091018';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = mp.heating ? '#f59e0b' : '#38bdf8';
          ctx.font = 'bold 34px Consolas, monospace';
          ctx.fillText(`${t.toFixed(1)} °C`, 20, 56);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '16px Segoe UI, sans-serif';
          ctx.fillText(mp.heating ? 'RAMPING • THERMAL' : 'IDLE • READY', 20, 96);
        });
      }
    }
  };
  slot.owner = mp;
  tagEntity(root, mp);
  return { entity: mp, slot };
}

export function createMysteryStation(position, onDispenseMystery) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.18, 0.16, 0.62);

  const box = new THREE.Mesh(
    createRoundedBoxGeo(0.28, 0.14, 0.24, 0.014),
    new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.32, metalness: 0.52 })
  );
  box.position.y = 0.07;
  box.castShadow = true;
  root.add(box);

  const trim = new THREE.Mesh(
    createRoundedBoxGeo(0.284, 0.016, 0.244, 0.004),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.28 })
  );
  trim.position.y = 0.142;
  root.add(trim);

  const mystFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.042),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('UNKNOWN-ID // QUAL', 'SALT & ANION ASSAY', '#ef4444', ['SAMPLE', 'VERIFY', 'HINT']) })
  );
  mystFace.position.set(0, 0.098, 0.121);
  root.add(mystFace);

  const lcd = createDynamicLcd(300, 120);
  lcd.update((ctx, w, h) => {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 24px Consolas, monospace';
    ctx.fillText('JEE UNKNOWN [?]', 20, 46);
    ctx.fillStyle = '#f4f4f5';
    ctx.font = '16px Segoe UI, sans-serif';
    ctx.fillText('PRESS [E] TO DISPENSE', 20, 88);
  });

  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.08), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0, 0.075, 0.122);
  root.add(lcdMesh);

  const station = {
    type: 'equipment',
    equipKind: 'mystery',
    name: 'JEE Unknown Salt Generator [?]',
    badge: 'CHALLENGE',
    mesh: root,
    getDetails: () =>
      'Generates a blind Unknown Salt sample in a clean beaker.\nTest it with reagents, Flame Loop & pH meter, then submit your answer in Lab Book [L]!',
    getActions: () => ['[E] Generate Blind Mystery Salt Beaker'],
    interact: (player) => {
      labAudio.playBeep(1520);
      if (onDispenseMystery) onDispenseMystery(player);
    },
    update: () => {}
  };
  tagEntity(root, station);
  return station;
}

export function createTestTubeRack(position, count = 3) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.14, 0.06, 0.52);

  const deckMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.35, metalness: 0.65 });
  const steel = makeSteelMat(0xcbd5e1, 0.25);
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.5 });
  const pitch = count === 3 ? 0.07 : 0.08;
  const w = Math.max(0.18, count * pitch + 0.05);

  // Rounded anodized lower base plate + recessed rubber seat pads + snap slots
  const base = new THREE.Mesh(createRoundedBoxGeo(w, 0.012, 0.07, 0.008), deckMat);
  base.position.y = 0.006;
  root.add(base);

  // Front & back upper rails flanking open circular tube holder collars (tubes sit INSIDE open rings!)
  for (const rz of [-0.025, 0.025]) {
    const rail = new THREE.Mesh(createRoundedBoxGeo(w, 0.008, 0.016, 0.004), deckMat);
    rail.position.set(0, 0.095, rz);
    root.add(rail);
  }
  const slots = [];
  const startX = -((count - 1) * pitch) / 2;
  for (let i = 0; i < count; i++) {
    const hx = startX + i * pitch;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.0032, 8, 20), steel);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(hx, 0.095, 0);
    root.add(collar);

    const cup = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.0028, 6, 16), rubberMat);
    cup.rotation.x = Math.PI / 2;
    cup.position.set(hx, 0.013, 0);
    root.add(cup);
    slots.push({
      owner: null,
      worldPos: new THREE.Vector3(position.x + hx, position.y + 0.012, position.z),
      occupant: null
    });
  }

  for (const sx of [-w / 2 + 0.012, w / 2 - 0.012]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.092, 10), steel);
    post.position.set(sx, 0.052, 0);
    root.add(post);
  }

  const rack = {
    type: 'equipment',
    equipKind: 'rack',
    name: `Test Tube Holder Rack (${count}-Slot)`,
    badge: 'GLASSWARE RACK',
    mesh: root,
    slots,
    getDetails: () => `Capacity: ${slots.filter((s) => s.occupant).length} / ${count} test tubes seated cleanly.\nHold a Test Tube & press [E] to rack it safely!`,
    getActions: (player) =>
      player.heldItem?.kind === 'testtube' ? ['[E] Snap Test Tube into Rack Ring'] : ['Hold a Test Tube & press [E] to store'],
    interact: (player) => {
      const free = slots.find((s) => !s.occupant);
      if (player.heldItem?.kind === 'testtube' && free) {
        player.placeHeldInSlot(free);
      } else {
        player.notify(free ? 'Hold a Test Tube to snap it into an open rack ring.' : 'Test Tube Rack is currently full.', 'warn');
      }
    }
  };
  slots.forEach((s) => { s.owner = rack; });
  tagEntity(root, rack);
  root.userData.rackEntity = rack;
  return root;
}

export function createCryoChiller(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.17, 0.18, 0.62);

  const chassis = new THREE.Mesh(
    createRoundedBoxGeo(0.26, 0.09, 0.28, 0.012),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.55 })
  );
  chassis.position.y = 0.045;
  chassis.castShadow = true;
  root.add(chassis);
  const cryoVent = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.055),
    new THREE.MeshStandardMaterial({ map: createVentGrilleTexture(), roughness: 0.5, metalness: 0.4 })
  );
  cryoVent.rotation.y = Math.PI / 2;
  cryoVent.position.set(0.131, 0.045, 0);
  root.add(cryoVent);
  const cryoFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.042),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('CRYO-BATH // -20°C', 'PELTIER CHILLER', '#38bdf8', ['COOL', 'SET']) })
  );
  cryoFace.position.set(0, 0.045, 0.141);
  root.add(cryoFace);

  const wellMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x0284c7,
    emissiveIntensity: 0.15,
    roughness: 0.18,
    metalness: 0.4
  });
  const chillPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.092, 0.018, 22), wellMat);
  chillPlate.position.set(0, 0.096, -0.02);
  root.add(chillPlate);

  const frostRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.092, 0.006, 8, 24),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.85 })
  );
  frostRing.rotation.x = Math.PI / 2;
  frostRing.position.set(0, 0.095, -0.02);
  root.add(frostRing);

  const lcd = createDynamicLcd(280, 110);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.052), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0, 0.048, 0.141);
  root.add(lcdMesh);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x, position.y + 0.105, position.z - 0.02),
    occupant: null
  };

  const chiller = {
    type: 'equipment',
    equipKind: 'chiller',
    name: 'Peltier Cryo Ice-Bath Chiller (-2 °C)',
    badge: 'CRYOGENIC',
    mesh: root,
    active: false,
    slot,
    getDetails: () =>
      `Cryo Stage: ${chiller.active ? 'COOLING (-2 °C Active)' : 'STANDBY'}\nVessel: ${slot.occupant ? `${slot.occupant.name} (${slot.occupant.mixture.temperature.toFixed(1)} °C)` : 'Empty'}`,
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place vessel on cryo stage'];
      return [`[E] ${chiller.active ? 'Disable' : 'Activate'} Cryo Chiller (-2 °C)`];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        chiller.active = true;
        return;
      }
      chiller.active = !chiller.active;
      labAudio.playBeep(chiller.active ? 1080 : 620);
      player.notify(`Peltier Cryo Chiller ${chiller.active ? 'cooling to -2 °C' : 'on standby'}.`);
    },
    update: (dt, time) => {
      wellMat.emissiveIntensity += ((chiller.active ? 0.55 : 0.05) - wellMat.emissiveIntensity) * Math.min(1, dt * 4);
      if (chiller.active && slot.occupant) {
        slot.occupant.heatReceivedWatts = -460;
      }
      if (Math.floor(time * 5) !== Math.floor((time - dt) * 5)) {
        const t = slot.occupant ? slot.occupant.mixture.temperature : 22.0;
        lcd.update((ctx, w, h) => {
          ctx.fillStyle = '#041322';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = chiller.active ? '#38bdf8' : '#94a3b8';
          ctx.font = 'bold 34px Consolas, monospace';
          ctx.fillText(`${t.toFixed(1)} °C`, 18, 54);
          ctx.font = '15px Segoe UI, sans-serif';
          ctx.fillText(chiller.active ? 'CRYO ACTIVE • -2.0 °C' : 'STANDBY • CHILLER', 18, 92);
        });
      }
    }
  };
  slot.owner = chiller;
  tagEntity(root, chiller);
  return { entity: chiller, slot };
}

export function createVacuumFilter(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.14, 0.14, 0.58);

  const stand = new THREE.Mesh(
    createRoundedBoxGeo(0.22, 0.02, 0.22, 0.012),
    new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.45, metalness: 0.4 })
  );
  stand.position.y = 0.01;
  root.add(stand);

  // Heavy Erlenmeyer Side-Arm Filter Flask
  const flaskPts = [
    new THREE.Vector2(0.001, 0.02),
    new THREE.Vector2(0.058, 0.022),
    new THREE.Vector2(0.058, 0.04),
    new THREE.Vector2(0.022, 0.135),
    new THREE.Vector2(0.022, 0.175)
  ];
  const flask = new THREE.Mesh(new THREE.LatheGeometry(flaskPts, 24), getBoroMat());
  root.add(flask);

  const sideArm = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.04, 8), getBoroMat());
  sideArm.rotation.z = Math.PI / 2;
  sideArm.position.set(0.04, 0.145, 0);
  root.add(sideArm);

  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.06, 0.145, 0),
    new THREE.Vector3(0.11, 0.09, -0.04),
    new THREE.Vector3(0.12, 0.02, -0.08)
  ]);
  const vacHose = new THREE.Mesh(
    new THREE.TubeGeometry(hoseCurve, 10, 0.0055, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
  );
  root.add(vacHose);

  // Porcelain Buchner Funnel + Filter Paper Disk
  const funnelCone = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.014, 0.055, 20), getPorcelainMat());
  funnelCone.position.set(0, 0.205, 0);
  root.add(funnelCone);

  const filterDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 0.003, 18),
    new THREE.MeshStandardMaterial({ color: 0xc2cbd4, roughness: 0.92 })
  );
  filterDisk.position.set(0, 0.233, 0);
  root.add(filterDisk);

  const filterStation = {
    type: 'equipment',
    equipKind: 'filter',
    name: 'Büchner Vacuum Filtration Unit',
    badge: 'FILTRATION',
    mesh: root,
    getDetails: () =>
      'Separates insoluble crystals & precipitates from aqueous filtrate.\nAim while holding a vessel containing precipitate and press [E] to filter!',
    getActions: (player) =>
      player.heldItem?.type === 'vessel' ? ['[E] Vacuum Filter Held Suspension'] : ['Hold a vessel with precipitate & press [E]'],
    interact: (player) => {
      if (player.heldItem?.type !== 'vessel') {
        player.notify('Hold a beaker/flask with precipitate and press [E] to vacuum-filter.', 'warn');
        return;
      }
      const mix = player.heldItem.mixture;
      if (mix.precipitates.length === 0) {
        player.notify('No precipitate present in vessel to filter.', 'warn');
        return;
      }
      const cakes = mix.precipitates.map((p) => `${p.formula} (${p.grams.toFixed(2)} g)`).join(', ');
      filterDisk.material.color.setHex(mix.precipitates[0].color);
      mix.precipitates = [];
      mix.recomputeVisuals();
      player.heldItem.updateVisuals();
      player.updateHeldHud();
      labAudio.playPour();
      player.notify(`Vacuum filtered clear! Collected solid cake on filter: ${cakes}`, 'rxn');
    },
    update: () => {}
  };
  tagEntity(root, filterStation);
  return filterStation;
}

export function createMicroscope(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.14, 0.18, 0.62);

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xbac4ce, roughness: 0.62, metalness: 0.12 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.45 });
  const steel = makeSteelMat(0xcbd5e1, 0.18);

  // Heavy beveled optical base + curved arm + coaxial knurled focus drums
  const base = new THREE.Mesh(createRoundedBoxGeo(0.19, 0.038, 0.25, 0.014), bodyMat);
  base.position.y = 0.019;
  base.castShadow = true;
  root.add(base);

  const basePad = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.008, 0.22), darkMat);
  basePad.position.y = 0.004;
  root.add(basePad);

  const spine = new THREE.Mesh(createRoundedBoxGeo(0.056, 0.26, 0.075, 0.012), bodyMat);
  spine.position.set(0, 0.15, -0.08);
  spine.castShadow = true;
  root.add(spine);

  const upperNeck = new THREE.Mesh(createRoundedBoxGeo(0.058, 0.055, 0.14, 0.01), bodyMat);
  upperNeck.position.set(0, 0.27, -0.03);
  root.add(upperNeck);

  for (const fx of [-0.04, 0.04]) {
    const coarseKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.018, 18), darkMat);
    coarseKnob.rotation.z = Math.PI / 2;
    coarseKnob.position.set(fx, 0.11, -0.07);
    root.add(coarseKnob);
    const fineKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.026, 16), steel);
    fineKnob.rotation.z = Math.PI / 2;
    fineKnob.position.set(fx * 1.15, 0.11, -0.07);
    root.add(fineKnob);
  }

  const turretCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.018, 20), darkMat);
  turretCollar.position.set(0, 0.235, 0.02);
  root.add(turretCollar);

  const scopeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.028),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('OPTICS // 1000X', 'TRINOCULAR LAB', '#38bdf8', ['LED', 'SCAN']) })
  );
  scopeFace.position.set(0, 0.02, 0.126);
  root.add(scopeFace);

  const topHead = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.06, 0.13), bodyMat);
  topHead.position.set(0, 0.275, -0.02);
  root.add(topHead);

  // Dual tilted binocular eyepieces
  for (const ex of [-0.018, 0.018]) {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.085, 10), darkMat);
    tube.rotation.x = Math.PI / 3.8;
    tube.position.set(ex, 0.315, 0.06);
    root.add(tube);
  }

  // Revolving turret + 3 objectives + specimen X-Y stage + condenser LED light
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.018, 14), steel);
  turret.position.set(0, 0.238, 0.01);
  root.add(turret);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const obj = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.005, 0.042, 8), steel);
    obj.position.set(Math.cos(a) * 0.015, 0.212, 0.01 + Math.sin(a) * 0.015);
    root.add(obj);
  }

  const stage = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.13), darkMat);
  stage.position.set(0, 0.128, 0.005);
  root.add(stage);

  const condGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.006, 14),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  condGlow.position.set(0, 0.038, 0.005);
  root.add(condGlow);

  for (const fx of [-0.036, 0.036]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 12), darkMat);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(fx, 0.095, -0.08);
    root.add(knob);
  }

  // Accompanying Digital Microscopy Display Monitor beside scope
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.04), darkMat);
  monStand.position.set(0.22, 0.08, -0.04);
  root.add(monStand);
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.018), darkMat);
  monFrame.position.set(0.22, 0.19, -0.03);
  root.add(monFrame);
  const lcd = createDynamicLcd(300, 200);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.14), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0.22, 0.19, -0.019);
  root.add(lcdMesh);

  const renderSlide = (title = 'OPTICAL IDLE • 400×', colorHex = '#38bdf8', crystals = 12) => {
    lcd.update((ctx, w, h) => {
      ctx.fillStyle = '#030c18';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(56,189,248,0.22)';
      ctx.beginPath();
      ctx.arc(w / 2, h / 2 + 8, 68, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < crystals; i++) {
        const cx = 75 + ((i * 53) % 150);
        const cy = 50 + ((i * 37) % 100);
        ctx.fillStyle = colorHex;
        ctx.fillRect(cx, cy, 8, 18);
      }
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 14px Consolas, monospace';
      ctx.fillText(title, 12, 20);
    });
  };
  renderSlide();

  const scope = {
    type: 'equipment',
    equipKind: 'microscope',
    name: 'Digital Trinocular Microscope (1000×)',
    badge: 'MICROSCOPY',
    mesh: root,
    lastSample: 'Ready (No slide)',
    getDetails: () => `Magnification: 1000× Oil Immersion\nLast Scan: ${scope.lastSample}\nHold a vessel with crystals/precipitate & press [E] to image!`,
    getActions: (player) =>
      player.heldItem?.type === 'vessel' ? ['[E] Image Held Sample Crystal Morphology'] : ['[E] Scan Stage Calibration Slide'],
    interact: (player) => {
      labAudio.playScanLock();
      if (player.heldItem?.type === 'vessel') {
        const p = player.heldItem.mixture.precipitates[0];
        const hex = p ? `#${p.color.toString(16).padStart(6, '0')}` : '#38bdf8';
        scope.lastSample = p ? `${p.formula} Crystals (${p.grams.toFixed(2)}g)` : `${player.heldItem.name} Solution`;
        renderSlide(`LIVE 1000×: ${p ? p.formula : 'AQUEOUS'}`, hex, p ? 24 : 6);
        player.notify(`Microscope 1000× Imaging: ${scope.lastSample}`, 'rxn');
      } else {
        scope.lastSample = 'Grid Micrometer Calibrated';
        renderSlide('CALIBRATED • 10 µm/DIV', '#34d399', 16);
        player.notify('Digital Microscope calibrated (1000× Plan Apochromat).');
      }
    },
    update: () => {}
  };
  tagEntity(root, scope);
  return scope;
}

export function createHplcStack(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.25, 0.22, 0.68);

  const chassisMat = new THREE.MeshStandardMaterial({ color: 0xbac4ce, roughness: 0.64, metalness: 0.12 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.48 });
  const moduleTitles = [
    ['PUMP-A // BINARY', '240 BAR • 1.2 mL/min'],
    ['AUTOSAMPLER', '96-VIAL CAROUSEL'],
    ['COLUMN OVEN', '40.0 °C • C18 RP'],
    ['UV-PDA + MS', '254 nm / TIC SCAN']
  ];

  // 4 beveled stacked analytical HPLC / GC modules with faceplate telemetry & side cooling vents
  for (let m = 0; m < 4; m++) {
    const mod = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.1, 0.36, 0.012), chassisMat);
    mod.position.y = 0.052 + m * 0.106;
    mod.castShadow = true;
    root.add(mod);
    const door = new THREE.Mesh(createRoundedBoxGeo(0.386, 0.082, 0.016, 0.005), trimMat);
    door.position.set(0, 0.052 + m * 0.106, 0.18);
    root.add(door);
    const facePlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 0.056),
      new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture(moduleTitles[m][0], moduleTitles[m][1], '#38bdf8', ['RUN', 'PURGE']) })
    );
    facePlate.position.set(-0.095, 0.052 + m * 0.106, 0.189);
    root.add(facePlate);
    const vent = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 0.068),
      new THREE.MeshStandardMaterial({ map: createVentGrilleTexture(), roughness: 0.5, metalness: 0.4 })
    );
    vent.rotation.y = Math.PI / 2;
    vent.position.set(0.211, 0.052 + m * 0.106, 0);
    root.add(vent);
  }

  // Stainless steel capillary fluidic line linking modules on left side
  const capPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.44, 10), makeSteelMat(0xe2e8f0, 0.15));
  capPipe.position.set(-0.18, 0.25, 0.186);
  root.add(capPipe);

  // Solvent Reservoir Tray on top with 3 amber/clear mobile-phase bottles
  const tray = new THREE.Mesh(createRoundedBoxGeo(0.4, 0.022, 0.32, 0.006), trimMat);
  tray.position.y = 0.435;
  root.add(tray);
  for (let b = 0; b < 3; b++) {
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.12, 16), getBottleGlassMat(b === 1 ? 'amber' : 'clear'));
    bot.position.set(-0.11 + b * 0.11, 0.505, 0);
    root.add(bot);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.018, 12), new THREE.MeshStandardMaterial({ color: b === 0 ? 0x0284c7 : 0xdc2626, roughness: 0.3 }));
    cap.position.set(-0.11 + b * 0.11, 0.574, 0);
    root.add(cap);
  }

  const lcd = createDynamicLcd(340, 140);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.072), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0.095, 0.265, 0.192);
  root.add(lcdMesh);

  const drawChromatogram = (title = 'HPLC READY • 1.2 mL/min', peaks = [0.4, 0.2]) => {
    lcd.update((ctx, w, h) => {
      ctx.fillStyle = '#040d18';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 14; x < w - 14; x += 3) {
        let y = h - 22;
        peaks.forEach((pk, idx) => {
          const cx = 70 + idx * 72;
          const d = (x - cx) / 14;
          y -= Math.exp(-d * d) * (pk * 85);
        });
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 15px Consolas, monospace';
      ctx.fillText(title, 12, 22);
    });
  };
  drawChromatogram();

  const hplc = {
    type: 'equipment',
    equipKind: 'hplc',
    name: 'HPLC–MS Analytical Chromatograph Stack',
    badge: 'CHROMATOGRAPHY',
    mesh: root,
    getDetails: () => 'Dual-Pump High-Performance Liquid Chromatograph\nHold a sample vessel and press [E] to run a multi-component separation!',
    getActions: (player) =>
      player.heldItem?.type === 'vessel' ? ['[E] Inject Sample into HPLC–MS'] : ['[E] Run Baseline Purge'],
    interact: (player) => {
      labAudio.playBeep(1480);
      if (player.heldItem?.type === 'vessel') {
        const comps = Object.keys(player.heldItem.mixture.components);
        const heights = comps.slice(0, 4).map((_, i) => 0.35 + ((i * 37) % 55) / 100);
        drawChromatogram(`INJECT: ${comps.length} SPECIES`, heights.length ? heights : [0.25]);
        player.notify(`HPLC Chromatogram: Resolved ${comps.length} chemical components (${comps.join(', ') || 'Blank'}).`, 'rxn');
      } else {
        drawChromatogram('PURGE OK • 240 BAR', [0.15]);
        player.notify('HPLC Pump Pressure 240 bar — Column equilibrated.');
      }
    },
    update: () => {}
  };
  tagEntity(root, hplc);
  return hplc;
}

export function createIncubator(position) {
  const root = new THREE.Group();
  root.position.copy(position);

  const shellMat = new THREE.MeshStandardMaterial({ color: 0xb8c2cc, roughness: 0.62, metalness: 0.28 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 });

  // Chamber beveled outer shell with glazed window front, stainless door handle & gasket frame
  const back = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.56, 0.04, 0.01), shellMat);
  back.position.set(0, 0.28, -0.18);
  root.add(back);
  for (const sx of [-0.22, 0.22]) {
    const side = new THREE.Mesh(createRoundedBoxGeo(0.03, 0.56, 0.4, 0.01), shellMat);
    side.position.set(sx, 0.28, 0);
    root.add(side);
  }
  const incVent = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.36),
    new THREE.MeshStandardMaterial({ map: createVentGrilleTexture(), roughness: 0.48, metalness: 0.45 })
  );
  incVent.rotation.y = Math.PI / 2;
  incVent.position.set(0.236, 0.28, 0);
  root.add(incVent);

  const top = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.1, 0.4, 0.012), darkMat);
  top.position.set(0, 0.52, 0);
  root.add(top);
  const bot = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.04, 0.4, 0.01), shellMat);
  bot.position.set(0, 0.02, 0);
  root.add(bot);

  const incFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.065),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('CO2 INCUBATOR', 'HEPA / WATER-JACKET', '#38bdf8', ['TEMP', 'CO2']) })
  );
  incFace.position.set(-0.115, 0.52, 0.202);
  root.add(incFace);

  const innerGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.42),
    new THREE.MeshBasicMaterial({ color: 0x0c4a6e, transparent: true, opacity: 0.72 })
  );
  innerGlow.position.set(0, 0.25, -0.15);
  root.add(innerGlow);

  for (const sy of [0.14, 0.26, 0.38]) {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.008, 0.32), makeSteelMat());
    rack.position.set(0, sy, 0);
    root.add(rack);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.014, 16), getThickGlassMat());
    dish.position.set(-0.08 + (sy * 1.4 % 0.16), sy + 0.012, 0.02);
    root.add(dish);
  }

  const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.42, 0.015), getBoroMat());
  glassDoor.position.set(0, 0.25, 0.19);
  root.add(glassDoor);
  const doorHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 12), makeSteelMat(0xe2e8f0, 0.12));
  doorHandle.position.set(0.175, 0.25, 0.212);
  root.add(doorHandle);

  const lcd = createDynamicLcd(280, 90);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.065), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  lcdMesh.position.set(0.105, 0.52, 0.205);
  root.add(lcdMesh);

  const inc = {
    type: 'equipment',
    equipKind: 'incubator',
    name: 'CO₂ Thermal Incubator (37 °C)',
    badge: 'INCUBATOR',
    mesh: root,
    highTemp: false,
    updateLcd() {
      lcd.update((ctx, w, h) => {
        ctx.fillStyle = '#041222';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 28px Consolas, monospace';
        ctx.fillText(inc.highTemp ? '55.0 °C • KINETIC' : '37.0 °C • 5% CO₂', 14, 54);
      });
    },
    getDetails: () => `Chamber: ${inc.highTemp ? '55.0 °C Kinetics Mode' : '37.0 °C / 5.0% CO₂'}\nMaintains precision uniform thermal environment.`,
    getActions: () => ['[E] Toggle 37 °C / 55 °C Incubation'],
    interact: (player) => {
      inc.highTemp = !inc.highTemp;
      inc.updateLcd();
      labAudio.playBeep(1120);
      player.notify(`CO₂ Incubator set to ${inc.highTemp ? '55.0 °C Kinetic Mode' : '37.0 °C Standard Mode'}.`);
    },
    update: () => {}
  };
  inc.updateLcd();
  tagEntity(root, inc);
  return inc;
}

export function createAutoclave(position) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.28, 0.26, 0.7);

  const steel = makeSteelMat(0xd1d5db, 0.24);
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 });

  const cabinet = new THREE.Mesh(createRoundedBoxGeo(0.48, 0.56, 0.45, 0.018), steel);
  cabinet.position.y = 0.28;
  cabinet.castShadow = true;
  root.add(cabinet);

  // Dark upper fascia panel + stainless side vents + top steam purge valve
  const fascia = new THREE.Mesh(createRoundedBoxGeo(0.45, 0.1, 0.02, 0.006), darkMat);
  fascia.position.set(0, 0.48, 0.222);
  root.add(fascia);
  const autoFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.072),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('AUTOCLAVE // 121°C', '15 PSI SATURATED STEAM', '#38bdf8', ['STERILIZE', 'EXHAUST', 'DRY']) })
  );
  autoFace.position.set(-0.075, 0.48, 0.233);
  root.add(autoFace);
  const sideVent = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.34),
    new THREE.MeshStandardMaterial({ map: createVentGrilleTexture(), roughness: 0.5, metalness: 0.45 })
  );
  sideVent.rotation.y = Math.PI / 2;
  sideVent.position.set(0.241, 0.27, 0);
  root.add(sideVent);
  const steamValve = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.045, 16), makeSteelMat(0x94a3b8));
  steamValve.position.set(-0.14, 0.58, -0.06);
  root.add(steamValve);

  // Recessed stainless chamber throat ring
  const chamberRing = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.016, 12, 32), darkMat);
  chamberRing.position.set(0, 0.24, 0.222);
  root.add(chamberRing);

  // Heavy hinged cam-lock chamber door with chrome radial handwheel & spokes
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.2, 0.24, 0.23);
  const door = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.036, 28), makeSteelMat(0x94a3b8, 0.18));
  door.rotation.x = Math.PI / 2;
  door.position.set(0.2, 0, 0);
  doorPivot.add(door);
  const doorBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.04, 24), steel);
  doorBadge.rotation.x = Math.PI / 2;
  doorBadge.position.set(0.2, 0, 0.004);
  doorPivot.add(doorBadge);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.009, 10, 22), darkMat);
  wheel.position.set(0.2, 0, 0.034);
  doorPivot.add(wheel);
  for (let sp = 0; sp < 3; sp++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.01, 0.01), makeSteelMat(0xe2e8f0));
    spoke.rotation.z = (sp * Math.PI) / 3;
    spoke.position.set(0.2, 0, 0.034);
    doorPivot.add(spoke);
  }
  root.add(doorPivot);

  // Analog Pressure Gauge on top-right fascia
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.022, 18), makeSteelMat(0xe2e8f0));
  gauge.rotation.x = Math.PI / 2;
  gauge.position.set(0.14, 0.48, 0.228);
  root.add(gauge);
  const gaugeDial = new THREE.Mesh(
    new THREE.CircleGeometry(0.032, 18),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('15 PSI', 'OK', '#22c55e', []) })
  );
  gaugeDial.position.set(0.14, 0.48, 0.241);
  root.add(gaugeDial);

  const auto = {
    type: 'equipment',
    equipKind: 'autoclave',
    name: 'Steam Sterilization Autoclave (121 °C)',
    badge: 'STERILIZER',
    mesh: root,
    running: false,
    timer: 0,
    getDetails: () => `Chamber: ${auto.running ? `121 °C • 15 PSI (${auto.timer.toFixed(1)}s)` : 'STANDBY — Ready'}\nPress [E] to sterilize held vessel or purge steam!`,
    getActions: () => ['[E] Run 121 °C Steam Sterilization'],
    interact: (player) => {
      auto.running = true;
      auto.timer = 3.2;
      labAudio.playIgnite();
      if (player.heldItem?.mixture) {
        player.heldItem.mixture.temperature = 98.0;
        player.heldItem.updateVisuals();
      }
      player.notify('Autoclave sealed: Injecting 121 °C saturated steam at 15 PSI...', 'rxn');
    },
    update: (dt, _t, _r, vfxSystem) => {
      const targetAngle = auto.running ? 0 : -Math.PI * 0.32;
      doorPivot.rotation.y += (targetAngle - doorPivot.rotation.y) * Math.min(1, dt * 8);
      if (auto.running) {
        auto.timer -= dt;
        if (auto.timer <= 0) {
          auto.running = false;
          labAudio.playFizz();
          if (vfxSystem) {
            const wp = new THREE.Vector3();
            root.getWorldPosition(wp);
            wp.y += 0.36;
            vfxSystem.trigger('vaporPlume', wp, 0xf8fafc, 1);
          }
        }
      }
    }
  };
  tagEntity(root, auto);
  return auto;
}

export function createDistillationRig(position, onReaction = null) {
  const root = new THREE.Group();
  root.position.copy(position);
  addContactShadow(root, 0.25, 0.16, 0.65);

  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.45 });
  const steel = makeSteelMat();

  // Anodized Aluminum Heating Mantle + glowing ceramic heater bowl
  const mantle = new THREE.Mesh(createRoundedBoxGeo(0.2, 0.11, 0.2, 0.016), darkMat);
  mantle.position.set(-0.14, 0.055, 0);
  mantle.castShadow = true;
  root.add(mantle);

  const mantleFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.044),
    new THREE.MeshBasicMaterial({ map: createInstrumentFaceplateTexture('DISTILL // 78.3°C', 'LIEBIG CONDENSER RIG', '#f97316', ['REFLUX', 'DISTILL']) })
  );
  mantleFace.position.set(-0.14, 0.055, 0.101);
  root.add(mantleFace);

  const heaterGlowMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.12 });
  const heaterCup = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.05, 0.03, 20), heaterGlowMat);
  heaterCup.position.set(-0.14, 0.12, 0);
  root.add(heaterCup);

  // 500 mL Glass Round-Bottom Boiling Flask + Distillation Head
  const rbPts = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.058, 0.038),
    new THREE.Vector2(0.064, 0.088),
    new THREE.Vector2(0.022, 0.13),
    new THREE.Vector2(0.022, 0.21)
  ];
  const boilingFlask = new THREE.Mesh(new THREE.LatheGeometry(rbPts, 24), getBoroMat());
  boilingFlask.position.set(-0.14, 0.12, 0);
  root.add(boilingFlask);

  const boilLiquidMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55, roughness: 0.15 });
  const boilLiquid = new THREE.Mesh(new THREE.SphereGeometry(0.054, 18, 12, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), boilLiquidMat);
  boilLiquid.position.set(-0.14, 0.185, 0);
  root.add(boilLiquid);

  // Support Retort Rod & Clamp
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.44, 10), steel);
  rod.position.set(0.04, 0.22, -0.07);
  root.add(rod);

  // Diagonal Water-Cooled Liebig Condenser + Coolant Jacket + Silicon Tubing
  const condGroup = new THREE.Group();
  condGroup.position.set(-0.01, 0.275, 0);
  condGroup.rotation.z = -Math.PI / 6.5;
  const innerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.29, 12), getThickGlassMat());
  innerTube.rotation.z = Math.PI / 2;
  condGroup.add(innerTube);
  const jacket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.22, 16),
    new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.38, roughness: 0.05, clearcoat: 1 })
  );
  jacket.rotation.z = Math.PI / 2;
  condGroup.add(jacket);
  for (const bx of [-0.085, 0.085]) {
    const barb = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.024, 8), steel);
    barb.position.set(bx, 0.024, 0);
    condGroup.add(barb);
  }
  root.add(condGroup);

  // Distillate Drop + Receiving Stage
  const recvBase = new THREE.Mesh(createRoundedBoxGeo(0.14, 0.016, 0.14, 0.01), darkMat);
  recvBase.position.set(0.16, 0.008, 0);
  root.add(recvBase);

  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 8), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
  drop.position.set(0.14, 0.19, 0);
  drop.visible = false;
  root.add(drop);

  const slot = {
    owner: null,
    worldPos: new THREE.Vector3(position.x + 0.16, position.y + 0.018, position.z),
    occupant: null
  };

  const rig = {
    type: 'equipment',
    equipKind: 'distill',
    name: 'Liebig Reflux & Fractional Distillation Rig',
    badge: 'DISTILLATION',
    mesh: root,
    running: false,
    timer: 0,
    slot,
    getDetails: () =>
      `Condenser Coolant: FLOWING (14 °C) | Status: ${rig.running ? `DISTILLING (${rig.timer.toFixed(1)}s left)` : 'STANDBY'}\nLoad an Ethanol/Acetic Acid mixture or place a receiving flask [E].`,
    getActions: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) return ['[E] Place Receiving Flask under Condenser'];
      return [`[E] ${rig.running ? 'Stop' : 'Run'} 78 °C Reflux / Distillation Cycle`];
    },
    interact: (player) => {
      if (player.heldItem?.type === 'vessel' && !slot.occupant) {
        player.placeHeldInSlot(slot);
        return;
      }
      rig.running = !rig.running;
      if (rig.running) {
        rig.timer = 4.5;
        labAudio.playIgnite();
        player.notify('Heating Mantle Active (78.3 °C): Vapor condensing down Liebig jacket...', 'rxn');
      } else {
        labAudio.playBeep(640);
      }
    },
    update: (dt, time, _rxn, vfxSystem) => {
      heaterGlowMat.opacity += ((rig.running ? 0.72 : 0.08) - heaterGlowMat.opacity) * Math.min(1, dt * 6);
      if (rig.running) {
        rig.timer -= dt;
        drop.visible = true;
        drop.position.y = 0.21 - ((time * 2.4) % 1) * 0.12;
        if (rig.timer <= 0) {
          rig.running = false;
          drop.visible = false;
          labAudio.playPour();
          if (slot.occupant) {
            const m = slot.occupant.mixture;
            const esterSrc = m.has('Ethanol', 1) || m.has('CH3COOH', 1);
            m.addReagent('Ethanol', 18, 52, onReaction);
            m.lastEquation = esterSrc
              ? 'CH₃COOH + C₂H₅OH —[Liebig Reflux, 78°C]→ CH₃COOC₂H₅ (Pure Distillate) + H₂O'
              : 'Ethanol Fractional Distillation (78.3 °C Azeotrope Collected)';
            slot.occupant.updateVisuals();
            if (onReaction) onReaction(`Distillate Collected: ${m.lastEquation}`, 'rxn', null, m.lastEquation);
          }
          if (vfxSystem) {
            const wp = new THREE.Vector3();
            root.getWorldPosition(wp);
            wp.y += 0.28;
            vfxSystem.trigger('vaporPlume', wp, 0xe0f2fe, 1);
          }
        }
      } else {
        drop.visible = false;
      }
    }
  };
  slot.owner = rig;
  tagEntity(root, rig);
  return { entity: rig, slot };
}

export function createThermocoupleProbe(position) {
  const root = new THREE.Group();
  root.position.copy(position);

  const grip = new THREE.Mesh(
    createRoundedBoxGeo(0.03, 0.022, 0.11, 0.006),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42 })
  );
  grip.position.set(0, 0.011, 0);
  root.add(grip);

  const lcd = createDynamicLcd(200, 90);
  lcd.update((ctx, w, h) => {
    ctx.fillStyle = '#041222';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px Consolas, monospace';
    ctx.fillText('22.0 °C', 18, 56);
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.024, 0.045), new THREE.MeshBasicMaterial({ map: lcd.texture }));
  screen.rotation.x = -Math.PI / 2;
  screen.position.set(0, 0.023, -0.015);
  root.add(screen);

  const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0012, 0.14, 8), makeSteelMat(0xe2e8f0, 0.12));
  needle.rotation.x = Math.PI / 2;
  needle.position.set(0, 0.011, -0.12);
  root.add(needle);

  const probe = {
    type: 'thermocouple',
    name: 'K-Type Digital Thermocouple & Stir Probe',
    badge: 'TEMP PROBE',
    mesh: root,
    lastTemp: 22.0,
    placedSlot: null,
    measureVessel(v, player) {
      const t = v.mixture.temperature;
      probe.lastTemp = t;
      v.stirRpmReceived = 550;
      v.mixture.evaluateReactions(player.onReaction);
      v.mixture.recomputeVisuals();
      v.updateVisuals();
      lcd.update((ctx, w, h) => {
        ctx.fillStyle = '#041222';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = t > 65 ? '#f97316' : t < 10 ? '#38bdf8' : '#34d399';
        ctx.font = 'bold 34px Consolas, monospace';
        ctx.fillText(`${t.toFixed(1)} °C`, 16, 56);
      });
      labAudio.playBeep(1340);
      player.notify(`Thermocouple Probe Stir & Read (${v.name}): ${t.toFixed(1)} °C • pH ${v.mixture.pH.toFixed(2)}`);
    },
    getDetails: () => `Range: -50 °C to +1200 °C (±0.1 °C)\nLast Reading: ${probe.lastTemp.toFixed(1)} °C\nPick up [E], then aim at any vessel & press [F] to stir & measure temperature!`,
    getActions: () => ['[E] Pick up / Place Thermocouple', '[F] Stir & Measure Vessel Temp']
  };
  tagEntity(root, probe);
  return probe;
}
