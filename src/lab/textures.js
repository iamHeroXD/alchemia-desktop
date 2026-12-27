import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createFloorTextures() {
  const size = 512;
  const colorCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);
  const ctx = colorCanvas.getContext('2d');
  const rctx = roughCanvas.getContext('2d');
  const bctx = bumpCanvas.getContext('2d');

  // Eye-comfortable dark slate terrazzo floor (satin matte PBR roughness — zero glare hotspots)
  ctx.fillStyle = '#242b36';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#b4b4b4';
  rctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4800; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 0.8 + Math.random() * 2.2;
    const base = 30 + Math.floor(Math.random() * 30);
    ctx.fillStyle = `rgb(${base},${base + 5},${base + 11})`;
    ctx.fillRect(x, y, r, r);

    const rs = 152 + Math.floor(Math.random() * 58);
    rctx.fillStyle = `rgb(${rs},${rs},${rs})`;
    rctx.fillRect(x, y, r, r);

    const bs = 115 + Math.floor(Math.random() * 28);
    bctx.fillStyle = `rgb(${bs},${bs},${bs})`;
    bctx.fillRect(x, y, r, r);
  }

  // Tile seams with subtle bevel
  ctx.strokeStyle = 'rgba(12, 16, 22, 0.72)';
  ctx.lineWidth = 3;
  rctx.strokeStyle = '#d0d0d0';
  rctx.lineWidth = 4;
  bctx.strokeStyle = '#282828';
  bctx.lineWidth = 5;

  for (const pos of [0, size / 2]) {
    for (const c of [ctx, rctx, bctx]) {
      c.beginPath();
      c.moveTo(pos, 0);
      c.lineTo(pos, size);
      c.moveTo(0, pos);
      c.lineTo(size, pos);
      c.stroke();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(13, 10);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(13, 10);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(13, 10);

  return { map, roughnessMap, bumpMap };
}

export function createBenchtopTextures() {
  const size = 512;
  const colorCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);
  const ctx = colorCanvas.getContext('2d');
  const rctx = roughCanvas.getContext('2d');
  const bctx = bumpCanvas.getContext('2d');

  ctx.fillStyle = '#151b24';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#bdbdbd';
  rctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4800; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const s = 1 + Math.random() * 2.2;
    const v = 17 + Math.floor(Math.random() * 19);
    ctx.fillStyle = `rgb(${v},${v + 5},${v + 12})`;
    ctx.fillRect(x, y, s, s);

    const rv = 166 + Math.floor(Math.random() * 52);
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rctx.fillRect(x, y, s, s);

    const bv = 114 + Math.floor(Math.random() * 26);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, s, s);
  }

  // Subtle epoxy bench joint lines
  ctx.strokeStyle = 'rgba(7, 10, 14, 0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(5, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(5, 2);

  return { map, roughnessMap, bumpMap };
}

export function createCabinetWoodTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const b = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Sci-Fi Powder-Coated Brushed Charcoal / Titanium Laboratory Cabinetry
  ctx.fillStyle = '#1b222c';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const brush = Math.sin(y * 0.25) * 3 + Math.random() * 5;
    const r = 24 + brush;
    const g = 31 + brush * 1.1;
    const bl = 42 + brush * 1.25;
    ctx.fillStyle = `rgb(${r},${g},${bl})`;
    ctx.fillRect(0, y, size, 1);

    const bv = 124 + brush * 1.4;
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, size, 1);
  }
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

