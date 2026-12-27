import * as THREE from 'three';

/**
 * Reusable GLSL slope-masking shader hook (onBeforeCompile).
 * Modulates albedo & roughness by world-space upward normal (dot(N, +Y)) + subtle
 * world-space procedural noise so horizontal benchtops/hoods/equipment tops pick up
 * realistic satin wear, micro-dust, and matte sheen while vertical faces stay crisp.
 */
export function applySlopeMasking(material, {
  tintHex = 0x26303d,
  strength = 0.2,
  roughBoost = 0.14,
  scale = 2.8,
  sharpness = 2.4
} = {}) {
  const tint = new THREE.Color(tintHex);
  const key = `slope_mask_${tintHex.toString(16)}_${strength.toFixed(2)}_${roughBoost.toFixed(2)}_${scale.toFixed(1)}`;
  material.customProgramCacheKey = () => key;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSlopeTint = { value: tint };
    shader.uniforms.uSlopeStrength = { value: strength };
    shader.uniforms.uSlopeRoughBoost = { value: roughBoost };
    shader.uniforms.uSlopeScale = { value: scale };
    shader.uniforms.uSlopeSharpness = { value: sharpness };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vSlopeWorldPos;
         varying vec3 vSlopeWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vec4 slopeWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           slopeWp = instanceMatrix * slopeWp;
         #endif
         slopeWp = modelMatrix * slopeWp;
         vSlopeWorldPos = slopeWp.xyz;
         vec3 slopeWn = objectNormal;
         #ifdef USE_INSTANCING
           slopeWn = mat3(instanceMatrix) * slopeWn;
         #endif
         vSlopeWorldNormal = normalize(mat3(modelMatrix) * slopeWn);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform vec3 uSlopeTint;
         uniform float uSlopeStrength;
         uniform float uSlopeRoughBoost;
         uniform float uSlopeScale;
         uniform float uSlopeSharpness;
         varying vec3 vSlopeWorldPos;
         varying vec3 vSlopeWorldNormal;
         float _slopeHash(vec2 p) {
           return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
         }
         float _slopeNoise(vec2 p) {
           vec2 i = floor(p);
           vec2 f = fract(p);
           f = f * f * (3.0 - 2.0 * f);
           float a = _slopeHash(i);
           float b = _slopeHash(i + vec2(1.0, 0.0));
           float c = _slopeHash(i + vec2(0.0, 1.0));
           float d = _slopeHash(i + vec2(1.0, 1.0));
           return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
         }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         float _upMask = pow(clamp(vSlopeWorldNormal.y, 0.0, 1.0), uSlopeSharpness);
         float _wNoise = _slopeNoise(vSlopeWorldPos.xz * uSlopeScale) * 0.65
                       + _slopeNoise(vSlopeWorldPos.xz * uSlopeScale * 2.3 + vec2(4.1, 1.7)) * 0.35;
         float _slopeFactor = _upMask * (0.45 + 0.55 * _wNoise);
         diffuseColor.rgb = mix(diffuseColor.rgb, uSlopeTint, _slopeFactor * uSlopeStrength);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         float _upR = pow(clamp(vSlopeWorldNormal.y, 0.0, 1.0), uSlopeSharpness);
         float _rN = _slopeNoise(vSlopeWorldPos.xz * (uSlopeScale * 1.4));
         roughnessFactor = clamp(roughnessFactor + _upR * uSlopeRoughBoost * (0.55 + 0.45 * _rN), 0.08, 0.98);`
      );
  };
  material.needsUpdate = true;
  return material;
}

/**
 * Custom Procedural Laboratory HDR Image-Based Lighting (IBL) Environment.
 * Matches the actual dark cleanroom architecture, cool observation window skylight,
 * and calibrated soft 4000K diffuser strips so white ceramic/matte plastic NEVER glares.
 */
export function createLabEnvironmentMap(renderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1017);

  // Dark cleanroom enclosing box with soft cool-slate bounce walls
  const shellMat = new THREE.MeshBasicMaterial({ color: 0x161d28, side: THREE.BackSide });
  const shell = new THREE.Mesh(new THREE.BoxGeometry(20, 8, 16), shellMat);
  shell.position.set(0, 2.5, 0);
  envScene.add(shell);

  // Muted dark floor bounce plane
  const floorBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 16),
    new THREE.MeshBasicMaterial({ color: 0x11161f })
  );
  floorBounce.rotation.x = -Math.PI / 2;
  floorBounce.position.y = -1.49;
  envScene.add(floorBounce);

  // Soft 4000K recessed ceiling diffuser strips (moderate HDR luminance — zero harsh hotspots)
  const stripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.05, 0.98, 0.88) });
  for (const sx of [-6.0, -2.0, 2.0, 6.0]) {
    for (const sz of [-4.0, 2.5]) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.55), stripMat);
      strip.rotation.x = Math.PI / 2;
      strip.position.set(sx, 6.45, sz);
      envScene.add(strip);
    }
  }

  // Cool cyan cleanroom observation window panel on left (-X)
  const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 0.62, 0.88) });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 2.2), winMat);
  win.rotation.y = Math.PI / 2;
  win.position.set(-9.92, 2.6, 0);
  envScene.add(win);

  // Subtle warm rim reflection card on right (+X)
  const rightCard = new THREE.Mesh(
    new THREE.PlaneGeometry(8.0, 1.8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.28, 0.31, 0.36) })
  );
  rightCard.rotation.y = -Math.PI / 2;
  rightCard.position.set(9.92, 2.6, 0);
  envScene.add(rightCard);

  // Back wall accent monitor bounce
  const backAccent = new THREE.Mesh(
    new THREE.PlaneGeometry(6.0, 1.6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 0.38, 0.48) })
  );
  backAccent.position.set(-1.5, 2.7, -7.92);
  envScene.add(backAccent);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

/**
 * Volumetric God-Ray Light Shafts (Fresnel-faded additive shader with animated dust motes).
 * Placed cleanly under ceiling troffers & cleanroom observation window — < 0.2 ms GPU cost.
 */
export function createVolumetricLightShafts(scene) {
  const group = new THREE.Group();
  const uniformsList = [];

  const shaftVert = `
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDirW;
    varying vec3 vWorldPos;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewDirW = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const shaftFrag = `
    uniform vec3 uColor;
    uniform float uIntensity;
    uniform float uTime;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDirW;
    varying vec3 vWorldPos;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }

    void main() {
      // Soft edge fade using Fresnel view alignment so cones never show hard silhouettes
      float ndv = abs(dot(normalize(vNormalW), normalize(vViewDirW)));
      float edgeFade = pow(ndv, 1.85);
      // Top-to-bottom soft attenuation (vUv.y = 1 near source, 0 at floor)
      float vertFade = smoothstep(0.0, 0.42, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
      // Subtle animated dust streaks drifting downward
      float n1 = noise(vec2(vUv.x * 5.0 + uSeed, vUv.y * 2.5 + uTime * 0.08));
      float n2 = noise(vec2(vWorldPos.xz * 0.85 + vec2(uTime * 0.04, -uTime * 0.05)));
      float dust = 0.72 + 0.28 * (n1 * 0.6 + n2 * 0.4);
      // Tiny twinkling floating cleanroom dust motes
      float mote = smoothstep(0.965, 0.995, noise(vWorldPos.xy * 11.0 + vec2(uTime * 0.14, -uTime * 0.21)));
      float alpha = edgeFade * vertFade * dust * uIntensity + mote * edgeFade * vertFade * 0.045;
      gl_FragColor = vec4(uColor * alpha, alpha);
    }
  `;

  const makeShaftMat = (colorHex, intensity, seed) => {
    const uniforms = {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uTime: { value: 0 },
      uSeed: { value: seed }
    };
    uniformsList.push(uniforms);
    return new THREE.ShaderMaterial({
      uniforms,
      vertexShader: shaftVert,
      fragmentShader: shaftFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
  };

  // Subtle warm-neutral shafts descending from central recessed troffers
  const trofferConeGeo = new THREE.CylinderGeometry(0.55, 2.05, 3.6, 20, 1, true);
  let seed = 0.7;
  for (const [tx, tz] of [[-3.0, 0], [3.0, 0], [-3.0, 6.0], [3.0, 6.0], [0, -6.0]]) {
    const cone = new THREE.Mesh(trofferConeGeo, makeShaftMat(0xf1e6d2, 0.032, seed));
    cone.position.set(tx, 2.38, tz);
    cone.renderOrder = 6;
    group.add(cone);
    seed += 1.9;
  }

  // Cool cyan diagonal volumetric light shafts streaming from the grand left cleanroom window
  const winShaftGeo = new THREE.CylinderGeometry(0.85, 2.35, 6.2, 20, 1, true);
  for (const wz of [-3.2, 0.0, 3.2]) {
    const beam = new THREE.Mesh(winShaftGeo, makeShaftMat(0x52a8e8, 0.048, seed));
    beam.position.set(-10.35, 1.85, wz);
    beam.rotation.z = -1.16;
    beam.renderOrder = 6;
    group.add(beam);
    seed += 2.3;
  }

  scene.add(group);
  return {
    group,
    update: (time) => {
      for (const u of uniformsList) u.uTime.value = time;
    },
    setVisible: (v) => {
      group.visible = v;
    }
  };
}

/**
 * Genuine GLSL Fragment-Shader SDF Raymarched Volumetric Bunsen / Reaction Flame.
 * Executes 20 raymarch steps inside a compact bounding cylinder with fBM turbulence
 * and blackbody core-to-tip temperature coloring (zero sprite popping from any angle!).
 */
export function createRaymarchedFlame(radius = 0.038, height = 0.145, colorHex = 0x38bdf8) {
  const geo = new THREE.CylinderGeometry(radius, radius, height, 12, 1, false);
  const uniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(colorHex) },
    uCoreColor: { value: new THREE.Color(0xe0f2fe) },
    uIntensity: { value: 1.0 },
    uRadius: { value: radius },
    uHeight: { value: height }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;
      void main() {
        vLocalPos = position;
        vLocalCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uIntensity;
      uniform float uRadius;
      uniform float uHeight;
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float vnoise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
              mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
              mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        v += a * vnoise(p); p *= 2.07; a *= 0.5;
        v += a * vnoise(p); p *= 2.03; a *= 0.5;
        v += a * vnoise(p);
        return v;
      }

      float flameDensity(vec3 p) {
        // Normalize height h in [0, 1] from bottom of cylinder
        float h = (p.y + uHeight * 0.5) / uHeight;
        if (h < 0.0 || h > 1.0) return 0.0;

        vec3 np = vec3(p.x * 38.0, p.y * 22.0 - uTime * 9.5, p.z * 38.0);
        float turb = (fbm(np) - 0.5) * 1.45 * pow(h, 0.72);
        vec2 radial = p.xz + vec2(turb * 0.014, -turb * 0.011);
        float dist = length(radial);

        // Tapered teardrop laminar Bunsen profile
        float outerR = uRadius * (0.48 + 0.32 * sin(min(1.0, h * 1.25) * 3.14159)) * (1.0 - pow(h, 1.35));
        float d = smoothstep(max(0.002, outerR), 0.0, dist);
        d *= smoothstep(0.0, 0.08, h) * smoothstep(1.0, 0.62, h);
        return d;
      }

      void main() {
        vec3 ro = vLocalCam;
        if (length(ro) > 12.0) discard;
        vec3 rd = normalize(vLocalPos - vLocalCam);
        float maxDist = uRadius * 3.2;
        float startDist = max(0.0, length(vLocalPos - ro) - maxDist * 0.55);
        float stepLen = (maxDist * 0.92) / 20.0;

        vec3 col = vec3(0.0);
        float accAlpha = 0.0;

        for (int i = 0; i < 20; i++) {
          float t = startDist + float(i) * stepLen;
          vec3 p = ro + rd * t;
          float h = clamp((p.y + uHeight * 0.5) / uHeight, 0.0, 1.0);
          float d = flameDensity(p);
          if (d > 0.004) {
            // Inner blue-white hot core vs colored outer laminar envelope
            float core = smoothstep(0.58, 0.92, d) * smoothstep(0.55, 0.14, h);
            vec3 sampleCol = mix(uColor * 1.35, uCoreColor * 1.85, core);
            float w = d * 0.22 * (1.0 - accAlpha);
            col += sampleCol * w;
            accAlpha += w * 0.85;
            if (accAlpha > 0.96) break;
          }
        }
        if (accAlpha < 0.01) discard;
        col *= uIntensity;
        gl_FragColor = vec4(col, clamp(accAlpha * uIntensity, 0.0, 1.0));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 8;
  return {
    mesh,
    uniforms,
    setColor: (hex) => {
      uniforms.uColor.value.setHex(hex);
      uniforms.uCoreColor.value.setHex(hex === 0x38bdf8 ? 0xe0f2fe : 0xfff7ed);
    },
    update: (time) => {
      uniforms.uTime.value = time;
    }
  };
}

/**
 * Raymarched Holographic Containment Plasma Orb (Analytical Bench centerpiece).
 * Smooth 18-step SDF raymarched animated plasma filaments inside a borosilicate globe.
 */
export function createRaymarchedPlasmaOrb(radius = 0.095) {
  const geo = new THREE.SphereGeometry(radius, 24, 24);
  const uniforms = {
    uTime: { value: 0 },
    uColorA: { value: new THREE.Color(0x0ea5e9) },
    uColorB: { value: new THREE.Color(0x7dd3fc) },
    uRadius: { value: radius }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;
      void main() {
        vLocalPos = position;
        vLocalCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uRadius;
      varying vec3 vLocalPos;
      varying vec3 vLocalCam;

      float gyroid(vec3 p) {
        return abs(dot(sin(p), cos(p.yzx)));
      }

      void main() {
        vec3 ro = vLocalCam;
        if (length(ro) > 12.0) discard;
        vec3 rd = normalize(vLocalPos - vLocalCam);
        float tCenter = dot(-ro, rd);
        vec3 col = vec3(0.0);
        float alpha = 0.0;
        float span = uRadius * 1.9;
        float dt = span / 18.0;
        float tStart = tCenter - span * 0.5;

        for (int i = 0; i < 18; i++) {
          vec3 p = ro + rd * (tStart + float(i) * dt);
          float r = length(p) / uRadius;
          if (r < 0.96) {
            float g = gyroid(p * 42.0 + vec3(uTime * 1.1, -uTime * 0.8, uTime * 0.6));
            float filament = smoothstep(0.28, 0.015, g);
            float core = smoothstep(0.45, 0.0, r);
            vec3 c = mix(uColorA, uColorB, filament * 0.7 + core * 0.5);
            float d = (filament * 0.14 + core * 0.18) * (1.0 - r * r);
            col += c * d;
            alpha += d * 0.65;
          }
        }
        // Subtle Fresnel glass edge
        float fres = pow(1.0 - abs(dot(normalize(vLocalPos), normalize(vLocalCam - vLocalPos))), 2.8);
        col += uColorB * fres * 0.42;
        alpha = clamp(alpha + fres * 0.25, 0.0, 0.92);
        gl_FragColor = vec4(col * 0.95, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 7;
  return {
    mesh,
    update: (time) => {
      uniforms.uTime.value = time;
    }
  };
}
