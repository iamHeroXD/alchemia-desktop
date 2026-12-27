import * as THREE from 'three';

/**
 * True GPU-Accelerated Ring-Buffer Particle Engine.
 * All physics (ballistic gravity, bench/floor bounce, drag, swirl turbulence,
 * blackbody cooling, size curves, rotation & fade) execute in GLSL vertex shaders.
 * Renders up to 2,400 simultaneous particles in ONLY 2 WebGL draw calls — zero GC churn!
 */
class GpuParticlePool {
  constructor(scene, capacity, { blending, renderOrder = 5, modeDefault = 0 }) {
    this.capacity = capacity;
    this.cursor = 0;
    this.modeDefault = modeDefault;

    const geo = new THREE.BufferGeometry();
    this.positions = new Float32Array(capacity * 3);
    this.velocities = new Float32Array(capacity * 3);
    this.colors = new Float32Array(capacity * 3);
    this.meta = new Float32Array(capacity * 4);   // spawnTime, life, size, mode
    this.extra = new Float32Array(capacity * 4);  // gravity, drag, floorY, seed

    // Park unused slots far offscreen
    for (let i = 0; i < capacity; i++) {
      this.meta[i * 4] = -1000;
      this.meta[i * 4 + 1] = 0.001;
    }

    this.posAttr = new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage);
    this.velAttr = new THREE.BufferAttribute(this.velocities, 3).setUsage(THREE.DynamicDrawUsage);
    this.colAttr = new THREE.BufferAttribute(this.colors, 3).setUsage(THREE.DynamicDrawUsage);
    this.metaAttr = new THREE.BufferAttribute(this.meta, 4).setUsage(THREE.DynamicDrawUsage);
    this.extraAttr = new THREE.BufferAttribute(this.extra, 4).setUsage(THREE.DynamicDrawUsage);

    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('aVel', this.velAttr);
    geo.setAttribute('aColor', this.colAttr);
    geo.setAttribute('aMeta', this.metaAttr);
    geo.setAttribute('aExtra', this.extraAttr);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 40);

    this.uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.35) }
    };

    const isAdditive = blending === THREE.AdditiveBlending;

    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: `
        attribute vec3 aVel;
        attribute vec3 aColor;
        attribute vec4 aMeta;  // x=spawnTime, y=life, z=size, w=mode
        attribute vec4 aExtra; // x=gravity, y=drag, z=floorY, w=seed
        uniform float uTime;
        uniform float uPixelRatio;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vMode;
        varying float vSeed;
        varying float vLifeT;
        varying vec2 vVelScreen;

        void main() {
          float age = uTime - aMeta.x;
          float life = aMeta.y;
          if (age < 0.0 || age >= life) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            vAlpha = 0.0;
            return;
          }

          float t = age / life;
          float grav = aExtra.x;
          float drag = aExtra.y;
          float floorY = aExtra.z;
          float seed = aExtra.w;
          float mode = aMeta.w;

          // Analytic exponential drag + gravity on the GPU
          float dragK = max(0.05, drag);
          float damp = (1.0 - exp(-dragK * age)) / dragK;
          vec3 p = position + aVel * damp;
          p.y -= 0.5 * grav * age * age;

          // Gentle curl swirl for smoke / plasma / crystal modes (mode 1=smoke, 3=plasma, 4=crystal)
          if (mode > 0.5 && mode < 1.5) {
            p.x += sin(age * 2.4 + seed * 12.0) * 0.08 * t;
            p.z += cos(age * 2.1 + seed * 9.0) * 0.08 * t;
          } else if (mode > 3.5 && mode < 4.5) {
            float ang = age * 2.2 + seed * 6.2831;
            float rad = 0.025 + fract(seed * 7.1) * 0.045;
            p.x += cos(ang) * rad;
            p.z += sin(ang) * rad;
          }

          // GPU floor/bench bounce for sparks & splash droplets (mode 2=spark, 5=splash)
          vec3 curVel = aVel * exp(-dragK * age) + vec3(0.0, -grav * age, 0.0);
          if ((mode > 1.5 && mode < 2.5) || (mode > 4.5 && mode < 5.5)) {
            if (p.y < floorY) {
              float over = floorY - p.y;
              p.y = floorY + over * 0.38;
              curVel.y = abs(curVel.y) * 0.38;
            }
          } else if (mode > 5.5) {
            p.y = max(floorY, p.y);
          }

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          // Projected velocity hint for spark streak orientation
          vec4 mvNext = modelViewMatrix * vec4(p + curVel * 0.04, 1.0);
          vVelScreen = (mvNext.xy / max(0.01, -mvNext.z)) - (mvPosition.xy / max(0.01, -mvPosition.z));

          float sizeCurve = 1.0;
          float alpha = 1.0;
          vec3 col = aColor;

          if (mode < 0.5) {
            // Fireball: blackbody white-hot core -> target flame -> deep amber
            sizeCurve = 0.72 + sin(t * 3.14159) * 1.15;
            vec3 hot = vec3(1.0, 0.98, 0.92);
            vec3 cool = vec3(0.88, 0.30, 0.04);
            col = t < 0.25 ? mix(hot, aColor, t / 0.25) : mix(aColor, cool, min(1.0, (t - 0.25) * 0.95));
            alpha = (t < 0.14 ? t / 0.14 : pow(1.0 - (t - 0.14) / 0.86, 1.35)) * 0.86;
          } else if (mode < 1.5) {
            // Smoke / Vapor curl
            sizeCurve = 0.75 + t * 3.4;
            alpha = min(1.0, t * 4.0) * pow(1.0 - t, 1.3) * 0.34;
          } else if (mode < 2.5) {
            // Spark streak
            sizeCurve = mix(1.25, 0.45, t);
            col = mix(vec3(1.0, 0.96, 0.82), aColor, smoothstep(0.0, 0.55, t));
            alpha = (1.0 - t) * 0.95;
          } else if (mode < 3.5) {
            // Plasma / Luminol glow
            sizeCurve = 0.65 + sin(t * 3.14159) * 0.85;
            alpha = sin(t * 3.14159) * 0.72;
          } else if (mode < 4.5) {
            // Twinkling Crystal / Golden Rain
            sizeCurve = 0.75 + 0.45 * abs(sin(age * 6.0 + seed * 10.0));
            alpha = (1.0 - t * 0.45) * 0.95;
          } else if (mode < 5.5) {
            // Water splash droplet
            sizeCurve = 0.9 + t * 0.35;
            alpha = (1.0 - t) * 0.72;
          } else {
            // Foam blob
            sizeCurve = 0.5 + sin(min(1.0, t * 2.0) * 1.5708) * 1.15;
            alpha = pow(1.0 - t, 1.3) * 0.82;
          }

          float dist = max(0.35, -mvPosition.z);
          gl_PointSize = clamp(aMeta.z * sizeCurve * (320.0 * uPixelRatio / dist), 1.5, 118.0);

          vColor = col;
          vAlpha = alpha;
          vMode = mode;
          vSeed = seed;
          vLifeT = t;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vMode;
        varying float vSeed;
        varying float vLifeT;
        varying vec2 vVelScreen;

        void main() {
          if (vAlpha < 0.005) discard;
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          float shape = 0.0;

          if (vMode > 1.5 && vMode < 2.5) {
            // Directional spark streak oriented along screen-space velocity
            float vLen = length(vVelScreen);
            vec2 dir = vLen > 0.0001 ? normalize(vVelScreen) : vec2(0.0, 1.0);
            vec2 p = vec2(dot(uv, vec2(-dir.y, dir.x)), dot(uv, dir));
            shape = exp(-dot(p * vec2(7.5, 2.3), p * vec2(7.5, 2.3)));
          } else if (vMode > 3.5 && vMode < 4.5) {
            // 4-point crystal glint star
            float star = max(exp(-abs(uv.x) * 16.0 - abs(uv.y) * 4.5), exp(-abs(uv.y) * 16.0 - abs(uv.x) * 4.5));
            float core = smoothstep(0.32, 0.0, d);
            shape = max(star * 0.9, core);
          } else if (vMode > 0.5 && vMode < 1.5) {
            // Soft wispy rotating smoke puff
            float ang = vSeed * 6.2831 + vLifeT * 1.9;
            float ca = cos(ang), sa = sin(ang);
            vec2 ru = mat2(ca, -sa, sa, ca) * uv;
            float puff = smoothstep(0.49, 0.06, length(ru * vec2(0.95, 1.08)));
            float lump = 0.72 + 0.28 * sin(ru.x * 11.0 + vSeed * 8.0) * cos(ru.y * 10.0);
            shape = puff * lump;
          } else if (vMode > 5.5) {
            // Soft shaded spherical foam bubble
            if (d > 0.48) discard;
            float rim = sqrt(max(0.0, 0.2304 - d * d));
            shape = 0.65 + rim * 0.85;
          } else {
            // Smooth radial glow / fireball / droplet
            shape = smoothstep(0.5, 0.02, d);
            shape *= shape;
          }

          float a = shape * vAlpha;
          if (a < 0.005) discard;
          gl_FragColor = vec4(${isAdditive ? 'vColor * a' : 'vColor'}, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = renderOrder;
    scene.add(this.points);

    this._tmpColor = new THREE.Color();
    this._dirty = false;
  }

  spawn({ x, y, z, vx, vy, vz, colorHex, life, size, mode, gravity = 0, drag = 0.4, floorY = 0.0 }) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.capacity;

    const i3 = i * 3;
    const i4 = i * 4;
    this.positions[i3] = x;
    this.positions[i3 + 1] = y;
    this.positions[i3 + 2] = z;

    this.velocities[i3] = vx;
    this.velocities[i3 + 1] = vy;
    this.velocities[i3 + 2] = vz;

    this._tmpColor.setHex(colorHex);
    this.colors[i3] = this._tmpColor.r;
    this.colors[i3 + 1] = this._tmpColor.g;
    this.colors[i3 + 2] = this._tmpColor.b;

    this.meta[i4] = this.uniforms.uTime.value;
    this.meta[i4 + 1] = life;
    this.meta[i4 + 2] = size;
    this.meta[i4 + 3] = mode ?? this.modeDefault;

    this.extra[i4] = gravity;
    this.extra[i4 + 1] = drag;
    this.extra[i4 + 2] = floorY;
    this.extra[i4 + 3] = Math.random();

    this._dirty = true;
  }

  update(dt) {
    this.uniforms.uTime.value += dt;
    if (this._dirty) {
      this.posAttr.needsUpdate = true;
      this.velAttr.needsUpdate = true;
      this.colAttr.needsUpdate = true;
      this.metaAttr.needsUpdate = true;
      this.extraAttr.needsUpdate = true;
      this._dirty = false;
    }
  }

  setPixelRatio(pr) {
    this.uniforms.uPixelRatio.value = pr;
  }
}

export class GpuParticleSystem {
  constructor(scene) {
    // 1,400 additive glow/fireball/spark/plasma/crystal slots + 1,000 alpha smoke/splash/foam slots = 2 DRAW CALLS!
    this.additive = new GpuParticlePool(scene, 1400, { blending: THREE.AdditiveBlending, renderOrder: 7, modeDefault: 0 });
    this.alpha = new GpuParticlePool(scene, 1000, { blending: THREE.NormalBlending, renderOrder: 6, modeDefault: 1 });
  }

  spawnAdditive(opts) { this.additive.spawn(opts); }
  spawnAlpha(opts) { this.alpha.spawn(opts); }

  update(dt) {
    this.additive.update(dt);
    this.alpha.update(dt);
  }

  setPixelRatio(pr) {
    this.additive.setPixelRatio(pr);
    this.alpha.setPixelRatio(pr);
  }

  get capacity() {
    return this.additive.capacity + this.alpha.capacity;
  }
}