export function createWallUpperTextures() {
  const size = 512;
  const c = makeCanvas(size, size);
  const b = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Architectural matte warm concrete/slate panels (non-glaring!)
  ctx.fillStyle = '#37404c';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#828282';
  bctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = 48 + Math.floor(Math.random() * 20);
    ctx.fillStyle = `rgb(${v},${v + 6},${v + 14})`;
    ctx.fillRect(x, y, 2, 2);

    const bv = 114 + Math.floor(Math.random() * 28);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Architectural panel seams
  ctx.strokeStyle = 'rgba(20, 25, 32, 0.72)';
  ctx.lineWidth = 4;
  bctx.strokeStyle = '#303030';
  bctx.lineWidth = 5;
  for (const target of [ctx, bctx]) {
    target.strokeRect(2, 2, size - 4, size - 4);
    target.beginPath();
    target.moveTo(size / 2, 0);
    target.lineTo(size / 2, size);
    target.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(8, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(8, 2);

  return { map, bumpMap };
}

export function createWallTileTextures() {
  const size = 512;
  const c = makeCanvas(size, size);
  const b = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Deep slate-graphite laboratory ceramic subway tiles
  ctx.fillStyle = '#202630';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#b4b4b4';
  bctx.fillRect(0, 0, size, size);

  const stepX = 128;
  const stepY = 64;
  for (let y = 0; y < size; y += stepY) {
    const offset = ((y / stepY) % 2) * (stepX / 2);
    for (let x = -stepX; x < size + stepX; x += stepX) {
      const shade = 34 + Math.floor(Math.random() * 10);
      ctx.fillStyle = `rgb(${shade},${shade + 6},${shade + 14})`;
      ctx.fillRect(x + offset + 3, y + 3, stepX - 6, stepY - 6);
    }
  }

  ctx.strokeStyle = '#141920';
  ctx.lineWidth = 3;
  bctx.strokeStyle = '#303030';
  bctx.lineWidth = 5;

  for (let y = 0; y < size; y += stepY) {
    for (const target of [ctx, bctx]) {
      target.beginPath();
      target.moveTo(0, y);
      target.lineTo(size, y);
      target.stroke();
    }
    const offset = ((y / stepY) % 2) * (stepX / 2);
    for (let x = offset; x <= size; x += stepX) {
      for (const target of [ctx, bctx]) {
        target.beginPath();
        target.moveTo(x, y);
        target.lineTo(x, y + stepY);
        target.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(11, 2.5);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(11, 2.5);

  return { map, bumpMap };
}

export function createCeilingTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#222833';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#161b23';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, size - 4, size - 4);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 11);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBrushedSteelTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9aa6b5';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const v = 138 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgb(${v},${v + 5},${v + 10})`;
    ctx.fillRect(0, y, size, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPeriodicTableTexture() {
  const c = makeCanvas(1024, 580);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0e131b';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, c.width - 20, c.height - 20);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 30px Segoe UI, sans-serif';
  ctx.fillText('PERIODIC TABLE OF THE ELEMENTS', 32, 54);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '15px Segoe UI, sans-serif';
  ctx.fillText('NORTHWIND STUDIO • ALCHEMIA IUPAC REFERENCE', 34, 78);

  const elements = [
    [1,1,'H','#38bdf8'],[18,1,'He','#a78bfa'],
    [1,2,'Li','#ef4444'],[2,2,'Be','#f97316'],[13,2,'B','#eab308'],[14,2,'C','#22c55e'],[15,2,'N','#22c55e'],[16,2,'O','#22c55e'],[17,2,'F','#14b8a6'],[18,2,'Ne','#a78bfa'],
    [1,3,'Na','#ef4444'],[2,3,'Mg','#f97316'],[13,3,'Al','#06b6d4'],[14,3,'Si','#eab308'],[15,3,'P','#22c55e'],[16,3,'S','#22c55e'],[17,3,'Cl','#14b8a6'],[18,3,'Ar','#a78bfa'],
    [1,4,'K','#ef4444'],[2,4,'Ca','#f97316'],[3,4,'Sc','#3b82f6'],[4,4,'Ti','#3b82f6'],[5,4,'V','#3b82f6'],[6,4,'Cr','#3b82f6'],[7,4,'Mn','#3b82f6'],[8,4,'Fe','#3b82f6'],[9,4,'Co','#3b82f6'],[10,4,'Ni','#3b82f6'],[11,4,'Cu','#3b82f6'],[12,4,'Zn','#3b82f6'],[13,4,'Ga','#06b6d4'],[14,4,'Ge','#eab308'],[15,4,'As','#eab308'],[16,4,'Se','#22c55e'],[17,4,'Br','#14b8a6'],[18,4,'Kr','#a78bfa'],
    [1,5,'Rb','#ef4444'],[2,5,'Sr','#f97316'],[3,5,'Y','#3b82f6'],[4,5,'Zr','#3b82f6'],[5,5,'Nb','#3b82f6'],[6,5,'Mo','#3b82f6'],[7,5,'Tc','#3b82f6'],[8,5,'Ru','#3b82f6'],[9,5,'Rh','#3b82f6'],[10,5,'Pd','#3b82f6'],[11,5,'Ag','#3b82f6'],[12,5,'Cd','#3b82f6'],[13,5,'In','#06b6d4'],[14,5,'Sn','#06b6d4'],[15,5,'Sb','#eab308'],[16,5,'Te','#eab308'],[17,5,'I','#14b8a6'],[18,5,'Xe','#a78bfa'],
    [1,6,'Cs','#ef4444'],[2,6,'Ba','#f97316'],[3,6,'La','#60a5fa'],[4,6,'Hf','#3b82f6'],[5,6,'Ta','#3b82f6'],[6,6,'W','#3b82f6'],[7,6,'Re','#3b82f6'],[8,6,'Os','#3b82f6'],[9,6,'Ir','#3b82f6'],[10,6,'Pt','#3b82f6'],[11,6,'Au','#3b82f6'],[12,6,'Hg','#3b82f6'],[13,6,'Tl','#06b6d4'],[14,6,'Pb','#06b6d4'],[15,6,'Bi','#06b6d4'],[16,6,'Po','#eab308'],[17,6,'At','#14b8a6'],[18,6,'Rn','#a78bfa'],
    [1,7,'Fr','#ef4444'],[2,7,'Ra','#f97316'],[3,7,'Ac','#818cf8'],[4,7,'Rf','#3b82f6'],[5,7,'Db','#3b82f6'],[6,7,'Sg','#3b82f6'],[7,7,'Bh','#3b82f6'],[8,7,'Hs','#3b82f6'],[9,7,'Mt','#3b82f6'],[10,7,'Ds','#3b82f6'],[11,7,'Rg','#3b82f6'],[12,7,'Cn','#3b82f6'],[13,7,'Nh','#06b6d4'],[14,7,'Fl','#06b6d4'],[15,7,'Mc','#06b6d4'],[16,7,'Lv','#06b6d4'],[17,7,'Ts','#14b8a6'],[18,7,'Og','#a78bfa']
  ];

  const cellW = 50;
  const cellH = 56;
  const ox = 38;
  const oy = 104;

  let atomicNum = 1;
  for (const [col, row, sym, clr] of elements) {
    const x = ox + (col - 1) * (cellW + 3);
    const y = oy + (row - 1) * (cellH + 3);
    ctx.fillStyle = '#18202c';
    ctx.fillRect(x, y, cellW, cellH);
    ctx.strokeStyle = clr;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, cellW, cellH);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Consolas, monospace';
    ctx.fillText(String(atomicNum++), x + 4, y + 13);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px Segoe UI, sans-serif';
    ctx.fillText(sym, x + 10, y + 38);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createJeeChartTexture() {
  const c = makeCanvas(960, 560);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0e131b';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, c.width - 20, c.height - 20);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 26px Segoe UI, sans-serif';
  ctx.fillText('JEE / +1 / +2 QUALITATIVE SALT ANALYSIS & FLAME CHART', 30, 52);

  const rows = [
    ['Cation / Anion', 'Confirmatory Reagent', 'Observation', '#38bdf8'],
    ['Fe³⁺ (Group III)', 'KSCN  or  K₄[Fe(CN)₆]', 'Blood-Red [Fe(SCN)]²⁺  |  Prussian Blue', '#f87171'],
    ['Cu²⁺ (Group II)', 'Excess NH₄OH (NH₃)', 'Deep Sapphire [Cu(NH₃)₄]²⁺ Complex', '#60a5fa'],
    ['Pb²⁺ (Group I/II)', 'KI (aq)', 'Golden Yellow PbI₂↓ (Dissolves >70 °C)', '#facc15'],
    ['SO₄²⁻ (Anion)', 'BaCl₂ (aq)', 'Dense White BaSO₄↓ (Insoluble in HCl)', '#f1f5f9'],
    ['CO₃²⁻ (Anion)', 'Dil. HCl + Limewater', 'Brisk CO₂↑ + Milky CaCO₃↓', '#cbd5e1'],
    ['Cl⁻ / I⁻ (Halides)', 'AgNO₃ (aq)', 'White AgCl↓  |  Yellow AgI↓', '#fde047'],
    ['Aldehyde / Sugar', 'Tollens / Fehling + Δ', 'Silver Mirror Ag↓  |  Brick-Red Cu₂O↓', '#fb923c'],
    ['Ethanol (R-OH)', 'K₂Cr₂O₇ + H₂SO₄', 'Orange Cr(VI) → Emerald Cr³⁺', '#34d399'],
    ['Flame Tests', 'Pt Wire Loop / Bunsen', 'Li⁺ Crimson • Na⁺ Gold • Ba²⁺ Green • Cu²⁺ Emerald', '#fbbf24']
  ];

  let y = 96;
  for (let i = 0; i < rows.length; i++) {
    const [a, b, res, clr] = rows[i];
    ctx.fillStyle = i === 0 ? 'rgba(56, 189, 248, 0.14)' : i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.22)';
    ctx.fillRect(28, y, c.width - 56, 42);
    ctx.fillStyle = clr;
    ctx.font = i === 0 ? 'bold 17px Segoe UI, sans-serif' : 'bold 16px Consolas, monospace';
    ctx.fillText(a, 40, y + 27);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(b, 275, y + 27);
    ctx.fillStyle = '#a7f3d0';
    ctx.fillText(res, 535, y + 27);
    y += 45;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const labelCache = new Map();
export function createReagentLabelTexture(reagent) {
  if (labelCache.has(reagent.id)) return labelCache.get(reagent.id);
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#c4cdd6';
  ctx.fillRect(0, 0, 512, 256);

  const stripeColor =
    reagent.kind === 'acid'
      ? '#b91c1c'
      : reagent.kind === 'base'
      ? '#1d4ed8'
      : reagent.kind === 'oxidizer'
      ? '#b45309'
      : reagent.kind === 'indicator'
      ? '#0f766e'
      : reagent.kind === 'organic'
      ? '#0369a1'
      : '#047857';

  ctx.fillStyle = stripeColor;
  ctx.fillRect(0, 0, 512, 34);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 17px Segoe UI, sans-serif';
  ctx.fillText('ALCHEMIA ANALYTICAL GRADE', 16, 23);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 40px Segoe UI, sans-serif';
  ctx.fillText(reagent.formula, 18, 90);

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 21px Segoe UI, sans-serif';
  ctx.fillText(reagent.name, 18, 126);

  ctx.fillStyle = '#475569';
  ctx.font = '18px Consolas, monospace';
  ctx.fillText(`Molarity: ${reagent.molarity} M  |  ρ: ${reagent.density} g/mL`, 18, 165);
  ctx.fillText(`Nominal pH: ${reagent.pH.toFixed(1)}`, 18, 196);

  const [h, f, r] = (reagent.hazard || '0-0-0').split('-');
  const cx = 438;
  const cy = 148;
  const d = 28;
  const drawDiamond = (dx, dy, fill, val) => {
    ctx.save();
    ctx.translate(cx + dx, cy + dy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = fill;
    ctx.fillRect(-d / 2, -d / 2, d, d);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(-d / 2, -d / 2, d, d);
    ctx.restore();
    ctx.fillStyle = fill === '#facc15' ? '#0f172a' : '#ffffff';
    ctx.font = 'bold 18px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(val, cx + dx, cy + dy + 6);
    ctx.textAlign = 'left';
  };

  drawDiamond(-21, 0, '#2563eb', h);
  drawDiamond(0, -21, '#dc2626', f);
  drawDiamond(21, 0, '#facc15', r);
  drawDiamond(0, 21, '#ffffff', '');

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 252);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  labelCache.set(reagent.id, tex);
  return tex;
}

let sharedGradTex = null;
export function createBeakerGraduationsTexture() {
  if (sharedGradTex) return sharedGradTex;
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.lineWidth = 2;

  for (let i = 0; i < 10; i++) {
    const y = 215 - i * 19;
    const major = i % 2 === 0;
    ctx.beginPath();
    ctx.moveTo(86, y);
    ctx.lineTo(major ? 132 : 112, y);
    ctx.stroke();
    if (major) ctx.fillText(`${(i / 2 + 1) * 50}`, 138, y + 5);
  }
  ctx.font = 'bold 12px Segoe UI, sans-serif';
  ctx.fillText('PYREX BORO 3.3', 82, 238);

  // Frosted white marking patch for sample labeling
  ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.fillRect(190, 92, 52, 80);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(190, 92, 52, 80);

  sharedGradTex = new THREE.CanvasTexture(c);
  sharedGradTex.colorSpace = THREE.SRGBColorSpace;
  return sharedGradTex;
}

let sharedGauzeTex = null;
export function createWireGauzeTexture() {
  if (sharedGauzeTex) return sharedGauzeTex;
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3f4752';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  for (let i = 0; i < 256; i += 10) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
  }
  // Ceramic heat-diffusing center disk
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 66);
  grad.addColorStop(0, '#f8fafc');
  grad.addColorStop(0.85, '#cbd5e1');
  grad.addColorStop(1, 'rgba(203,213,225,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 128, 66, 0, Math.PI * 2);
  ctx.fill();
  sharedGauzeTex = new THREE.CanvasTexture(c);
  sharedGauzeTex.colorSpace = THREE.SRGBColorSpace;
  return sharedGauzeTex;
}

export function createDynamicLcd(width = 320, height = 140) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  return {
    canvas,
    ctx,
    texture,
    update(drawFn) {
      drawFn(ctx, width, height);
      texture.needsUpdate = true;
    }
  };
}

let sharedVentTex = null;
export function createVentGrilleTexture() {
  if (sharedVentTex) return sharedVentTex;
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 256, 128);
  for (let y = 14; y < 118; y += 12) {
    ctx.fillStyle = '#090d14';
    ctx.fillRect(16, y, 224, 6);
    ctx.fillStyle = '#475569';
    ctx.fillRect(16, y + 6, 224, 1);
  }
  sharedVentTex = new THREE.CanvasTexture(c);
  sharedVentTex.colorSpace = THREE.SRGBColorSpace;
  return sharedVentTex;
}

const faceplateCache = new Map();
export function createInstrumentFaceplateTexture(title, subtitle, accentHex = '#38bdf8', buttons = ['START', 'ZERO', 'MODE']) {
  const key = `${title}|${subtitle}|${accentHex}|${buttons.join(',')}`;
  if (faceplateCache.has(key)) return faceplateCache.get(key);
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0b1220';
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 156);

  ctx.fillStyle = accentHex;
  ctx.fillRect(14, 14, 484, 5);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px Segoe UI, sans-serif';
  ctx.fillText(title, 18, 44);
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 13px Consolas, monospace';
  ctx.fillText(subtitle, 18, 66);

  // Printed membrane tactile keys + power LED
  buttons.forEach((lbl, idx) => {
    const bx = 18 + idx * 118;
    ctx.fillStyle = idx === 0 ? accentHex : '#1e293b';
    ctx.fillRect(bx, 94, 104, 44);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, 94, 104, 44);
    ctx.fillStyle = idx === 0 ? '#040914' : '#e2e8f0';
    ctx.font = 'bold 15px Consolas, monospace';
    ctx.fillText(lbl, bx + 14, 122);
  });

  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(478, 116, 8, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  faceplateCache.set(key, tex);
  return tex;
}

let sharedShadowTex = null;
export function createContactShadowTexture() {
  if (sharedShadowTex) return sharedShadowTex;
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  g.addColorStop(0.48, 'rgba(0, 0, 0, 0.36)');
  g.addColorStop(0.82, 'rgba(0, 0, 0, 0.09)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  sharedShadowTex = new THREE.CanvasTexture(c);
  sharedShadowTex.colorSpace = THREE.SRGBColorSpace;
  return sharedShadowTex;
}

let sharedVolFlameTex = null;
export function createVolumetricFlameTexture() {
  if (sharedVolFlameTex) return sharedVolFlameTex;
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 256);

  // Soft outer gas envelope (tapered teardrop plume)
  for (let y = 240; y > 16; y -= 2) {
    const t = (240 - y) / 224;
    const w = Math.sin(Math.pow(t, 0.55) * Math.PI) * 44;
    const grad = ctx.createRadialGradient(64, y, 1, 64, y, Math.max(4, w));
    const alpha = Math.sin(t * Math.PI) * 0.24;
    grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    grad.addColorStop(0.45, `rgba(186, 230, 253, ${alpha * 0.68})`);
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(64, y, Math.max(4, w), 0, Math.PI * 2);
    ctx.fill();
  }
  sharedVolFlameTex = new THREE.CanvasTexture(c);
  sharedVolFlameTex.colorSpace = THREE.SRGBColorSpace;
  return sharedVolFlameTex;
}
