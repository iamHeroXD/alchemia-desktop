import * as THREE from 'three';

/**
 * Procedural Borosilicate Fracture & Debris Physics Engine.
 * Generates jagged beveled glass shards in a SINGLE InstancedMesh pool (1 draw call)
 * plus a small scorch-mark decal pool. Triggers on energetic explosions/thermal shock.
 */
function buildProceduralShardGeo() {
  const s = new THREE.Shape();
  s.moveTo(-0.014, -0.008);
  s.lineTo(0.016, -0.011);
  s.lineTo(0.009, 0.014);
  s.lineTo(-0.006, 0.011);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.0028,
    bevelEnabled: true,
    bevelThickness: 0.0008,
    bevelSize: 0.0007,
    bevelSegments: 1
  });
  geo.center();
  return geo;
}

function makeScorchTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size * 0.48);
  g.addColorStop(0, 'rgba(12,12,14,0.88)');
  g.addColorStop(0.45, 'rgba(32,26,20,0.52)');
  g.addColorStop(0.75, 'rgba(55,45,35,0.18)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ProceduralDestructionSystem {
  constructor(scene, placeSurfaces = [], entities = null) {
    this.scene = scene;
    this.placeSurfaces = placeSurfaces;
    this.entities = entities;
    this.maxShards = 180;
    this.shards = [];
    this.brokenVessels = [];
    this.scorches = [];

    const shardGeo = buildProceduralShardGeo();
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbe9fa,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.84,
      clearcoat: 1.0,
      envMapIntensity: 1.25
    });

    this.instanced = new THREE.InstancedMesh(shardGeo, shardMat, this.maxShards);
    this.instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.instanced.frustumCulled = false;

    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.maxShards; i++) {
      this.instanced.setMatrixAt(i, zero);
      this.shards.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        angVel: new THREE.Vector3(),
        scale: new THREE.Vector3(1, 1, 1),
        age: 0,
        maxAge: 10,
        restY: 0.935
      });
    }
    this.instanced.instanceMatrix.needsUpdate = true;
    this.scene.add(this.instanced);

    this.scorchGeo = new THREE.CircleGeometry(0.22, 24);
    this.scorchTex = makeScorchTexture();

    this._dummy = new THREE.Object3D();
    this._color = new THREE.Color();
    this._cursor = 0;
  }

  _findFloorY(x, z, fallback = 0.0) {
    for (const s of this.placeSurfaces) {
      if (x >= s.minX - 0.15 && x <= s.maxX + 0.15 && z >= s.minZ - 0.15 && z <= s.maxZ + 0.15) {
        return s.y + 0.004;
      }
    }
    return fallback + 0.004;
  }

  shatterVessel(vessel, intensity = 1.0, tintHex = 0xcbe9fa, vfxSystem = null) {
    if (!vessel || vessel._shattered || !vessel.mesh?.visible) return false;
    const wp = vessel.mesh.getWorldPosition(new THREE.Vector3());
    const restY = this._findFloorY(wp.x, wp.z, 0.0);

    // Drain pending VFX BEFORE clearing mixture so user always sees the ignition/flash/smoke burst!
    if (vfxSystem && vessel.mixture.pendingVfx?.length > 0) {
      while (vessel.mixture.pendingVfx.length > 0) {
        const ev = vessel.mixture.pendingVfx.shift();
        vfxSystem.trigger(ev.kind, wp, ev.color, ev.count);
      }
    }

    // Hide intact vessel and add clickable cleanup/replace marker at the broken glass spot
    vessel._shattered = true;
    vessel.mesh.visible = false;
    vessel.mixture.clear();
    vessel.updateVisuals();

    const cleanupGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.06, 12);
    const cleanupMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.08, depthWrite: false });
    const cleanupMesh = new THREE.Mesh(cleanupGeo, cleanupMat);
    cleanupMesh.position.set(wp.x, restY + 0.03, wp.z);
    const entry = { vessel, respawnIn: 24.0, cleanupMesh, entity: null };
    const cleanupEnt = {
      type: 'broken_glass',
      name: `Broken ${vessel.name}`,
      badge: 'CLEANUP',
      mesh: cleanupMesh,
      getDetails: () => 'Thermal-shock / overpressure fracture.\nPress [E] to sweep shards & replace just this vessel.',
      getActions: () => ['[E] Sweep & Replace Glassware'],
      interact: (player) => {
        this.restoreVessel(entry);
        player.notify(`Swept broken shards and replaced ${vessel.name}.`);
      }
    };
    cleanupMesh.userData.entity = cleanupEnt;
    entry.entity = cleanupEnt;
    this.scene.add(cleanupMesh);
    if (this.entities) this.entities.push(cleanupEnt);
    this.brokenVessels.push(entry);

    // Spawn 24 procedurally tumbled faceted borosilicate glass shards
    const count = 24;
    for (let i = 0; i < count; i++) {
      const idx = this._cursor;
      this._cursor = (this._cursor + 1) % this.maxShards;
      const sh = this.shards[idx];
      const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const spd = (0.75 + Math.random() * 1.9) * intensity;

      sh.active = true;
      sh.pos.set(wp.x + (Math.random() - 0.5) * 0.06, wp.y + 0.05 + Math.random() * 0.08, wp.z + (Math.random() - 0.5) * 0.06);
      sh.vel.set(Math.cos(ang) * spd, (1.1 + Math.random() * 2.1) * intensity, Math.sin(ang) * spd);
      sh.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      sh.angVel.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18);
      const sx = 0.65 + Math.random() * 1.35;
      const sy = 0.55 + Math.random() * 1.25;
      sh.scale.set(sx, sy, 0.8 + Math.random() * 0.8);
      sh.age = 0;
      sh.maxAge = 9.5 + Math.random() * 4.5;
      sh.restY = restY;

      this._color.setHex(i % 4 === 0 ? 0xe0f2fe : tintHex);
      this.instanced.setColorAt?.(idx, this._color);
    }
    if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;

    // Add scorch mark decal on bench/floor beneath ruptured vessel
    const mat = new THREE.MeshBasicMaterial({
      map: this.scorchTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });
    const decal = new THREE.Mesh(this.scorchGeo, mat);
    decal.rotation.x = -Math.PI / 2;
    decal.position.set(wp.x, restY + 0.001, wp.z);
    decal.scale.setScalar(0.85 + Math.random() * 0.45);
    this.scene.add(decal);
    this.scorches.push({ mesh: decal, age: 0, maxAge: 18.0 });
    if (this.scorches.length > 6) {
      const old = this.scorches.shift();
      this.scene.remove(old.mesh);
      old.mesh.material.dispose();
    }

    if (vfxSystem) {
      vfxSystem.trigger('smoke', wp, 0xd4d4d8, 8);
      vfxSystem.trigger('sparks', wp, 0xfef08a, 14);
      vfxSystem.trigger('shockwave', wp, 0xf97316, 1);
      vfxSystem.shakeIntensity = Math.max(vfxSystem.shakeIntensity, 0.032);
    }
    return true;
  }

  restoreVessel(bv) {
    bv.vessel._shattered = false;
    bv.vessel.mesh.visible = true;
    if (bv.cleanupMesh) {
      this.scene.remove(bv.cleanupMesh);
      bv.cleanupMesh.geometry.dispose();
      bv.cleanupMesh.material.dispose();
    }
    if (bv.entity && this.entities) {
      const idx = this.entities.indexOf(bv.entity);
      if (idx !== -1) this.entities.splice(idx, 1);
    }
    const bi = this.brokenVessels.indexOf(bv);
    if (bi !== -1) this.brokenVessels.splice(bi, 1);
  }

  restoreAll() {
    for (const bv of [...this.brokenVessels]) {
      this.restoreVessel(bv);
    }
    this.brokenVessels = [];
    for (const sh of this.shards) {
      sh.active = false;
    }
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.maxShards; i++) this.instanced.setMatrixAt(i, zero);
    this.instanced.instanceMatrix.needsUpdate = true;
    for (const sc of this.scorches) {
      this.scene.remove(sc.mesh);
      sc.mesh.material.dispose();
    }
    this.scorches = [];
  }

  update(dt) {
    // Auto-replace shattered glassware after cooldown so students are never soft-locked
    for (let i = this.brokenVessels.length - 1; i >= 0; i--) {
      const bv = this.brokenVessels[i];
      bv.respawnIn -= dt;
      if (bv.respawnIn <= 0) {
        this.restoreVessel(bv);
      }
    }

    let moved = false;
    for (let i = 0; i < this.maxShards; i++) {
      const sh = this.shards[i];
      if (!sh.active) continue;
      moved = true;
      sh.age += dt;
      if (sh.age >= sh.maxAge) {
        sh.active = false;
        this._dummy.position.set(0, -50, 0);
        this._dummy.scale.set(0, 0, 0);
        this._dummy.updateMatrix();
        this.instanced.setMatrixAt(i, this._dummy.matrix);
        continue;
      }

      sh.vel.y -= 9.8 * dt;
      sh.pos.addScaledVector(sh.vel, dt);
      sh.rot.x += sh.angVel.x * dt;
      sh.rot.y += sh.angVel.y * dt;
      sh.rot.z += sh.angVel.z * dt;

      const surfaceY = this._findFloorY(sh.pos.x, sh.pos.z, 0.0);
      if (sh.pos.y < surfaceY) {
        sh.pos.y = surfaceY;
        sh.vel.y = Math.abs(sh.vel.y) * 0.28;
        sh.vel.x *= 0.62;
        sh.vel.z *= 0.62;
        sh.angVel.multiplyScalar(0.56);
        if (Math.abs(sh.vel.y) < 0.08) sh.vel.y = 0;
      }

      const fade = sh.age > sh.maxAge * 0.78 ? 1 - (sh.age - sh.maxAge * 0.78) / (sh.maxAge * 0.22) : 1;
      this._dummy.position.copy(sh.pos);
      this._dummy.rotation.copy(sh.rot);
      this._dummy.scale.copy(sh.scale).multiplyScalar(Math.max(0.001, fade));
      this._dummy.updateMatrix();
      this.instanced.setMatrixAt(i, this._dummy.matrix);
    }
    if (moved) this.instanced.instanceMatrix.needsUpdate = true;

    for (let i = this.scorches.length - 1; i >= 0; i--) {
      const sc = this.scorches[i];
      sc.age += dt;
      if (sc.age >= sc.maxAge) {
        this.scene.remove(sc.mesh);
        sc.mesh.material.dispose();
        this.scorches.splice(i, 1);
      } else if (sc.age > sc.maxAge * 0.7) {
        sc.mesh.material.opacity = 0.72 * (1 - (sc.age - sc.maxAge * 0.7) / (sc.maxAge * 0.3));
      }
    }
  }
}
