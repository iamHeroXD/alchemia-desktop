import * as THREE from 'three';

function makeFlameTexture(size = 128) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  // Layered wispy flickering flame tongues
  const tongues = [
    [0.5, 0.62, 0.34, 0.95, 0.6, 1.0],
    [0.42, 0.56, 0.24, 0.72, 0.45, 0.9],
    [0.58, 0.58, 0.23, 0.68, 0.44, 0.85]
  ];
  for (const [cx, cy, r, a, sx, sy] of tongues) {
    ctx.save();
    ctx.translate(cx * size, cy * size);
    ctx.scale(sx, sy);
    const g = ctx.createRadialGradient(0, 0, size * 0.02, 0, -size * 0.06, r * size);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.28, `rgba(255,236,170,${a * 0.85})`);
    g.addColorStop(0.62, `rgba(255,130,30,${a * 0.42})`);
    g.addColorStop(1, 'rgba(255,60,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-size * 0.5, -size * 0.65, size, size);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSmokeCurlTexture(size = 128) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const blobs = [
    [0.5, 0.5, 0.36, 0.32],
    [0.36, 0.44, 0.28, 0.24],
    [0.64, 0.46, 0.27, 0.22],
    [0.44, 0.34, 0.25, 0.2],
    [0.58, 0.64, 0.25, 0.2],
    [0.34, 0.62, 0.22, 0.16],
    [0.66, 0.36, 0.2, 0.15]
  ];
  for (const [bx, by, br, ba] of blobs) {
    const g = ctx.createRadialGradient(bx * size, by * size, 0, bx * size, by * size, br * size);
    g.addColorStop(0, `rgba(255,255,255,${ba})`);
    g.addColorStop(0.48, `rgba(235,242,250,${ba * 0.48})`);
    g.addColorStop(1, 'rgba(220,230,242,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTexture(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size * 0.5, size * 0.5, 0, size * 0.5, size * 0.5, size * 0.48);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.24, 'rgba(255,244,210,0.88)');
  g.addColorStop(0.6, 'rgba(255,180,80,0.28)');
  g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStreakTexture(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size * 0.5, size * 0.5, 0, size * 0.5, size * 0.5, size * 0.48);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,240,180,0.85)');
  g.addColorStop(1, 'rgba(255,140,30,0)');
  ctx.save();
  ctx.translate(size * 0.5, size * 0.5);
  ctx.scale(0.22, 1.0);
  ctx.translate(-size * 0.5, -size * 0.5);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWaterDropTexture(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size * 0.45, size * 0.42, 0, size * 0.5, size * 0.5, size * 0.48);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.4, 'rgba(186,230,253,0.65)');
  g.addColorStop(1, 'rgba(125,211,252,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCrystalGlintTexture(size = 48) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const m = size / 2;
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(m, 2);
  ctx.lineTo(m + 4, m - 4);
  ctx.lineTo(size - 2, m);
  ctx.lineTo(m + 4, m + 4);
  ctx.lineTo(m, size - 2);
  ctx.lineTo(m - 4, m + 4);
  ctx.lineTo(2, m);
  ctx.lineTo(m - 4, m - 4);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class LabVfxSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.shockwaves = [];
    this.spills = [];
    this.emitters = [];
    this.shakeIntensity = 0;

    this.flameTex = makeFlameTexture();
    this.smokeTex = makeSmokeCurlTexture();
    this.glowTex = makeGlowTexture();
    this.streakTex = makeStreakTexture();
    this.dropTex = makeWaterDropTexture();
    this.crystalTex = makeCrystalGlintTexture();

    // Fixed pre-mounted PointLight pool so ZERO shader recompiles happen at runtime!
    this.lightPool = [];
    for (let i = 0; i < 2; i++) {
      const light = new THREE.PointLight(0xffaa00, 0, 5.2, 1.5);
      light.position.set(0, 2, 0);
      this.scene.add(light);
      this.lightPool.push({ light, age: 0, maxAge: 1, peak: 0 });
    }

    // Shared streak & foam geometries + pre-warmed meshes so GPU shaders compile at boot
    this.streakGeo = new THREE.PlaneGeometry(0.016, 0.068);
    this.foamGeo = new THREE.IcosahedronGeometry(0.02, 1);
    this.ringGeo = new THREE.RingGeometry(0.036, 0.048, 36);
    this.rippleGeo = new THREE.RingGeometry(0.014, 0.022, 24);
    this._up = new THREE.Vector3(0, 1, 0);
    this._velDir = new THREE.Vector3();
    this._tmpColor = new THREE.Color();

    // Hidden shader-warmup primitives compiled upfront
    const warmMat = new THREE.SpriteMaterial({ map: this.flameTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const warmSprite = new THREE.Sprite(warmMat);
    warmSprite.position.set(0, -20, 0);
    warmSprite.scale.set(0.001, 0.001, 0.001);
    this.scene.add(warmSprite);

    const warmMesh = new THREE.Mesh(this.foamGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }));
    warmMesh.position.set(0, -20, 0);
    warmMesh.scale.setScalar(0.001);
    this.scene.add(warmMesh);
  }

  _activateLight(worldPos, colorHex, intensity = 5.5, duration = 2.0) {
    // Reuse oldest or inactive slot without touching scene graph!
    let slot = this.lightPool.find((l) => l.peak <= 0.01) || this.lightPool[0];
    slot.light.position.set(worldPos.x, worldPos.y + 0.16, worldPos.z);
    slot.light.color.setHex(colorHex);
    slot.light.intensity = intensity;
    slot.peak = intensity;
    slot.age = 0;
    slot.maxAge = duration;
  }

  trigger(kind, worldPos, colorHex = 0xffaa00, count = 18) {
    if (
      kind === 'thermite' ||
      kind === 'explosion' ||
      kind === 'volcano' ||
      kind === 'vaporPlume' ||
      kind === 'luminol' ||
      kind === 'foamColumn' ||
      kind === 'goldenRain' ||
      kind === 'coloredFire'
    ) {
      const duration =
        kind === 'thermite'
          ? 5.0
          : kind === 'volcano'
          ? 5.2
          : kind === 'luminol'
          ? 6.0
          : kind === 'goldenRain'
          ? 6.0
          : kind === 'coloredFire'
          ? 5.5
          : kind === 'vaporPlume'
          ? 4.6
          : 4.0;
      this.emitters.push({
        kind,
        pos: worldPos.clone(),
        color: colorHex,
        age: 0,
        duration,
        accum: 0,
        smokeAccum: 0,
        sparkAccum: 0
      });
      if (kind === 'thermite' || kind === 'explosion') {
        this._activateLight(worldPos, colorHex, kind === 'thermite' ? 8.5 : 6.5, 2.4);
        this.trigger('shockwave', worldPos, colorHex, 1);
      } else if (kind === 'luminol' || kind === 'coloredFire') {
        this._activateLight(worldPos, colorHex, 4.4, 4.5);
      } else if (kind === 'volcano') {
        this._activateLight(worldPos, colorHex, 5.2, 3.6);
      }
      return;
    }

    if (kind === 'shockwave') {
      // Subtle crisp tabletop pressure wave ring + immediate volumetric spark/flame flash (no artificial hemisphere dome!)
      for (let k = 0; k < 2; k++) {
        const mat = new THREE.MeshBasicMaterial({
          color: k === 0 ? 0xffffff : colorHex,
          transparent: true,
          opacity: k === 0 ? 0.55 : 0.35,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const ring = new THREE.Mesh(this.ringGeo, mat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(worldPos.x, worldPos.y + 0.025 + k * 0.02, worldPos.z);
        this.scene.add(ring);
        this.shockwaves.push({ mesh: ring, age: -k * 0.09, maxAge: 0.72, maxScale: k === 0 ? 4.8 : 7.2 });
      }
      this.trigger('fireball', worldPos, 0xffffff, 4);
      this.trigger('sparks', worldPos, colorHex, 12);
      this.trigger('smoke', worldPos, 0xe2e8f0, 4);
      this.shakeIntensity = Math.min(0.032, this.shakeIntensity + 0.016);
      return;
    }

    if (kind === 'ripple') {
      const mat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.58,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const ring = new THREE.Mesh(this.rippleGeo, mat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(worldPos.x, worldPos.y + 0.004, worldPos.z);
      this.scene.add(ring);
      this.shockwaves.push({ mesh: ring, age: 0, maxAge: 0.7, maxScale: 6.5 });
      return;
    }

    if (kind === 'spill') {
      if (this.spills.length >= 10) {
        const oldest = this.spills.shift();
        this.scene.remove(oldest.mesh);
        oldest.mesh.material.dispose();
      }
      const pMat = new THREE.MeshPhysicalMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.62,
        roughness: 0.06,
        clearcoat: 1.0,
        depthWrite: false
      });
      const rad = 0.055 + Math.random() * 0.04;
      const puddle = new THREE.Mesh(new THREE.CircleGeometry(rad, 18), pMat);
      puddle.rotation.x = -Math.PI / 2;
      puddle.position.set(worldPos.x + (Math.random() - 0.5) * 0.05, worldPos.y + 0.0025, worldPos.z + (Math.random() - 0.5) * 0.05);
      this.scene.add(puddle);
      this.spills.push({ mesh: puddle, age: 0, maxAge: 18.0 });
      return;
    }

    const cap = Math.min(count, 26);
    for (let i = 0; i < cap; i++) {
      if (this.particles.length > 360) break;

      if (kind === 'fireball') {
        const sMat = new THREE.SpriteMaterial({
          map: this.flameTex,
          color: 0xffffff,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          rotation: (Math.random() - 0.5) * 0.35
        });
        const sp = new THREE.Sprite(sMat);
        sp.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.04,
          worldPos.y + 0.09 + Math.random() * 0.025,
          worldPos.z + (Math.random() - 0.5) * 0.04
        );
        const w = 0.052 + Math.random() * 0.048;
        const h = w * (1.55 + Math.random() * 0.55);
        sp.scale.set(w, h, 1);
        this.scene.add(sp);
        this.particles.push({
          kind,
          mesh: sp,
          targetColor: colorHex,
          vx: (Math.random() - 0.5) * 0.12,
          vy: 0.24 + Math.random() * 0.32,
          vz: (Math.random() - 0.5) * 0.12,
          age: 0,
          maxAge: 0.85 + Math.random() * 0.65,
          startW: w,
          startH: h,
          baseOpacity: 0.85
        });
      } else if (kind === 'sparks') {
        // Real 3D velocity-aligned glowing molten spark streak
        const sMat = new THREE.SpriteMaterial({
          map: this.streakTex,
          color: i % 4 === 0 ? 0xffffff : colorHex,
          transparent: true,
          opacity: 0.96,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const sp = new THREE.Sprite(sMat);
        sp.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.035,
          worldPos.y + 0.12,
          worldPos.z + (Math.random() - 0.5) * 0.035
        );
        sp.scale.set(0.018, 0.055, 1);
        this.scene.add(sp);
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.5;
        this.particles.push({
          kind,
          mesh: sp,
          vx: Math.cos(angle) * speed,
          vy: 1.2 + Math.random() * 1.85,
          vz: Math.sin(angle) * speed,
          gravity: 5.0,
          age: 0,
          maxAge: 0.95 + Math.random() * 0.8,
          floorY: worldPos.y + 0.012,
          baseOpacity: 0.96
        });
      } else if (kind === 'smoke') {
        const sMat = new THREE.SpriteMaterial({
          map: this.smokeTex,
          color: colorHex,
          transparent: true,
          opacity: 0.44,
          depthWrite: false,
          rotation: Math.random() * Math.PI * 2
        });
        const sp = new THREE.Sprite(sMat);
        sp.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.055,
          worldPos.y + 0.13 + Math.random() * 0.04,
          worldPos.z + (Math.random() - 0.5) * 0.055
        );
        const s = 0.075 + Math.random() * 0.065;
        sp.scale.set(s, s, s);
        this.scene.add(sp);
        this.particles.push({
          kind,
          mesh: sp,
          vx: (Math.random() - 0.5) * 0.1,
          vy: 0.17 + Math.random() * 0.18,
          vz: (Math.random() - 0.5) * 0.1,
          age: 0,
          maxAge: 3.2 + Math.random() * 2.2,
          startScale: s,
          baseOpacity: 0.44,
          rotSpeed: (Math.random() - 0.5) * 0.65
        });
      } else if (kind === 'plasma') {
        const sMat = new THREE.SpriteMaterial({
          map: this.glowTex,
          color: colorHex,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const sp = new THREE.Sprite(sMat);
        sp.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.055,
          worldPos.y + 0.04 + Math.random() * 0.09,
          worldPos.z + (Math.random() - 0.5) * 0.055
        );
        const s = 0.042 + Math.random() * 0.045;
        sp.scale.set(s, s, s);
        this.scene.add(sp);
        this.particles.push({
          kind,
          mesh: sp,
          vx: (Math.random() - 0.5) * 0.06,
          vy: 0.05 + Math.random() * 0.11,
          vz: (Math.random() - 0.5) * 0.06,
          age: 0,
          maxAge: 2.0 + Math.random() * 1.3,
          startScale: s,
          baseOpacity: 0.72
        });
      } else if (kind === 'splash') {
        const sMat = new THREE.SpriteMaterial({
          map: this.dropTex,
          color: colorHex,
          transparent: true,
          opacity: 0.82,
          depthWrite: false
        });
        const sp = new THREE.Sprite(sMat);
        sp.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.024,
          worldPos.y + 0.015,
          worldPos.z + (Math.random() - 0.5) * 0.024
        );
        const s = 0.014 + Math.random() * 0.014;
        sp.scale.set(s, s, s);
        this.scene.add(sp);
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.14 + Math.random() * 0.32;
        this.particles.push({
          kind,
          mesh: sp,
          vx: Math.cos(ang) * spd,
          vy: 0.25 + Math.random() * 0.38,
          vz: Math.sin(ang) * spd,
          gravity: 4.5,
          age: 0,
          maxAge: 0.36 + Math.random() * 0.22,
          floorY: worldPos.y + 0.004,
          startScale: s,
          baseOpacity: 0.82
        });
      } else if (kind === 'crystals') {
        const sMat = new THREE.SpriteMaterial({
          map: this.crystalTex,
          color: colorHex,
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const sp = new THREE.Sprite(sMat);
        sp.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.045,
          worldPos.y + 0.025 + Math.random() * 0.07,
          worldPos.z + (Math.random() - 0.5) * 0.045
        );
        const s = 0.014 + Math.random() * 0.012;
        sp.scale.set(s, s, s);
        this.scene.add(sp);
        this.particles.push({
          kind,
          mesh: sp,
          centerX: worldPos.x,
          centerZ: worldPos.z,
          ang: Math.random() * Math.PI * 2,
          rad: 0.008 + Math.random() * 0.028,
          vy: -0.012 - Math.random() * 0.012,
          age: 0,
          maxAge: 3.4 + Math.random() * 2.0,
          floorY: worldPos.y + 0.009,
          startScale: s,
          baseOpacity: 0.92
        });
      } else if (kind === 'foam') {
        const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: colorHex < 0x333333 ? 0.9 : 0.45, transparent: true, opacity: 0.92 });
        const mesh = new THREE.Mesh(this.foamGeo, mat);
        mesh.position.set(
          worldPos.x + (Math.random() - 0.5) * 0.04,
          worldPos.y + 0.13,
          worldPos.z + (Math.random() - 0.5) * 0.04
        );
        this.scene.add(mesh);
        const angle = Math.random() * Math.PI * 2;
        this.particles.push({
          kind,
          mesh,
          vx: Math.cos(angle) * (0.06 + Math.random() * 0.14),
          vy: 0.18 + Math.random() * 0.28,
          vz: Math.sin(angle) * (0.06 + Math.random() * 0.14),
          gravity: 0.55,
          age: 0,
          maxAge: 3.2 + Math.random() * 1.8,
          floorY: worldPos.y + 0.018
        });
      }
    }
  }

  _stepEmitters(dt) {
    for (let i = this.emitters.length - 1; i >= 0; i--) {
      const em = this.emitters[i];
      em.age += dt;
      if (em.age >= em.duration) {
        this.emitters.splice(i, 1);
        continue;
      }
      const prog = em.age / em.duration;
      const intensity = prog < 0.15 ? prog / 0.15 : 1 - Math.pow((prog - 0.15) / 0.85, 1.3);

      em.accum += dt * intensity;
      em.smokeAccum += dt;
      em.sparkAccum += dt * intensity;

      if (em.kind === 'thermite') {
        if (em.sparkAccum >= 0.045) {
          em.sparkAccum = 0;
          this.trigger('sparks', em.pos, prog < 0.55 ? 0xfef08a : 0xf97316, 6);
        }
        if (em.accum >= 0.065 && prog < 0.75) {
          em.accum = 0;
          this.trigger('fireball', em.pos, prog < 0.35 ? 0xffffff : 0xfbbf24, 3);
          this.trigger('plasma', em.pos, 0xf59e0b, 2);
        }
        if (em.smokeAccum >= 0.11) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, 0xe2e8f0, 2);
        }
      } else if (em.kind === 'explosion') {
        if (em.accum >= 0.06 && prog < 0.52) {
          em.accum = 0;
          this.trigger('fireball', em.pos, prog < 0.25 ? 0xffffff : em.color, 4);
        }
        if (em.sparkAccum >= 0.055 && prog < 0.68) {
          em.sparkAccum = 0;
          this.trigger('sparks', em.pos, em.color, 6);
        }
        if (em.smokeAccum >= 0.1) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, 0xd4d4d8, 3);
        }
      } else if (em.kind === 'coloredFire') {
        if (em.accum >= 0.075) {
          em.accum = 0;
          this.trigger('fireball', em.pos, em.color, 3);
        }
        if (em.smokeAccum >= 0.22) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, 0xe2e8f0, 1);
        }
      } else if (em.kind === 'volcano') {
        if (em.sparkAccum >= 0.065) {
          em.sparkAccum = 0;
          this.trigger('sparks', em.pos, 0xf97316, 4);
        }
        if (em.accum >= 0.09 && prog < 0.8) {
          em.accum = 0;
          this.trigger('fireball', em.pos, 0xfb923c, 2);
        }
        if (em.smokeAccum >= 0.16) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, 0xa7f3d0, 1);
        }
      } else if (em.kind === 'vaporPlume') {
        if (em.smokeAccum >= 0.11) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, em.color, 2);
        }
      } else if (em.kind === 'luminol') {
        if (em.accum >= 0.15) {
          em.accum = 0;
          this.trigger('plasma', em.pos, em.color, 3);
        }
      } else if (em.kind === 'goldenRain') {
        if (em.accum >= 0.18) {
          em.accum = 0;
          this.trigger('crystals', em.pos, em.color, 3);
        }
      } else if (em.kind === 'foamColumn') {
        if (em.accum >= 0.12) {
          em.accum = 0;
          this.trigger('foam', em.pos, em.color, 3);
          this.trigger('smoke', em.pos, 0xf1f5f9, 1);
        }
      }
    }
  }

  update(dt, _camera = null) {
    this._stepEmitters(dt);
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 0.045);

    // Modulate permanent lights without ever altering scene graph!
    for (const l of this.lightPool) {
      if (l.peak <= 0.01) {
        l.light.intensity = 0;
        continue;
      }
      l.age += dt;
      const t = l.age / l.maxAge;
      if (t >= 1) {
        l.light.intensity = 0;
        l.peak = 0;
      } else {
        const flicker = 0.86 + Math.sin(l.age * 26) * 0.14;
        l.light.intensity = l.peak * Math.pow(1 - t, 1.3) * flicker;
      }
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.age += dt;
      if (s.age < 0) continue;
      const t = s.age / s.maxAge;
      if (t >= 1) {
        this.scene.remove(s.mesh);
        s.mesh.material.dispose();
        this.shockwaves.splice(i, 1);
      } else {
        s.mesh.scale.setScalar(1 + t * s.maxScale);
        s.mesh.material.opacity = 0.72 * Math.pow(1 - t, 1.6);
      }
    }

    for (let i = this.spills.length - 1; i >= 0; i--) {
      const sp = this.spills[i];
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        this.scene.remove(sp.mesh);
        sp.mesh.material.dispose();
        this.spills.splice(i, 1);
      } else if (sp.age > sp.maxAge * 0.75) {
        sp.mesh.material.opacity = 0.62 * (1 - (sp.age - sp.maxAge * 0.75) / (sp.maxAge * 0.25));
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      const t = p.age / p.maxAge;
      if (t >= 1) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }

      if (p.kind === 'fireball') {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.vy *= 1 - dt * 0.35;
        const grow = 1 + Math.sin(t * Math.PI) * 0.85;
        p.mesh.scale.set(p.startW * grow, p.startH * grow, 1);
        // Realistic blackbody temperature cooling transition: hot white core -> target flame color -> deep amber
        if (t < 0.25) {
          this._tmpColor.setHex(0xffffff).lerp(new THREE.Color(p.targetColor), t / 0.25);
        } else {
          this._tmpColor.setHex(p.targetColor).lerp(new THREE.Color(0xea580c), Math.min(1, (t - 0.25) * 0.9));
        }
        p.mesh.material.color.copy(this._tmpColor);
        const fade = t < 0.14 ? t / 0.14 : Math.pow(1 - (t - 0.14) / 0.86, 1.25);
        p.mesh.material.opacity = p.baseOpacity * fade;
      } else if (p.kind === 'sparks') {
        p.vy -= p.gravity * dt;
        p.vx *= 1 - dt * 0.5;
        p.vz *= 1 - dt * 0.5;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        if (p.mesh.position.y < p.floorY) {
          p.mesh.position.y = p.floorY;
          p.vy *= -0.42;
          p.vx *= 0.72;
          p.vz *= 0.72;
        }
        // Align streak sprite along flight angle
        p.mesh.material.rotation = Math.atan2(-p.vx, p.vy);
        const spd = Math.hypot(p.vx, p.vy, p.vz);
        p.mesh.scale.set(0.016 * (1 - t * 0.35), Math.max(0.025, Math.min(0.085, spd * 0.036)), 1);
        p.mesh.material.opacity = p.baseOpacity * (1 - t);
      } else if (p.kind === 'splash') {
        p.vy -= p.gravity * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y = Math.max(p.floorY, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        p.mesh.material.opacity = p.baseOpacity * (1 - t);
      } else if (p.kind === 'smoke') {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.material.rotation += (p.rotSpeed || 0.4) * dt;
        const sc = p.startScale * (1 + t * 3.8);
        p.mesh.scale.set(sc, sc, sc);
        const fadeIn = Math.min(1, t * 4.5);
        p.mesh.material.opacity = p.baseOpacity * fadeIn * Math.pow(1 - t, 1.25);
      } else if (p.kind === 'plasma') {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        const pulse = p.startScale * (0.7 + Math.sin(t * Math.PI) * 0.75);
        p.mesh.scale.set(pulse, pulse, pulse);
        p.mesh.material.opacity = p.baseOpacity * Math.sin(t * Math.PI);
      } else if (p.kind === 'crystals') {
        p.ang += dt * 1.8;
        p.mesh.position.x = p.centerX + Math.cos(p.ang) * p.rad;
        p.mesh.position.z = p.centerZ + Math.sin(p.ang) * p.rad;
        p.mesh.position.y = Math.max(p.floorY, p.mesh.position.y + p.vy * dt);
        const sc = p.startScale * (0.7 + 0.45 * Math.abs(Math.sin(p.age * 5)));
        p.mesh.scale.set(sc, sc, sc);
        p.mesh.material.opacity = p.baseOpacity * (1 - t * 0.5);
      } else if (p.kind === 'foam') {
        p.vy -= p.gravity * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y = Math.max(p.floorY, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        const s = 0.45 + Math.sin(Math.min(1, t * 2) * Math.PI * 0.5) * 1.05;
        p.mesh.scale.setScalar(s * (1 - t * 0.35));
        p.mesh.material.opacity = 0.9 * Math.pow(1 - t, 1.3);
      }
    }
  }
}
