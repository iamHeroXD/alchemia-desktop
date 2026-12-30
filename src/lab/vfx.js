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
      kind === 'coloredFire' ||
      kind === 'gasEffervescence' ||
      kind === 'precipitateCloud' ||
      kind === 'smokeCascade' ||
      kind === 'colorWave' ||
      kind === 'chemilum' ||
      kind === 'foamEruption' ||
      kind === 'crystalGrowth' ||
      kind === 'metalPlate' ||
      kind === 'brownRing' ||
      kind === 'sparkShower' ||
      kind === 'atomicFlame'
    ) {
      const durMap = {
        thermite: 5.0, volcano: 5.2, luminol: 6.0, goldenRain: 6.0,
        coloredFire: 5.5, vaporPlume: 4.8, explosion: 4.0, foamColumn: 4.2,
        gasEffervescence: 4.4, precipitateCloud: 4.6, smokeCascade: 5.6,
        colorWave: 2.2, chemilum: 6.4, foamEruption: 5.0, crystalGrowth: 6.2,
        metalPlate: 4.8, brownRing: 5.5, sparkShower: 3.4, atomicFlame: 4.8
      };
      this.emitters.push({
        kind,
        pos: worldPos.clone(),
        color: colorHex,
        age: 0,
        duration: durMap[kind] || 4.0,
        accum: 0,
        smokeAccum: 0,
        sparkAccum: 0
      });
      if (kind === 'thermite' || kind === 'explosion') {
        this._activateLight(worldPos, colorHex, kind === 'thermite' ? 2.6 : 2.1, 2.4);
        this.trigger('shockwave', worldPos, colorHex, 1);
      } else if (kind === 'luminol' || kind === 'chemilum') {
        // Gentle bioluminescent glow (capped to avoid white blowout!)
        this._activateLight(worldPos, colorHex, 1.35, 5.2);
      } else if (kind === 'coloredFire' || kind === 'atomicFlame') {
        this._activateLight(worldPos, colorHex, 1.75, 4.2);
      } else if (kind === 'volcano') {
        this._activateLight(worldPos, colorHex, 2.0, 3.6);
      } else if (kind === 'colorWave') {
        // Crisp horizontal diffusion ring inside liquid volume (never explodes!)
        const waveMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.68,
          side: THREE.DoubleSide,
          depthWrite: false
        });
        const wave = new THREE.Mesh(this.rippleGeo, waveMat);
        wave.rotation.x = -Math.PI / 2;
        wave.position.set(worldPos.x, worldPos.y + 0.06, worldPos.z);
        this.scene.add(wave);
        this.shockwaves.push({ mesh: wave, age: 0, maxAge: 1.4, maxScale: 3.2 });
      } else if (kind === 'brownRing') {
        // Distinct horizontal brown junction ring at the liquid-liquid interface!
        const bMat = new THREE.MeshBasicMaterial({
          color: 0x5c2806,
          transparent: true,
          opacity: 0.88,
          side: THREE.DoubleSide,
          depthWrite: false
        });
        const bRing = new THREE.Mesh(new THREE.RingGeometry(0.026, 0.044, 32), bMat);
        bRing.rotation.x = -Math.PI / 2;
        bRing.position.set(worldPos.x, worldPos.y + 0.056, worldPos.z);
        this.scene.add(bRing);
        this.shockwaves.push({ mesh: bRing, age: 0, maxAge: 12.0, maxScale: 0.06 });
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
        if (em.sparkAccum >= 0.028) {
          em.sparkAccum = 0;
          this.trigger('sparks', em.pos, prog < 0.55 ? 0xfef08a : 0xf97316, 14);
        }
        if (em.accum >= 0.045 && prog < 0.8) {
          em.accum = 0;
          this.trigger('fireball', em.pos, prog < 0.3 ? 0xffffff : 0xfbbf24, 6);
          this.trigger('plasma', em.pos, 0xf59e0b, 3);
        }
        if (em.smokeAccum >= 0.075) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, prog < 0.4 ? 0xf1f5f9 : 0x94a3b8, 4);
        }
      } else if (em.kind === 'explosion') {
        if (em.accum >= 0.04 && prog < 0.58) {
          em.accum = 0;
          this.trigger('fireball', em.pos, prog < 0.22 ? 0xffffff : em.color, 7);
        }
        if (em.sparkAccum >= 0.032 && prog < 0.72) {
          em.sparkAccum = 0;
          this.trigger('sparks', em.pos, em.color, 13);
        }
        if (em.smokeAccum >= 0.068) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, 0x9ca3af, 5);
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
      } else if (em.kind === 'foamColumn' || em.kind === 'foamEruption') {
        if (em.accum >= 0.095) {
          em.accum = 0;
          this.trigger('foam', em.pos, em.color, 4);
          if (em.kind === 'foamColumn') this.trigger('smoke', em.pos, 0xf1f5f9, 1);
        }
      } else if (em.kind === 'gasEffervescence') {
        if (em.accum >= 0.085) {
          em.accum = 0;
          const isHeavyGas = em.color === 0xb45309 || em.color === 0x92400e || em.color === 0x2dd4bf;
          for (let k = 0; k < 3; k++) {
            this.gpu.spawnAlpha({
              x: em.pos.x + (Math.random() - 0.5) * 0.04,
              y: em.pos.y + 0.06 + Math.random() * 0.06,
              z: em.pos.z + (Math.random() - 0.5) * 0.04,
              vx: (Math.random() - 0.5) * 0.08,
              vy: isHeavyGas ? -0.02 + Math.random() * 0.09 : 0.16 + Math.random() * 0.24,
              vz: (Math.random() - 0.5) * 0.08,
              colorHex: em.color,
              life: isHeavyGas ? 2.8 + Math.random() * 1.4 : 1.6 + Math.random() * 0.9,
              size: isHeavyGas ? 0.068 + Math.random() * 0.045 : 0.024 + Math.random() * 0.014,
              mode: isHeavyGas ? 1 : 5,
              gravity: isHeavyGas ? 0.08 : -0.14,
              drag: 0.35
            });
          }
        }
      } else if (em.kind === 'precipitateCloud') {
        if (em.accum >= 0.11) {
          em.accum = 0;
          for (let k = 0; k < 3; k++) {
            this.gpu.spawnAlpha({
              x: em.pos.x + (Math.random() - 0.5) * 0.048,
              y: em.pos.y + 0.075 + Math.random() * 0.025,
              z: em.pos.z + (Math.random() - 0.5) * 0.048,
              vx: (Math.random() - 0.5) * 0.028,
              vy: -0.028 - Math.random() * 0.025,
              vz: (Math.random() - 0.5) * 0.028,
              colorHex: em.color,
              life: 2.8 + Math.random() * 1.2,
              size: 0.036 + Math.random() * 0.022,
              mode: 6,
              gravity: 0.03,
              drag: 0.65,
              floorY: em.pos.y + 0.008
            });
          }
        }
      } else if (em.kind === 'smokeCascade') {
        // Dense cold CO2 / NH4Cl fog spills over rim & drapes DOWN across the slate bench!
        if (em.smokeAccum >= 0.085) {
          em.smokeAccum = 0;
          for (let k = 0; k < 3; k++) {
            const ang = Math.random() * Math.PI * 2;
            const rSpd = 0.09 + Math.random() * 0.12;
            this.gpu.spawnAlpha({
              x: em.pos.x + Math.cos(ang) * 0.045,
              y: em.pos.y + 0.125,
              z: em.pos.z + Math.sin(ang) * 0.045,
              vx: Math.cos(ang) * rSpd,
              vy: -0.055 + Math.random() * 0.04,
              vz: Math.sin(ang) * rSpd,
              colorHex: em.color,
              life: 3.4 + Math.random() * 1.6,
              size: 0.082 + Math.random() * 0.05,
              mode: 1,
              gravity: 0.14,
              drag: 0.55,
              floorY: em.pos.y + 0.022
            });
          }
        }
      } else if (em.kind === 'chemilum') {
        // Soft pulsing bioluminescent wave inside the liquid (no blown-out white glare!)
        if (em.accum >= 0.12) {
          em.accum = 0;
          for (let k = 0; k < 2; k++) {
            this.gpu.spawnAdditive({
              x: em.pos.x + (Math.random() - 0.5) * 0.045,
              y: em.pos.y + 0.03 + Math.random() * 0.075,
              z: em.pos.z + (Math.random() - 0.5) * 0.045,
              vx: (Math.random() - 0.5) * 0.025,
              vy: 0.02 + Math.random() * 0.04,
              vz: (Math.random() - 0.5) * 0.025,
              colorHex: em.color,
              life: 1.8 + Math.random() * 1.1,
              size: 0.048 + Math.random() * 0.036,
              mode: 3,
              gravity: 0,
              drag: 0.5
            });
          }
        }
      } else if (em.kind === 'crystalGrowth') {
        if (em.accum >= 0.12) {
          em.accum = 0;
          this.trigger('crystals', em.pos, em.color, 4);
        }
      } else if (em.kind === 'metalPlate') {
        if (em.accum >= 0.14) {
          em.accum = 0;
          for (let k = 0; k < 2; k++) {
            const ang = Math.random() * Math.PI * 2;
            this.gpu.spawnAdditive({
              x: em.pos.x + Math.cos(ang) * 0.025,
              y: em.pos.y + 0.015 + Math.random() * 0.05,
              z: em.pos.z + Math.sin(ang) * 0.025,
              vx: (Math.random() - 0.5) * 0.015,
              vy: 0.012,
              vz: (Math.random() - 0.5) * 0.015,
              colorHex: em.color,
              life: 2.2 + Math.random() * 1.2,
              size: 0.022 + Math.random() * 0.016,
              mode: 4,
              gravity: 0,
              drag: 0.8
            });
          }
        }
      } else if (em.kind === 'sparkShower') {
        if (em.sparkAccum >= 0.055) {
          em.sparkAccum = 0;
          this.trigger('sparks', em.pos, em.color, 7);
        }
      } else if (em.kind === 'atomicFlame') {
        if (em.accum >= 0.065) {
          em.accum = 0;
          this.trigger('fireball', em.pos, em.color, 3);
        }
        if (em.smokeAccum >= 0.28) {
          em.smokeAccum = 0;
          this.trigger('smoke', em.pos, 0xf1f5f9, 1);
        }
      } else if (em.kind === 'colorWave' || em.kind === 'brownRing') {
        // Handled cleanly at spawn via dedicated mesh ring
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
