import * as THREE from 'three';

/**
 * Lightweight GPU Instancing Batcher.
 * Collects static transforms (pos, rot, scale, optional color) and emits a single
 * THREE.InstancedMesh per geometry/material pair — slashes hundreds of draw calls to 1.
 */
export class InstancedBatch {
  constructor(geometry, material, { castShadow = false, receiveShadow = false } = {}) {
    this.geometry = geometry;
    this.material = material;
    this.castShadow = castShadow;
    this.receiveShadow = receiveShadow;
    this.items = [];
  }

  add(pos, rot = null, scale = null, colorHex = null) {
    this.items.push({ pos, rot, scale, colorHex });
  }

  build(scene) {
    if (this.items.length === 0) return null;
    const mesh = new THREE.InstancedMesh(this.geometry, this.material, this.items.length);
    mesh.castShadow = this.castShadow;
    mesh.receiveShadow = this.receiveShadow;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();

    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      dummy.position.set(it.pos[0], it.pos[1], it.pos[2]);
      if (it.rot) dummy.rotation.set(it.rot[0], it.rot[1], it.rot[2]);
      else dummy.rotation.set(0, 0, 0);
      if (it.scale) dummy.scale.set(it.scale[0], it.scale[1], it.scale[2]);
      else dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (it.colorHex != null) {
        col.setHex(it.colorHex);
        mesh.setColorAt(i, col);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    scene.add(mesh);
    return mesh;
  }
}

/**
 * Procedural Cleanroom Architectural Space-Frame Trusses & Overhead Gas/Vacuum Conduits.
 * Uses GPU instancing for truss struts and CatmullRomCurve3 + TubeGeometry for routed pipes.
 */
export function buildProceduralOverheadInfrastructure(scene, steelMat, darkMetalMat) {
  // 1. Instanced ceiling steel truss chords + diagonal bracing across X=[-12,12]
  const chordGeo = new THREE.BoxGeometry(24.8, 0.045, 0.045);
  const strutGeo = new THREE.BoxGeometry(0.028, 0.36, 0.028);
  const chordBatch = new InstancedBatch(chordGeo, darkMetalMat);
  const strutBatch = new InstancedBatch(strutGeo, steelMat);

  for (const tz of [-7.6, -2.5, 2.5, 7.6]) {
    chordBatch.add([0, 4.06, tz]);
    chordBatch.add([0, 3.82, tz]);
    for (let sx = -11.2; sx <= 11.2; sx += 1.4) {
      strutBatch.add([sx, 3.94, tz], [0, 0, sx % 2.8 < 1.4 ? 0.56 : -0.56]);
    }
  }
  chordBatch.build(scene);
  strutBatch.build(scene);

  // 2. Procedurally routed gas supply conduits (N2 slate, O2 green, H2 crimson, Vacuum blue-steel)
  const makePipe = (pts, colorHex, radius = 0.022) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const geo = new THREE.TubeGeometry(curve, 28, radius, 8, false);
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.38, metalness: 0.65 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    return mesh;
  };

  // N2 line from cylinder rack (-10.4, 1.55, -9.45) to central & fume hood manifold
  makePipe([[-10.4, 1.55, -9.45], [-10.4, 3.74, -9.45], [-4.0, 3.74, -9.45], [3.6, 3.74, -9.45], [10.2, 3.74, -9.45]], 0x334155, 0.024);
  // O2 line (muted lab green)
  makePipe([[-10.85, 1.55, -9.45], [-10.85, 3.68, -9.45], [-6.0, 3.68, -9.45], [0.0, 3.68, -5.2], [0.0, 3.68, 0.1]], 0x166534, 0.022);
  // H2 line (muted safety red)
  makePipe([[-11.3, 1.55, -9.45], [-11.3, 3.62, -9.45], [6.9, 3.62, -9.45]], 0x991b1b, 0.02);
  // Overhead vacuum bus bridging both central islands
  makePipe([[0, 3.86, -8.8], [0, 3.86, 0.1], [0, 3.86, 4.4]], 0x0369a1, 0.02);

  // Brass pipe hanger clamps along main header (instanced!)
  const clampGeo = new THREE.TorusGeometry(0.032, 0.006, 6, 12);
  const clampBatch = new InstancedBatch(clampGeo, new THREE.MeshStandardMaterial({ color: 0xb08b46, roughness: 0.34, metalness: 0.8 }));
  for (let cx = -10; cx <= 10; cx += 2.5) {
    clampBatch.add([cx, 3.74, -9.45], [0, Math.PI / 2, 0]);
  }
  clampBatch.build(scene);
}
