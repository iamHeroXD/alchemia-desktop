import * as THREE from 'three';
import { GpuParticleSystem } from './gpuParticles.js';

export class LabVfxSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.shockwaves = [];
    this.spills = [];
    this.emitters = [];
    this.shakeIntensity = 0;

    // True GPU-accelerated particle engine (2,400 slots in ONLY 2 draw calls!)
    this.gpu = new GpuParticleSystem(scene);

    // Fixed pre-mounted PointLight pool so ZERO shader recompiles happen at runtime!
    this.lightPool = [];
    for (let i = 0; i < 2; i++) {
      const light = new THREE.PointLight(0xffaa00, 0, 4.8, 1.5);
      light.position.set(0, 2, 0);
      this.scene.add(light);
      this.lightPool.push({ light, age: 0, maxAge: 1, peak: 0 });
    }

    this.ringGeo = new THREE.RingGeometry(0.036, 0.048, 36);
    this.rippleGeo = new THREE.RingGeometry(0.014, 0.022, 24);
    this.spillGeo = new THREE.CircleGeometry(0.075, 18);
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
        this._activateLight(worldPos, colorHex, kind === 'thermite' ? 4.2 : 3.8, 2.4);
        this.trigger('shockwave', worldPos, colorHex, 1);
      } else if (kind === 'luminol' || kind === 'coloredFire') {
        this._activateLight(worldPos, colorHex, 2.8, 4.5);
      } else if (kind === 'volcano') {
        this._activateLight(worldPos, colorHex, 3.2, 3.6);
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
      if (kind === 'fireball') {
        this.gpu.spawnAdditive({
          x: worldPos.x + (Math.random() - 0.5) * 0.04,
          y: worldPos.y + 0.09 + Math.random() * 0.025,
          z: worldPos.z + (Math.random() - 0.5) * 0.04,
          vx: (Math.random() - 0.5) * 0.12,
          vy: 0.24 + Math.random() * 0.34,
          vz: (Math.random() - 0.5) * 0.12,
          colorHex,
          life: 0.85 + Math.random() * 0.65,
          size: 0.08 + Math.random() * 0.06,
          mode: 0,
          gravity: -0.05,
          drag: 0.45
        });
      } else if (kind === 'sparks') {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.55 + Math.random() * 1.65;
        this.gpu.spawnAdditive({
          x: worldPos.x + (Math.random() - 0.5) * 0.035,
          y: worldPos.y + 0.12,
          z: worldPos.z + (Math.random() - 0.5) * 0.035,
          vx: Math.cos(angle) * speed,
          vy: 1.25 + Math.random() * 1.9,
          vz: Math.sin(angle) * speed,
          colorHex: i % 4 === 0 ? 0xfff8dc : colorHex,
          life: 0.9 + Math.random() * 0.85,
          size: 0.048 + Math.random() * 0.03,
          mode: 2,
          gravity: 5.0,
          drag: 0.55,
          floorY: worldPos.y + 0.012
        });
      } else if (kind === 'smoke') {
        this.gpu.spawnAlpha({
          x: worldPos.x + (Math.random() - 0.5) * 0.055,
          y: worldPos.y + 0.13 + Math.random() * 0.04,
          z: worldPos.z + (Math.random() - 0.5) * 0.055,
          vx: (Math.random() - 0.5) * 0.1,
          vy: 0.18 + Math.random() * 0.2,
          vz: (Math.random() - 0.5) * 0.1,
          colorHex,
          life: 3.0 + Math.random() * 2.2,
          size: 0.095 + Math.random() * 0.075,
          mode: 1,
          gravity: -0.02,
          drag: 0.25
        });
      } else if (kind === 'plasma') {
        this.gpu.spawnAdditive({
          x: worldPos.x + (Math.random() - 0.5) * 0.055,
          y: worldPos.y + 0.04 + Math.random() * 0.09,
          z: worldPos.z + (Math.random() - 0.5) * 0.055,
          vx: (Math.random() - 0.5) * 0.06,
          vy: 0.06 + Math.random() * 0.11,
          vz: (Math.random() - 0.5) * 0.06,
          colorHex,
          life: 1.9 + Math.random() * 1.3,
          size: 0.065 + Math.random() * 0.055,
          mode: 3,
          gravity: 0,
          drag: 0.3
        });
      } else if (kind === 'splash') {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.14 + Math.random() * 0.32;
        this.gpu.spawnAlpha({
          x: worldPos.x + (Math.random() - 0.5) * 0.024,
          y: worldPos.y + 0.015,
          z: worldPos.z + (Math.random() - 0.5) * 0.024,
          vx: Math.cos(ang) * spd,
          vy: 0.25 + Math.random() * 0.38,
          vz: Math.sin(ang) * spd,
          colorHex,
          life: 0.36 + Math.random() * 0.22,
          size: 0.026 + Math.random() * 0.018,
          mode: 5,
          gravity: 4.5,
          drag: 0.2,
          floorY: worldPos.y + 0.004
        });
      } else if (kind === 'crystals') {
        this.gpu.spawnAdditive({
          x: worldPos.x + (Math.random() - 0.5) * 0.03,
          y: worldPos.y + 0.06 + Math.random() * 0.06,
          z: worldPos.z + (Math.random() - 0.5) * 0.03,
          vx: 0,
          vy: -0.016 - Math.random() * 0.014,
          vz: 0,
          colorHex,
          life: 3.4 + Math.random() * 1.8,
          size: 0.032 + Math.random() * 0.02,
          mode: 4,
          gravity: 0,
          drag: 0.05,
          floorY: worldPos.y + 0.009
        });
      } else if (kind === 'foam') {
        const angle = Math.random() * Math.PI * 2;
        this.gpu.spawnAlpha({
          x: worldPos.x + (Math.random() - 0.5) * 0.04,
          y: worldPos.y + 0.13,
          z: worldPos.z + (Math.random() - 0.5) * 0.04,
          vx: Math.cos(angle) * (0.06 + Math.random() * 0.14),
          vy: 0.18 + Math.random() * 0.28,
          vz: Math.sin(angle) * (0.06 + Math.random() * 0.14),
          colorHex,
          life: 3.0 + Math.random() * 1.8,
          size: 0.052 + Math.random() * 0.028,
          mode: 6,
          gravity: 0.55,
          drag: 0.35,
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
    this.gpu.update(dt);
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
  }
}
