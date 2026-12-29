import * as THREE from 'three';
import { REAGENTS } from './reagents.js';

export class ChemicalMixture {
  constructor(tareMassGrams = 112.4, capacityMl = 250) {
    this.tareMass = tareMassGrams;
    this.capacityMl = capacityMl;
    this.components = {};
    this.solidGrams = {};
    this.precipitates = []; // { name, formula, color, grams, settledRatio }
    this.temperature = 22.0;
    this.ambientTemp = 22.0;
    this.pH = 7.0;
    this.bubbleRate = 0;
    this.steamRate = 0;
    this.fumeColor = 0xffffff;
    this.fumeRate = 0;
    this.foamLevel = 0;
    this.flashTimer = 0;
    this.flashColor = 0xffa500;
    this.silverMirror = 0; // 0..1 inner metallic silver coating
    this.chameleonTimer = 0; // >0 steps KMnO4 colors
    this.blueBottleTimer = 0; // >0 keeps MethyleneBlue oxidized blue
    this.iodineClockTimer = 0; // >0 counts down delayed Iodine Clock snap
    this.stirSpeed = 0;
    this.centrifuged = false;
    this.color = new THREE.Color(0xcbe9f7);
    this.displayColor = new THREE.Color(0xcbe9f7);
    this.opacity = 0.22;
    this.lastReactionLog = '';
    this.lastEquation = '';
    this.pendingVfx = []; // { kind, color, count }
    this.isDetonation = false; // True ONLY for real overpressure/explosive failures (split from achievement tags!)
    this.detonationReason = '';
    this.detonationDelay = 0.75;
    this.completedReactions = new Set(); // Latches heated one-shot reactions so they never spam per frame
    this.mysteryTag = null; // optional hidden mystery salt ID
  }

  get totalVolumeMl() {
    let sum = 0;
    for (const v of Object.values(this.components)) sum += v;
    return sum;
  }

  get totalMassGrams() {
    let mass = this.tareMass;
    for (const [id, vol] of Object.entries(this.components)) {
      const r = REAGENTS[id];
      if (r) mass += vol * r.density;
    }
    for (const g of Object.values(this.solidGrams)) mass += g;
    for (const p of this.precipitates) mass += p.grams;
    return mass;
  }

  clear() {
    this.components = {};
    this.solidGrams = {};
    this.precipitates = [];
    this.temperature = this.ambientTemp;
    this.pH = 7.0;
    this.bubbleRate = 0;
    this.steamRate = 0;
    this.fumeRate = 0;
    this.foamLevel = 0;
    this.flashTimer = 0;
    this.silverMirror = 0;
    this.chameleonTimer = 0;
    this.blueBottleTimer = 0;
    this.iodineClockTimer = 0;
    this.centrifuged = false;
    this.lastReactionLog = '';
    this.lastEquation = '';
    this.mysteryTag = null;
    this.pendingVfx = [];
    this.isDetonation = false;
    this.detonationReason = '';
    this.completedReactions.clear();
    this.color.setHex(0xcbe9f7);
    this.displayColor.setHex(0xcbe9f7);
    this.opacity = 0.22;
  }

  emitVfx(kind, color = 0xffaa00, count = 16) {
    this.pendingVfx.push({ kind, color, count });
  }

  queueDetonation(reason, delay = 0.75) {
    this.isDetonation = true;
    this.detonationReason = reason;
    this.detonationDelay = delay;
  }

  getStoichiometrySummary() {
    const entries = Object.entries(this.components)
      .filter(([id, vol]) => vol > 0.05 && REAGENTS[id])
      .map(([id, vol]) => {
        const r = REAGENTS[id];
        const moles = (r.molarity || 0) * (vol / 1000);
        return { id, formula: r.formula, vol, moles };
      })
      .sort((a, b) => a.moles - b.moles);
    if (entries.length === 0) return '';
    const reacting = entries.filter((e) => e.id !== 'H2O' && e.moles > 0);
    if (reacting.length === 0) return '';
    const lim = reacting[0];
    const estDh = this.flashTimer > 0 ? 'ΔH ≈ −420 to −850 kJ/mol (Exothermic)' : this.temperature > 32 ? 'ΔH < 0 (Exothermic)' : '';
    return `Limiting: ${lim.formula} (${(lim.moles * 1000).toFixed(1)} mmol)${estDh ? ' • ' + estDh : ''}`;
  }

  addReagent(reagentId, amountMl = 20, sourceTemp = 22.0, onReaction = null) {
    const r = REAGENTS[reagentId];
    if (!r) return 0;

    if (r.state === 'solid') {
      const space = Math.max(0, this.capacityMl - this.totalVolumeMl);
      if (space < 1) return 0;
      const gramsAdded = Math.min(amountMl * 0.4, 8.0);
      this.solidGrams[reagentId] = (this.solidGrams[reagentId] || 0) + gramsAdded;
      this.components[reagentId] = (this.components[reagentId] || 0) + Math.min(gramsAdded / r.density, space);
      this.centrifuged = false;
      this.evaluateReactions(onReaction);
      this.recomputeVisuals();
      return gramsAdded;
    }

    const available = Math.max(0, this.capacityMl - this.totalVolumeMl);
    const added = Math.min(amountMl, available);
    if (added <= 0.02) return 0;

    const prevVol = this.totalVolumeMl;
    const prevTemp = this.temperature;
    this.components[reagentId] = (this.components[reagentId] || 0) + added;
    const newVol = this.totalVolumeMl;
    if (newVol > 0) {
      this.temperature = (prevTemp * prevVol + sourceTemp * added) / newVol;
    }
    this.centrifuged = false;
    if (reagentId === 'MethyleneBlue') this.blueBottleTimer = 6.0;
    this.evaluateReactions(onReaction);
    this.recomputeVisuals();
    return added;
  }

  pourInto(targetMixture, amountMl = 25, onReaction = null) {
    const total = this.totalVolumeMl;
    if (total <= 0.1) return 0;

    const availableTarget = Math.max(0, targetMixture.capacityMl - targetMixture.totalVolumeMl);
    const transfer = Math.min(amountMl, total, availableTarget);
    if (transfer <= 0.05) return 0;

    const ratio = transfer / total;
    const prevTargetVol = targetMixture.totalVolumeMl;

    for (const [id, vol] of Object.entries(this.components)) {
      const moved = vol * ratio;
      if (moved > 0.001) {
        targetMixture.components[id] = (targetMixture.components[id] || 0) + moved;
        this.components[id] -= moved;
        if (this.components[id] < 0.01) delete this.components[id];
      }
    }

    for (const [id, g] of Object.entries(this.solidGrams)) {
      const movedG = g * ratio;
      if (movedG > 0.01) {
        targetMixture.solidGrams[id] = (targetMixture.solidGrams[id] || 0) + movedG;
        this.solidGrams[id] -= movedG;
        if (this.solidGrams[id] < 0.01) delete this.solidGrams[id];
      }
    }

    for (const p of this.precipitates) {
      const movedP = p.grams * ratio;
      if (movedP > 0.01) {
        const existing = targetMixture.precipitates.find((tp) => tp.formula === p.formula);
        if (existing) existing.grams += movedP;
        else targetMixture.precipitates.push({ ...p, grams: movedP });
        p.grams -= movedP;
      }
    }
    this.precipitates = this.precipitates.filter((p) => p.grams > 0.02);

    const newTargetVol = targetMixture.totalVolumeMl;
    if (newTargetVol > 0) {
      targetMixture.temperature =
        (targetMixture.temperature * prevTargetVol + this.temperature * transfer) / newTargetVol;
    }
    targetMixture.centrifuged = false;
    if (this.mysteryTag && !targetMixture.mysteryTag) targetMixture.mysteryTag = this.mysteryTag;

    this.recomputeVisuals();
    targetMixture.evaluateReactions(onReaction);
    targetMixture.recomputeVisuals();
    return transfer;
  }

  has(id, minMl = 0.5) {
    return (this.components[id] || 0) >= minMl || (this.solidGrams[id] || 0) >= minMl * 0.1;
  }

  hasAny(ids, minMl = 0.5) {
    return ids.find((id) => this.has(id, minMl)) || null;
  }

  consume(id, amount) {
    if (this.components[id]) {
      this.components[id] = Math.max(0, this.components[id] - amount);
      if (this.components[id] < 0.01) delete this.components[id];
    }
  }

  addPrecipitate(name, formula, color, grams) {
    const existing = this.precipitates.find((p) => p.formula === formula);
    if (existing) {
      existing.grams += grams;
      existing.settledRatio = 0.08;
    } else {
      this.precipitates.push({ name, formula, color, grams, settledRatio: 0.08 });
    }
    this.emitVfx('crystals', color, 18);
  }

  evaluateReactions(onReaction = null) {
    const notify = (msg, type = 'rxn', tag = null, eq = '') => {
      if (eq) this.lastEquation = eq;
      else this.lastEquation = msg;
      if (onReaction && msg !== this.lastReactionLog) {
        this.lastReactionLog = msg;
        onReaction(msg, type, tag, this.lastEquation);
      }
    };

    const acids = ['HCl', 'H2SO4', 'HNO3', 'CH3COOH', 'H2C2O4'];
    const bases = ['NaOH', 'KOH', 'NH3', 'CaOH2'];
    const chlorides = ['HCl', 'NaCl', 'BaCl2', 'CaCl2', 'SrCl2', 'LiCl', 'FeCl3', 'CoCl2', 'CuCl2', 'AlCl3'];
    const sulfates = ['CuSO4', 'FeSO4', 'NiSO4', 'MnSO4', 'ZnSO4', 'H2SO4'];

    // 1. Carbonate / Bicarbonate + Acid -> Brisk CO2 effervescence
    const carbSrc = this.has('Na2CO3', 2) ? 'Na2CO3' : this.has('NaHCO3', 2) ? 'NaHCO3' : null;
    const acidForCarb = this.hasAny(acids, 2);
    if (carbSrc && acidForCarb) {
      const amt = Math.min(this.components[carbSrc], this.components[acidForCarb]) * 0.7;
      this.consume(carbSrc, amt);
      this.consume(acidForCarb, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.3;
      this.components.NaCl = (this.components.NaCl || 0) + amt * 0.6;
      this.bubbleRate = Math.max(this.bubbleRate, 0.98);
      this.foamLevel = Math.max(this.foamLevel, 0.72);
      this.emitVfx('foam', 0xf8fafc, 12);
      notify(`CO₃²⁻ / HCO₃⁻ + ${REAGENTS[acidForCarb].formula} → CO₂↑ Foam Eruption!`, 'rxn', null, `${REAGENTS[carbSrc].formula} + ${REAGENTS[acidForCarb].formula} → Salt + H₂O + CO₂(g)↑`);
    }

    // 2. Carbonate + Limewater -> Milky CaCO3↓
    if (this.has('Na2CO3', 2) && this.has('CaOH2', 2)) {
      const amt = Math.min(this.components.Na2CO3, this.components.CaOH2) * 0.75;
      this.consume('Na2CO3', amt);
      this.consume('CaOH2', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Calcium Carbonate', 'CaCO₃', 0xf8fafc, amt * 0.14);
      notify('Limewater Test: CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky white solid)');
    }

    // 3. Sulfide (Na2S) + Acid -> H2S gas evolution
    const acidForS = this.hasAny(['HCl', 'H2SO4'], 2);
    if (this.has('Na2S', 2) && acidForS) {
      const amt = Math.min(this.components.Na2S, this.components[acidForS]) * 0.7;
      this.consume('Na2S', amt);
      this.consume(acidForS, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.4;
      this.bubbleRate = 0.85;
      this.fumeRate = 0.55;
      this.fumeColor = 0xe2e8f0;
      notify('S²⁻ Anion: Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑ (Sulfurous gas)');
    }

    // 4. Nitrite (NaNO2) + Acid -> Brown NO2 fumes!
    const acidForNo2 = this.hasAny(['HCl', 'H2SO4', 'CH3COOH'], 2);
    if (this.has('NaNO2', 2) && acidForNo2) {
      const amt = Math.min(this.components.NaNO2, this.components[acidForNo2]) * 0.7;
      this.consume('NaNO2', amt);
      this.consume(acidForNo2, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.bubbleRate = 0.82;
      this.fumeRate = 0.92;
      this.fumeColor = 0xb45309;
      notify('NO₂⁻ Anion Confirmed: Dilute acid releases brown NO₂↑ fumes!', 'warn');
    }

    // 5. Nitrite + KI + Acid -> Liberates I2 (blue with Starch!)
    if (this.has('NaNO2', 1.5) && this.has('KI', 1.5) && this.hasAny(acids, 1.5)) {
      const amt = Math.min(this.components.NaNO2, this.components.KI) * 0.65;
      this.consume('NaNO2', amt);
      this.consume('KI', amt);
      this.components.Iodine = (this.components.Iodine || 0) + amt * 1.4;
      notify('NO₂⁻ + I⁻ Redox: Brown I₂ liberated (Add Starch for blue-black!)');
    }

    // 6. Sulfite (Na2SO3) + Acid or KMnO4
    if (this.has('Na2SO3', 2) && this.hasAny(['HCl', 'H2SO4'], 2)) {
      const amt = Math.min(this.components.Na2SO3, 8) * 0.5;
      this.consume('Na2SO3', amt);
      this.bubbleRate = 0.78;
      notify('SO₃²⁻ Anion: SO₃²⁻ + 2 H⁺ → SO₂(g)↑ + H₂O');
    }
    if (this.has('Na2SO3', 2) && this.has('KMnO4', 1)) {
      const amt = Math.min(this.components.KMnO4, this.components.Na2SO3 * 0.5);
      this.consume('KMnO4', amt);
      this.consume('Na2SO3', amt * 1.8);
      this.components.H2O = (this.components.H2O || 0) + amt * 2.0;
      notify('SO₃²⁻ Confirmed: Bleached purple KMnO₄ colorless!');
    }

    // 7. Acid-Base Neutralization (exothermic)
    for (const aId of acids) {
      for (const bId of bases) {
        if (this.has(aId, 1.5) && this.has(bId, 1.5)) {
          const aMol = (this.components[aId] / 1000) * REAGENTS[aId].molarity * (REAGENTS[aId].strength || 1);
          const bMol = (this.components[bId] / 1000) * REAGENTS[bId].molarity * (REAGENTS[bId].strength || 1);
          const reactedMol = Math.min(aMol, bMol) * 0.72;
          if (reactedMol > 0.001) {
            const aVol = Math.min(this.components[aId], (reactedMol / (REAGENTS[aId].molarity * (REAGENTS[aId].strength || 1))) * 1000);
            const bVol = Math.min(this.components[bId], (reactedMol / (REAGENTS[bId].molarity * (REAGENTS[bId].strength || 1))) * 1000);
            this.consume(aId, aVol);
            this.consume(bId, bVol);
            this.components.H2O = (this.components.H2O || 0) + (aVol + bVol) * 0.7;
            this.components.NaCl = (this.components.NaCl || 0) + (aVol + bVol) * 0.3;
            this.temperature = Math.min(96, this.temperature + reactedMol * 240);
            if (aId === 'HCl' && bId === 'NH3') {
              this.fumeRate = 1.0;
              this.fumeColor = 0xf8fafc;
              this.emitVfx('vaporPlume', 0xf8fafc, 1);
              this.addPrecipitate('Ammonium Chloride Mist', 'NH₄Cl', 0xf8fafc, 0.45);
              notify('GHOST SMOKE CLOUD: HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol!', 'rxn', 'energetic_blast');
            } else {
              notify(`Neutralization: ${REAGENTS[aId].formula} + ${REAGENTS[bId].formula} → Salt + H₂O`);
            }
          }
        }
      }
    }

    // 8. Fe3+ Blood-Red Thiocyanate, Oxalate Decolorization & Phenol Violet
    if (this.has('FeCl3', 1) && this.has('KSCN', 1)) {
      const amt = Math.min(this.components.FeCl3, this.components.KSCN) * 0.8;
      this.consume('FeCl3', amt);
      this.consume('KSCN', amt * 0.8);
      this.components.FeSCNComplex = (this.components.FeSCNComplex || 0) + amt * 1.7;
      notify('JEE Cation Confirmed (Fe³⁺): [Fe(SCN)]²⁺ Blood-Red Complex!', 'rxn', 'jee_fe3');
    }
    if (this.has('FeSCNComplex', 2) && this.has('H2C2O4', 2)) {
      const amt = this.components.FeSCNComplex;
      delete this.components.FeSCNComplex;
      this.consume('H2C2O4', 4);
      this.components.H2O = (this.components.H2O || 0) + amt;
      notify('Ligand Masking Trick: [Fe(SCN)]²⁺ (Blood Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Colorless)!');
    }
    if (this.has('FeCl3', 1.5) && this.has('Phenol', 1.5)) {
      const amt = Math.min(this.components.FeCl3, this.components.Phenol) * 0.75;
      this.consume('FeCl3', amt);
      this.consume('Phenol', amt);
      this.components.PhenolFeViolet = (this.components.PhenolFeViolet || 0) + amt * 1.8;
      notify('Phenol Test Positive: [Fe(OC₆H₅)₆]³⁻ Deep Violet Complex!');
    }
    if (this.has('FeCl3', 2) && this.has('K4FeCN6', 2)) {
      const amt = Math.min(this.components.FeCl3, this.components.K4FeCN6) * 0.75;
      this.consume('FeCl3', amt);
      this.consume('K4FeCN6', amt);
      this.components.PrussianComplex = (this.components.PrussianComplex || 0) + amt * 1.5;
      this.addPrecipitate('Prussian Blue', 'Fe₄[Fe(CN)₆]₃', 0x0f296b, amt * 0.15);
      notify('Prussian Blue Pigment: Fe₄[Fe(CN)₆]₃ synthesized!');
    }
    if (this.has('FeCl3', 2) && this.hasAny(['NaOH', 'KOH', 'NH3'], 2)) {
      const b = this.hasAny(['NaOH', 'KOH', 'NH3'], 2);
      const amt = Math.min(this.components.FeCl3, this.components[b]) * 0.7;
      this.consume('FeCl3', amt);
      this.consume(b, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Iron(III) Hydroxide', 'Fe(OH)₃', 0x9a3412, amt * 0.14);
      notify('Group III Fe³⁺: Reddish-Brown Fe(OH)₃↓ rust precipitate!');
    }

    // 9. Fe2+ Turnbull Blue & Dirty Green Hydroxide
    if (this.has('FeSO4', 2) && this.has('K4FeCN6', 2)) {
      const amt = Math.min(this.components.FeSO4, this.components.K4FeCN6) * 0.7;
      this.consume('FeSO4', amt);
      this.consume('K4FeCN6', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Turnbull Ferrocyanide', 'Fe₂[Fe(CN)₆]', 0x60a5fa, amt * 0.14);
      notify('Fe²⁺ Confirmed: Light-blue / bluish-white Ferrocyanide precipitate!');
    }
    if (this.has('FeSO4', 2) && this.hasAny(['NaOH', 'KOH', 'NH3'], 2)) {
      const b = this.hasAny(['NaOH', 'KOH', 'NH3'], 2);
      const amt = Math.min(this.components.FeSO4, this.components[b]) * 0.7;
      this.consume('FeSO4', amt);
      this.consume(b, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Iron(II) Hydroxide', 'Fe(OH)₂', 0x15803d, amt * 0.14);
      notify('Fe²⁺ Hydroxide: Dirty-green Fe(OH)₂↓ precipitate!');
    }

    // 9b. JEE Nitrate Brown Ring Test: NO3- + Fe2+ + conc. H2SO4 -> [Fe(H2O)5(NO)]2+ Brown Ring
    const no3Src = this.has('KNO3Solid', 1) ? 'KNO3Solid' : this.has('HNO3', 1.5) ? 'HNO3' : this.has('PbNO3', 1.5) ? 'PbNO3' : this.has('AgNO3', 1.5) ? 'AgNO3' : null;
    if (no3Src && this.has('FeSO4', 2) && this.has('H2SO4', 2)) {
      const amt = Math.min(this.components.FeSO4, this.components.H2SO4) * 0.65;
      this.consume('FeSO4', amt);
      this.consume('H2SO4', amt * 0.7);
      if (this.solidGrams.KNO3Solid) { delete this.solidGrams.KNO3Solid; delete this.components.KNO3Solid; }
      this.components.BrownRingComplex = (this.components.BrownRingComplex || 0) + amt * 1.9;
      this.temperature = Math.min(72, this.temperature + 12);
      notify('NITRATE BROWN RING (NO₃⁻): [Fe(H₂O)₅(NO)]²⁺ deep brown junction formed!', 'rxn', 'jee_fe3', 'NO₃⁻ + 3 Fe²⁺ + 4 H⁺ → NO + 3 Fe³⁺ + 2 H₂O  |  [Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺');
    }

    // 10. Copper(II) Reactions (NH3 Sapphire, Ferrocyanide Chocolate, NaOH Sky-Blue, Sulfide Black)
    const cuSrc = this.has('CuSO4', 2) ? 'CuSO4' : this.has('CuCl2', 2) ? 'CuCl2' : null;
    if (cuSrc && this.has('NH3', 2)) {
      const amt = Math.min(this.components[cuSrc], this.components.NH3) * 0.8;
      this.consume(cuSrc, amt);
      this.consume('NH3', amt * 0.8);
      this.components.CuNH3Complex = (this.components.CuNH3Complex || 0) + amt * 1.6;
      notify('Ligand Exchange: [Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Royal Sapphire)');
    }
    if (cuSrc && this.has('K4FeCN6', 2)) {
      const amt = Math.min(this.components[cuSrc], this.components.K4FeCN6) * 0.72;
      this.consume(cuSrc, amt);
      this.consume('K4FeCN6', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Copper(II) Ferrocyanide', 'Cu₂[Fe(CN)₆]', 0x78350f, amt * 0.15);
      notify('Cu²⁺ Confirmed: Chocolate-brown Cu₂[Fe(CN)₆]↓ precipitate!');
    }
    if (cuSrc && this.hasAny(['NaOH', 'KOH'], 2)) {
      const b = this.hasAny(['NaOH', 'KOH'], 2);
      const amt = Math.min(this.components[cuSrc], this.components[b]) * 0.72;
      this.consume(cuSrc, amt);
      this.consume(b, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Copper(II) Hydroxide', 'Cu(OH)₂', 0x38bdf8, amt * 0.14);
      notify('Cu(OH)₂↓ Sky-blue gelatinous precipitate formed!');
    }
    if (cuSrc && this.has('Na2S', 2)) {
      const amt = Math.min(this.components[cuSrc], this.components.Na2S) * 0.72;
      this.consume(cuSrc, amt);
      this.consume('Na2S', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Copper(II) Sulfide', 'CuS', 0x0f172a, amt * 0.15);
      notify('Group II Cu²⁺: Black CuS↓ sulfide precipitate!');
    }

    // 11. BaCl2 / CaCl2 + Sulfate -> White BaSO4↓ / CaSO4↓
    const sulf = this.hasAny(sulfates, 2);
    if (this.has('BaCl2', 2) && sulf) {
      const amt = Math.min(this.components.BaCl2, this.components[sulf]) * 0.72;
      this.consume('BaCl2', amt);
      this.consume(sulf, amt * 0.75);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Barium Sulfate', 'BaSO₄', 0xffffff, amt * 0.16);
      notify(`SO₄²⁻ Confirmed: BaCl₂ + ${REAGENTS[sulf].formula} → BaSO₄↓ (Dense white solid)`);
    }
    if (this.has('BaCl2', 2) && this.has('K2CrO4', 2)) {
      const amt = Math.min(this.components.BaCl2, this.components.K2CrO4) * 0.72;
      this.consume('BaCl2', amt);
      this.consume('K2CrO4', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Barium Chromate', 'BaCrO₄', 0xfef08a, amt * 0.15);
      notify('Group V Ba²⁺ Confirmed: Pale-yellow BaCrO₄↓ precipitate!');
    }

    // 12. Lead(II) Nitrate Reactions (Golden Rain PbI2, Chrome Yellow PbCrO4, Black PbS)
    if (this.has('PbNO3', 2) && this.has('KI', 2)) {
      const amt = Math.min(this.components.PbNO3, this.components.KI) * 0.72;
      this.consume('PbNO3', amt);
      this.consume('KI', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.8;
      this.addPrecipitate('Lead(II) Iodide', 'PbI₂', 0xfacc15, amt * 0.16);
      this.emitVfx('goldenRain', 0xfacc15, 1);
      notify('Golden Rain: Pb(NO₃)₂ + 2 KI → PbI₂↓ (Shimmery yellow crystals)', 'rxn', 'golden_rain');
    }
    if (this.has('PbNO3', 2) && this.has('K2CrO4', 2)) {
      const amt = Math.min(this.components.PbNO3, this.components.K2CrO4) * 0.72;
      this.consume('PbNO3', amt);
      this.consume('K2CrO4', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Lead(II) Chromate', 'PbCrO₄', 0xf59e0b, amt * 0.15);
      notify('Pb²⁺ Confirmed: Chrome-yellow PbCrO₄↓ pigment precipitate!');
    }
    if (this.has('PbNO3', 2) && this.has('Na2S', 2)) {
      const amt = Math.min(this.components.PbNO3, this.components.Na2S) * 0.72;
      this.consume('PbNO3', amt);
      this.consume('Na2S', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Lead(II) Sulfide', 'PbS', 0x09090b, amt * 0.15);
      notify('Pb²⁺ + S²⁻ → Black PbS↓ precipitate!');
    }

    // 13. Silver Nitrate Halides & Chromate (AgCl, AgBr, AgI, Ag2CrO4)
    if (this.has('AgNO3', 2) && this.has('K2CrO4', 2)) {
      const amt = Math.min(this.components.AgNO3, this.components.K2CrO4) * 0.72;
      this.consume('AgNO3', amt);
      this.consume('K2CrO4', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Silver Chromate', 'Ag₂CrO₄', 0xb91c1c, amt * 0.15);
      notify('Mohr Endpoint: 2 AgNO₃ + K₂CrO₄ → Brick-Red Ag₂CrO₄↓!');
    }
    if (this.has('AgNO3', 2) && this.has('KI', 2)) {
      const amt = Math.min(this.components.AgNO3, this.components.KI) * 0.72;
      this.consume('AgNO3', amt);
      this.consume('KI', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.7;
      this.addPrecipitate('Silver Iodide', 'AgI', 0xfef08a, amt * 0.14);
      notify('I⁻ Halide Confirmed: AgNO₃ + KI → Bright yellow AgI↓');
    }
    if (this.has('AgNO3', 2) && this.has('KBr', 2)) {
      const amt = Math.min(this.components.AgNO3, this.components.KBr) * 0.72;
      this.consume('AgNO3', amt);
      this.consume('KBr', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.7;
      this.addPrecipitate('Silver Bromide', 'AgBr', 0xfef9c3, amt * 0.14);
      notify('Br⁻ Halide Confirmed: AgNO₃ + KBr → Pale-yellow AgBr↓');
    }
    const clSrc = this.hasAny(chlorides, 2);
    if (this.has('AgNO3', 2) && clSrc) {
      const amt = Math.min(this.components.AgNO3, this.components[clSrc]) * 0.72;
      this.consume('AgNO3', amt);
      this.consume(clSrc, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.7;
      this.addPrecipitate('Silver Chloride', 'AgCl', 0xf1f5f9, amt * 0.13);
      notify('Cl⁻ Halide Confirmed: AgNO₃ + Cl⁻ → Curdy white AgCl↓');
    }

    // 14. Group III/IV Hydroxide & Complex Tests (Ni, Co, Mn, Zn, Al)
    if (this.has('CoCl2', 2) && this.has('HCl', 8)) {
      const amt = Math.min(this.components.CoCl2, this.components.HCl * 0.4);
      this.consume('CoCl2', amt);
      this.components.CoCl4Complex = (this.components.CoCl4Complex || 0) + amt * 1.2;
      notify('Le Chatelier Shift: [Co(H₂O)₆]²⁺ + 4 Cl⁻ → [CoCl₄]²⁻ (Deep Blue)');
    }
    if (this.has('NiSO4', 2) && this.has('NH3', 2)) {
      const amt = Math.min(this.components.NiSO4, this.components.NH3) * 0.75;
      this.consume('NiSO4', amt);
      this.consume('NH3', amt * 0.8);
      this.components.NiNH3Complex = (this.components.NiNH3Complex || 0) + amt * 1.6;
      notify('Group IV Ni²⁺: [Ni(NH₃)₆]²⁺ Violet-Blue Complex!');
    }
    if (this.has('NiSO4', 2) && this.hasAny(['NaOH', 'KOH'], 2)) {
      const b = this.hasAny(['NaOH', 'KOH'], 2);
      const amt = Math.min(this.components.NiSO4, this.components[b]) * 0.7;
      this.consume('NiSO4', amt); this.consume(b, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.4;
      this.addPrecipitate('Nickel(II) Hydroxide', 'Ni(OH)₂', 0x4ade80, amt * 0.14);
      notify('Ni²⁺ + 2 OH⁻ → Apple-green Ni(OH)₂↓ precipitate!');
    }
    if (this.has('AlCl3', 2) && this.hasAny(['NH3', 'NaOH'], 2)) {
      const b = this.hasAny(['NH3', 'NaOH'], 2);
      const amt = Math.min(this.components.AlCl3, this.components[b]) * 0.7;
      this.consume('AlCl3', amt); this.consume(b, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.4;
      this.addPrecipitate('Aluminium Hydroxide', 'Al(OH)₃', 0xf8fafc, amt * 0.14);
      notify('Group III Al³⁺: Gelatinous white Al(OH)₃↓ precipitate!');
    }
    if (this.has('MnSO4', 2) && this.hasAny(['NaOH', 'KOH'], 2)) {
      const b = this.hasAny(['NaOH', 'KOH'], 2);
      const amt = Math.min(this.components.MnSO4, this.components[b]) * 0.7;
      this.consume('MnSO4', amt); this.consume(b, amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.4;
      this.addPrecipitate('Manganese Hydroxide', 'Mn(OH)₂', 0xd6b492, amt * 0.14);
      notify('Group IV Mn²⁺: Buff-brown Mn(OH)₂↓ precipitate!');
    }

    // 15. Chromium Chemistry: Chromate <-> Dichromate & CrO5 Butterfly Blue!
    if (this.has('K2CrO4', 2) && this.hasAny(['HCl', 'H2SO4'], 2)) {
      const amt = Math.min(this.components.K2CrO4, 15) * 0.8;
      this.consume('K2CrO4', amt);
      this.components.K2Cr2O7 = (this.components.K2Cr2O7 || 0) + amt;
      notify('Chromate–Dichromate Shift: 2 CrO₄²⁻ (Yellow) + 2 H⁺ → Cr₂O₇²⁻ (Orange)');
    }
    if (this.has('K2Cr2O7', 2) && this.hasAny(['NaOH', 'KOH'], 2)) {
      const amt = Math.min(this.components.K2Cr2O7, 15) * 0.8;
      this.consume('K2Cr2O7', amt);
      this.components.K2CrO4 = (this.components.K2CrO4 || 0) + amt;
      notify('Chromate Shift: Cr₂O₇²⁻ (Orange) + 2 OH⁻ → 2 CrO₄²⁻ (Canary Yellow)');
    }
    if (this.has('K2Cr2O7', 2) && this.has('H2O2', 2) && this.hasAny(['H2SO4', 'HCl'], 2)) {
      const amt = Math.min(this.components.K2Cr2O7, this.components.H2O2) * 0.75;
      this.consume('K2Cr2O7', amt);
      this.consume('H2O2', amt);
      this.components.CrO5Blue = (this.components.CrO5Blue || 0) + amt * 1.8;
      this.bubbleRate = Math.max(this.bubbleRate, 0.5);
      notify('JEE Chromium Test: Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → CrO₅ (Deep Butterfly Blue)!', 'rxn', 'cr_butterfly');
    }

    // 16. Chemical Chameleon (KMnO4 + NaOH/KOH + Glucose)
    if (this.has('KMnO4', 1.5) && this.has('Glucose', 2) && this.hasAny(['NaOH', 'KOH'], 2)) {
      this.chameleonTimer = 7.5;
      this.consume('KMnO4', this.components.KMnO4 * 0.5);
      this.components.ChameleonState = 10;
      notify('Chemical Chameleon: MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)!', 'rxn', 'chameleon_master');
    }

    // 17. KMnO4 + FeSO4 Redox Titration
    if (this.has('KMnO4', 1) && this.has('FeSO4', 3)) {
      const amt = Math.min(this.components.KMnO4, this.components.FeSO4 * 0.35);
      this.consume('KMnO4', amt);
      this.consume('FeSO4', amt * 2.5);
      this.components.H2O = (this.components.H2O || 0) + amt * 2.2;
      notify('Permanganate Redox: MnO₄⁻ reduced by Fe²⁺ → Mn²⁺ (Colorless!)');
    }

    // 18. Iodine + Thiosulfate & Dichromate + KI
    if (this.has('Iodine', 1) && this.has('Na2S2O3', 2)) {
      const amt = Math.min(this.components.Iodine, this.components.Na2S2O3 * 0.6);
      this.consume('Iodine', amt);
      this.consume('Na2S2O3', amt * 1.5);
      this.components.H2O = (this.components.H2O || 0) + amt * 2.0;
      notify('Redox Titration: I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻ (Bleached colorless!)');
    }
    if (this.has('K2Cr2O7', 2) && this.has('KI', 2) && this.hasAny(['H2SO4', 'HCl'], 2)) {
      const amt = Math.min(this.components.K2Cr2O7, this.components.KI) * 0.7;
      this.consume('K2Cr2O7', amt);
      this.consume('KI', amt);
      this.components.Iodine = (this.components.Iodine || 0) + amt * 1.5;
      notify('Redox: Cr₂O₇²⁻ oxidized I⁻ → Brown I₂ (Add Starch for blue-black!)');
    }

    // 18b. Iodine Clock Reaction (H2O2 + KI + Na2S2O3 + Starch + Acid -> Delayed instant blue-black!)
    if (this.has('H2O2', 2) && this.has('KI', 2) && this.has('Na2S2O3', 1) && this.has('Starch', 0.4) && this.hasAny(acids, 1) && this.iodineClockTimer <= 0 && !this.has('Iodine', 1)) {
      this.iodineClockTimer = 3.2;
      notify('Iodine Clock Initiated: Thiosulfate buffering I₃⁻... wait 3s for sudden snap!');
    }

    // 18c. Silver Displacement Tree: Cu(s) + 2 AgNO3 -> Cu(NO3)2 (Sky Blue) + 2 Ag(s)
    if ((this.solidGrams.CuTurnings || 0) > 0.15 && this.has('AgNO3', 3)) {
      const amt = Math.min(this.components.AgNO3, 14);
      this.consume('AgNO3', amt * 0.75);
      this.solidGrams.CuTurnings = Math.max(0, this.solidGrams.CuTurnings - 0.5);
      if (this.solidGrams.CuTurnings < 0.05) { delete this.solidGrams.CuTurnings; delete this.components.CuTurnings; }
      this.components.CuSO4 = (this.components.CuSO4 || 0) + amt * 0.7;
      this.addPrecipitate('Silver Metal Crystals', 'Ag(s)', 0xe2e8f0, amt * 0.16);
      notify('Displacement: Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag↓ (Silver Tree!)');
    }

    // 19. Organic Tests: Iodoform, Bromine Water + Phenol, Dichromate + Ethanol, Fischer Esterification
    if (this.hasAny(['Acetone', 'Ethanol'], 2) && this.has('Iodine', 2) && this.has('NaOH', 2)) {
      const org = this.has('Acetone', 2) ? 'Acetone' : 'Ethanol';
      const amt = Math.min(this.components[org], this.components.Iodine) * 0.7;
      this.consume(org, amt); this.consume('Iodine', amt); this.consume('NaOH', amt * 0.5);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.5;
      this.addPrecipitate('Iodoform', 'CHI₃', 0xfef08a, amt * 0.14);
      notify('Iodoform Test Positive: Pale yellow CHI₃↓ crystals!');
    }
    if (this.has('Phenol', 2) && this.has('BromineWater', 2)) {
      const amt = Math.min(this.components.Phenol, this.components.BromineWater) * 0.75;
      this.consume('Phenol', amt); this.consume('BromineWater', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('2,4,6-Tribromophenol', 'C₆H₂Br₃OH', 0xf8fafc, amt * 0.15);
      notify('Phenol + Bromine Water: Decolorized → White 2,4,6-Tribromophenol↓!');
    }
    if (this.has('Ethanol', 2) && this.has('K2Cr2O7', 2) && this.hasAny(['H2SO4', 'HCl'], 2)) {
      const amt = Math.min(this.components.Ethanol, this.components.K2Cr2O7) * 0.75;
      this.consume('Ethanol', amt); this.consume('K2Cr2O7', amt);
      this.components.Cr3Green = (this.components.Cr3Green || 0) + amt * 1.8;
      this.temperature = Math.min(82, this.temperature + 14);
      notify('Alcohol Oxidation: Cr₂O₇²⁻ (Orange) → Cr³⁺ (Emerald Green)');
    }

    // 20. Warm Organic/Redox Tests (Tollens, Fehling, KMnO4+Oxalic)
    if (this.has('Tollens', 2) && this.has('Glucose', 2) && this.temperature >= 42) {
      const amt = Math.min(this.components.Tollens, this.components.Glucose) * 0.7;
      this.consume('Tollens', amt); this.consume('Glucose', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.8;
      this.silverMirror = Math.min(1, this.silverMirror + 0.85);
      this.addPrecipitate('Metallic Silver', 'Ag(s)', 0xd1d5db, amt * 0.14);
      notify('Tollens Silver Mirror: [Ag(NH₃)₂]⁺ reduced → Reflective Ag(s) Mirror!', 'rxn', 'silver_mirror');
    }
    if (this.has('FehlingA', 2) && this.has('Glucose', 2) && this.temperature >= 45) {
      const amt = Math.min(this.components.FehlingA, this.components.Glucose) * 0.75;
      this.consume('FehlingA', amt); this.consume('Glucose', amt);
      this.components.H2O = (this.components.H2O || 0) + amt * 1.6;
      this.addPrecipitate('Copper(I) Oxide', 'Cu₂O', 0xc2410c, amt * 0.15);
      notify('Fehling Test Positive: Brick-red Cu₂O↓ precipitate formed!');
    }
    if (this.has('KMnO4', 1) && this.has('H2C2O4', 2) && this.hasAny(['H2SO4', 'HCl'], 1.5) && this.temperature >= 48) {
      const amt = Math.min(this.components.KMnO4, this.components.H2C2O4 * 0.5);
      this.consume('KMnO4', amt); this.consume('H2C2O4', amt * 1.6);
      this.components.H2O = (this.components.H2O || 0) + amt * 2.0;
      this.bubbleRate = 0.7;
      notify('JEE Redox Titration: MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ (Colorless) + CO₂↑!');
    }

    // 21. Copper + Nitric Acid -> NO2 toxic brown fumes
    if ((this.solidGrams.CuTurnings || 0) > 0.2 && this.has('HNO3', 4)) {
      const reactVol = Math.min(this.components.HNO3, 14);
      this.consume('HNO3', reactVol * 0.45);
      this.solidGrams.CuTurnings = Math.max(0, this.solidGrams.CuTurnings - reactVol * 0.08);
      if (this.solidGrams.CuTurnings < 0.05) { delete this.solidGrams.CuTurnings; delete this.components.CuTurnings; }
      this.components.CuNO3 = (this.components.CuNO3 || 0) + reactVol * 0.65;
      this.temperature = Math.min(92, this.temperature + 18);
      this.bubbleRate = 0.92;
      this.fumeRate = 1.0;
      this.fumeColor = 0xb45309;
      this.emitVfx('smoke', 0xb45309, 14);
      notify('Redox: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂↑ (Dense brown NO₂ — Fume Hood!)', 'warn');
    }

    // 22. Zn / Mg / Al + Acid or NaOH -> Rapid H2 evolution
    const h2Acid = this.hasAny(['HCl', 'H2SO4'], 3);
    const activeMetal = (this.solidGrams.MgRibbon || 0) > 0.2 ? 'MgRibbon' : (this.solidGrams.ZnGranules || 0) > 0.2 ? 'ZnGranules' : null;
    if (activeMetal && h2Acid) {
      const reactVol = Math.min(this.components[h2Acid], 14);
      this.consume(h2Acid, reactVol * 0.4);
      this.solidGrams[activeMetal] = Math.max(0, this.solidGrams[activeMetal] - reactVol * 0.09);
      if (this.solidGrams[activeMetal] < 0.05) { delete this.solidGrams[activeMetal]; delete this.components[activeMetal]; }
      this.components.H2O = (this.components.H2O || 0) + reactVol * 0.45;
      this.temperature = Math.min(94, this.temperature + (activeMetal === 'MgRibbon' ? 28 : 14));
      this.bubbleRate = 1.0;
      this.steamRate = 0.5;
      notify(`${activeMetal === 'MgRibbon' ? 'Mg' : 'Zn'} + Acid → H₂(g)↑ + Heat`);
    }
    if ((this.solidGrams.AlPowder || 0) > 0.2 && this.hasAny(['NaOH', 'KOH'], 4)) {
      this.solidGrams.AlPowder = Math.max(0, this.solidGrams.AlPowder - 1.2);
      if (this.solidGrams.AlPowder < 0.05) { delete this.solidGrams.AlPowder; delete this.components.AlPowder; }
      this.temperature = Math.min(95, this.temperature + 26);
      this.bubbleRate = 1.0;
      this.steamRate = 0.7;
      notify('Amphoteric Al: 2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂(g)↑');
    }

    // 23. Aluminium + Iodine + Water -> Violet Vapor & Sparks!
    if ((this.solidGrams.AlPowder || 0) > 0.15 && (this.solidGrams.IodineSolid || 0) > 0.15 && this.has('H2O', 1)) {
      delete this.solidGrams.AlPowder; delete this.components.AlPowder;
      delete this.solidGrams.IodineSolid; delete this.components.IodineSolid;
      this.temperature = 101.0;
      this.steamRate = 1.0;
      this.fumeRate = 1.0;
      this.fumeColor = 0x9333ea;
      this.flashTimer = 4.2;
      this.flashColor = 0xe879f9;
      this.emitVfx('explosion', 0xfbbf24, 1);
      this.emitVfx('vaporPlume', 0x9333ea, 1);
      notify('EXOTHERMIC VAPOR: 2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Violet I₂ Plume & Sparks!', 'warn', 'energetic_blast');
    }

    // 24. Alkali Metals Series (Li, Na, K) + Aqueous -> Increasing Reactivity + Authentic Flame Sparks!
    const hasWatery = this.totalVolumeMl > 6 && !this.has('Ethanol', this.totalVolumeMl * 0.75);
    if ((this.solidGrams.LiMetal || 0) > 0.1 && hasWatery) {
      delete this.solidGrams.LiMetal; delete this.components.LiMetal;
      this.components.NaOH = (this.components.NaOH || 0) + 14;
      this.temperature = Math.min(92, this.temperature + 28);
      this.bubbleRate = 0.95; this.steamRate = 0.75;
      this.flashTimer = 2.6; this.flashColor = 0xf43f5e;
      this.emitVfx('explosion', 0xf43f5e, 1);
      notify('ALKALI SERIES: 2 Li + 2 H₂O → 2 LiOH + H₂↑ (Crimson Fizz!)', 'warn', 'energetic_blast');
    }
    if ((this.solidGrams.NaMetal || 0) > 0.1 && hasWatery) {
      const naG = this.solidGrams.NaMetal;
      delete this.solidGrams.NaMetal; delete this.components.NaMetal;
      this.components.NaOH = (this.components.NaOH || 0) + naG * 12;
      this.temperature = Math.min(99, this.temperature + 46);
      this.bubbleRate = 1.0; this.steamRate = 1.0; this.fumeRate = 0.85; this.fumeColor = 0xf8fafc;
      this.flashTimer = 3.8; this.flashColor = 0xfbbf24;
      this.emitVfx('explosion', 0xfbbf24, 1);
      if (naG >= 2.2 && this.totalVolumeMl < 28) {
        this.queueDetonation('Large Sodium charge in small vessel caused hydrogen overpressure!', 0.8);
      }
      notify('EXOTHERMIC BURST: 2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Sparks!', 'warn', 'energetic_blast');
    }
    if ((this.solidGrams.KMetal || 0) > 0.1 && hasWatery) {
      const kG = this.solidGrams.KMetal;
      delete this.solidGrams.KMetal; delete this.components.KMetal;
      this.components.KOH = (this.components.KOH || 0) + 22;
      this.temperature = 101.5;
      this.bubbleRate = 1.0; this.steamRate = 1.0; this.fumeRate = 1.0; this.fumeColor = 0xe9d5ff;
      this.flashTimer = 4.4; this.flashColor = 0xd946ef;
      this.emitVfx('explosion', 0xe879f9, 1);
      this.emitVfx('vaporPlume', 0xf3e8ff, 1);
      if (kG >= 1.8 && this.totalVolumeMl < 28) {
        this.queueDetonation('Large Potassium charge in small vessel ignited H₂ detonation!', 0.75);
      }
      notify('ALKALI IGNITION: 2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Fireball!', 'warn', 'energetic_blast');
    }

    // 25. Calcium Carbide + Water -> Acetylene gas burst
    if ((this.solidGrams.CaC2 || 0) > 0.15 && this.has('H2O', 3)) {
      delete this.solidGrams.CaC2; delete this.components.CaC2;
      this.components.CaOH2 = (this.components.CaOH2 || 0) + 18;
      this.temperature = Math.min(94, this.temperature + 30);
      this.bubbleRate = 1.0; this.steamRate = 0.75;
      this.emitVfx('explosion', 0xfbbf24, 1);
      this.addPrecipitate('Calcium Hydroxide', 'Ca(OH)₂', 0xf1f5f9, 1.2);
      notify('Acetylene Generation: CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂!', 'warn', 'energetic_blast');
    }

    // 26. KMnO4 Solid + Glycerin -> Spontaneous Oxidation Flame
    if ((this.solidGrams.KMnO4Solid || 0) > 0.2 && this.has('Glycerin', 3)) {
      delete this.solidGrams.KMnO4Solid; delete this.components.KMnO4Solid;
      this.consume('Glycerin', 6);
      this.temperature = 101.0;
      this.steamRate = 1.0; this.fumeRate = 0.95; this.fumeColor = 0xf3e8ff;
      this.flashTimer = 4.8; this.flashColor = 0xf59e0b;
      this.emitVfx('explosion', 0xf97316, 1);
      this.emitVfx('vaporPlume', 0xf3e8ff, 1);
      this.addPrecipitate('Manganese(III) Oxide', 'Mn₂O₃', 0x334155, 1.4);
      notify('HYPERGOLIC IGNITION: KMnO₄(s) + Glycerol → Flame & Steam!', 'warn', 'energetic_blast');
    }

    // 27. Calcium Metal + Water -> Brisk H2↑ + Milky Ca(OH)2
    if ((this.solidGrams.CaMetal || 0) > 0.1 && hasWatery) {
      delete this.solidGrams.CaMetal; delete this.components.CaMetal;
      this.components.CaOH2 = (this.components.CaOH2 || 0) + 18;
      this.temperature = Math.min(84, this.temperature + 22);
      this.bubbleRate = 1.0; this.steamRate = 0.55;
      this.emitVfx('vaporPlume', 0xe2e8f0, 1);
      this.addPrecipitate('Calcium Hydroxide', 'Ca(OH)₂', 0xf8fafc, 1.1);
      notify('ALKALINE EARTH: Ca(s) + 2 H₂O → Ca(OH)₂↓ + H₂(g)↑');
    }

    // 28. Luminol Chemiluminescence (Luminol + H2O2 + Cu2+/Fe3+)
    if (this.has('Luminol', 1.5) && this.has('H2O2', 2) && this.hasAny(['CuSO4', 'CuCl2', 'FeCl3', 'K4FeCN6'], 0.8) && !this.has('LuminolGlow', 8)) {
      this.consume('Luminol', 4);
      this.consume('H2O2', 3);
      this.flashTimer = 6.5;
      this.flashColor = 0x38bdf8;
      this.components.LuminolGlow = (this.components.LuminolGlow || 0) + 18;
      this.bubbleRate = Math.max(this.bubbleRate, 0.35);
      this.emitVfx('luminol', 0x38bdf8, 1);
      notify('CHEMILUMINESCENCE: Luminol + H₂O₂ → 425 nm Electric Blue Glow!', 'rxn', 'energetic_blast');
    }

    // 28b. Acidified KMnO4 + FeSO4 Volumetric Redox Permanganometry (Decolorization)
    if (this.has('KMnO4', 1) && this.has('FeSO4', 2) && this.hasAny(['H2SO4', 'HCl'], 1)) {
      const amt = Math.min(this.components.KMnO4, this.components.FeSO4 * 0.4);
      this.consume('KMnO4', amt);
      this.consume('FeSO4', amt * 2.2);
      this.components.H2O = (this.components.H2O || 0) + amt * 2.0;
      this.temperature = Math.min(58, this.temperature + 5);
      notify('Permanganometry Redox: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺');
    }

    // 29. Sucrose + H2SO4 Dehydration Carbon Serpent
    if ((this.solidGrams.Sucrose || 0) > 0.2 && this.has('H2SO4', 3)) {
      delete this.solidGrams.Sucrose; delete this.components.Sucrose;
      this.consume('H2SO4', 6);
      this.temperature = 99.0;
      this.foamLevel = 1.0;
      this.steamRate = 1.0;
      this.fumeRate = 0.85; this.fumeColor = 0x27272a;
      this.emitVfx('foamColumn', 0x18181b, 1);
      this.addPrecipitate('Carbon Foam Column', 'C(s)', 0x09090b, 3.2);
      notify('CARBON SERPENT: C₁₂H₂₂O₁₁ + H₂SO₄ → 12 C(s) Foam + Steam!', 'warn', 'energetic_blast');
    }

    // 30. Silver Christmas Tree Displacement (AgNO3 + CuTurnings)
    if (!this.completedReactions.has('ag_tree') && this.has('AgNO3', 2) && (this.solidGrams.CuTurnings || 0) > 0.1) {
      this.completedReactions.add('ag_tree');
      this.consume('AgNO3', Math.min(this.components.AgNO3, 10));
      this.components.CuSO4 = (this.components.CuSO4 || 0) + 12;
      this.flashTimer = 2.6; this.flashColor = 0x93c5fd;
      this.silverMirror = Math.max(this.silverMirror, 0.55);
      this.addPrecipitate('Silver Needles', 'Ag(s)', 0xd8dee6, 1.8);
      this.emitVfx('crystals', 0xe2e8f0, 14);
      notify('SILVER TREE: 2 AgNO₃ + Cu → Cu(NO₃)₂(Blue) + 2 Ag↓ Metallic Crystals!');
    }

    // 31. Purple Permanganate Magic Eraser (KMnO4 + H2O2 + H2SO4)
    if (!this.completedReactions.has('kmno4_erase') && this.has('KMnO4', 1) && this.has('H2O2', 2) && this.hasAny(['H2SO4', 'HCl'], 1)) {
      this.completedReactions.add('kmno4_erase');
      const amt = this.components.KMnO4;
      this.consume('KMnO4', amt);
      this.consume('H2O2', Math.min(this.components.H2O2, 6));
      this.components.H2O = (this.components.H2O || 0) + amt * 1.4;
      this.bubbleRate = 1.0; this.steamRate = 0.45;
      this.flashTimer = 2.0; this.flashColor = 0xe879f9;
      this.emitVfx('vaporPlume', 0xf1f5f9, 1);
      notify('MAGIC ERASER: 2 KMnO₄ + 5 H₂O₂ + 3 H₂SO₄ → Colorless Mn²⁺ + 5 O₂↑!');
    }

    // 32. Emerald Copper Chloride Redox (CuSO4/CuCl2 + HCl + AlPowder)
    if (!this.completedReactions.has('cu_al_emerald') && this.hasAny(['CuSO4', 'CuCl2'], 2) && this.has('HCl', 2) && (this.solidGrams.AlPowder || 0) > 0.1) {
      this.completedReactions.add('cu_al_emerald');
      delete this.solidGrams.AlPowder; delete this.components.AlPowder;
      this.components.CuCl2 = (this.components.CuCl2 || 0) + 14;
      this.temperature = Math.min(82, this.temperature + 26);
      this.bubbleRate = 0.95; this.steamRate = 0.65;
      this.flashTimer = 3.2; this.flashColor = 0x10b981;
      this.addPrecipitate('Spongy Copper', 'Cu(s)', 0xb45309, 1.5);
      this.emitVfx('coloredFire', 0x10b981, 1);
      notify('EMERALD COMPLEX: 2 Al + 3 CuCl₂ → 2 AlCl₃ + 3 Cu↓ (Emerald Glow + H₂↑)!');
    }

    // 33. Nickel-Ammonia Sapphire Complex (NiSO4 + NH3)
    if (!this.completedReactions.has('ni_nh3_complex') && this.has('NiSO4', 2) && this.has('NH3', 2)) {
      this.completedReactions.add('ni_nh3_complex');
      this.consume('NiSO4', Math.min(this.components.NiSO4, 8));
      this.components.CuSO4 = (this.components.CuSO4 || 0) + 10;
      this.flashTimer = 2.4; this.flashColor = 0x6366f1;
      this.emitVfx('plasma', 0x818cf8, 8);
      notify('COORDINATION SHIFT: Ni²⁺(Green) + 6 NH₃ → [Ni(NH₃)₆]²⁺ (Royal Blue-Violet)!');
    }

    // 34. Cobalt Le Chatelier Equilibrium (CoCl2 + HCl)
    if (!this.completedReactions.has('co_eq_blue') && this.has('CoCl2', 2) && this.has('HCl', 2)) {
      this.completedReactions.add('co_eq_blue');
      this.consume('HCl', Math.min(this.components.HCl, 5));
      this.flashTimer = 3.0; this.flashColor = 0x2563eb;
      this.emitVfx('plasma', 0x3b82f6, 8);
      notify('LE CHATELIER: [Co(H₂O)₆]²⁺(Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻(Electric Blue) + 6 H₂O!');
    }

    // 35. Dichromate Blue Peroxide Flash (K2Cr2O7 + H2O2 + H2SO4)
    if (!this.completedReactions.has('cro5_flash') && this.has('K2Cr2O7', 1.5) && this.has('H2O2', 2) && this.hasAny(['H2SO4', 'HCl'], 1)) {
      this.completedReactions.add('cro5_flash');
      this.consume('K2Cr2O7', Math.min(this.components.K2Cr2O7, 6));
      this.consume('H2O2', Math.min(this.components.H2O2, 6));
      this.components.NiSO4 = (this.components.NiSO4 || 0) + 12;
      this.bubbleRate = 0.85;
      this.flashTimer = 3.8; this.flashColor = 0x1d4ed8;
      this.emitVfx('plasma', 0x2563eb, 10);
      this.emitVfx('vaporPlume', 0xa7f3d0, 1);
      notify('CHROMIUM PEROXIDE: Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅(Royal Blue!) → Cr³⁺(Emerald)!');
    }

    // --- COMPLETE +1 / +2 & JEE PRACTICAL SALT ANALYSIS CONFIRMATORY SUITE ---
    // 36. Cu²⁺ + K₄[Fe(CN)₆] -> Chocolate Brown Copper Ferrocyanide
    if (!this.completedReactions.has('cu_ferro') && this.hasAny(['CuSO4', 'CuCl2'], 1.5) && this.has('K4FeCN6', 1.5)) {
      this.completedReactions.add('cu_ferro');
      this.addPrecipitate('Copper Ferrocyanide', 'Cu₂[Fe(CN)₆]', 0x5c2d16, 1.8);
      notify('Cu²⁺ CONFIRMED: 2 Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆]↓ (Chocolate Brown!)');
    }
    // 37. Zn²⁺ + NaOH -> White Zn(OH)₂ (Amphoteric — dissolves in excess NaOH!)
    if (!this.completedReactions.has('zn_oh') && this.has('ZnSO4', 2) && this.has('NaOH', 2)) {
      this.completedReactions.add('zn_oh');
      if ((this.components.NaOH || 0) > (this.components.ZnSO4 || 0) * 1.4) {
        notify('Zn²⁺ AMPHOTERIC: Excess NaOH dissolves Zn(OH)₂↓ → [Zn(OH)₄]²⁻ (Clear)!');
      } else {
        this.addPrecipitate('Zinc Hydroxide', 'Zn(OH)₂', 0xd8dee6, 1.4);
        notify('Zn²⁺ TEST: ZnSO₄ + 2 NaOH → Zn(OH)₂↓ (White; soluble in excess NaOH!)');
      }
    }
    // 38. Al³⁺ + NH₃ -> Gelatinous White Al(OH)₃
    if (!this.completedReactions.has('al_oh') && this.has('AlCl3', 1.5) && this.has('NH3', 1.5)) {
      this.completedReactions.add('al_oh');
      this.addPrecipitate('Aluminum Hydroxide', 'Al(OH)₃', 0xdce3eb, 1.6);
      notify('Gr III Al³⁺ CONFIRMED: AlCl₃ + 3 NH₄OH → Al(OH)₃↓ (Gelatinous White!)');
    }
    // 39. Mn²⁺ + Na₂S -> Buff-Pink MnS
    if (!this.completedReactions.has('mn_s') && this.has('MnSO4', 1.5) && this.has('Na2S', 1.5)) {
      this.completedReactions.add('mn_s');
      this.addPrecipitate('Manganese Sulfide', 'MnS', 0xf9a8d4, 1.5);
      notify('Gr IV Mn²⁺ CONFIRMED: Mn²⁺ + S²⁻ → MnS↓ (Buff-Pink Precipitate!)');
    }
    // 40. Ni²⁺ + NaOH -> Apple-Green Ni(OH)₂
    if (!this.completedReactions.has('ni_oh') && this.has('NiSO4', 1.5) && this.has('NaOH', 1.5)) {
      this.completedReactions.add('ni_oh');
      this.addPrecipitate('Nickel(II) Hydroxide', 'Ni(OH)₂', 0x4ade80, 1.5);
      notify('Gr IV Ni²⁺ TEST: Ni²⁺ + 2 OH⁻ → Ni(OH)₂↓ (Apple-Green Precipitate!)');
    }
    // 41. Co²⁺ + KSCN -> Deep Blue [Co(SCN)₄]²⁻
    if (!this.completedReactions.has('co_scn') && this.has('CoCl2', 1.5) && this.has('KSCN', 1.5)) {
      this.completedReactions.add('co_scn');
      this.flashTimer = 2.6; this.flashColor = 0x2563eb;
      this.emitVfx('plasma', 0x3b82f6, 7);
      notify('Co²⁺ CONFIRMED: Co²⁺ + 4 SCN⁻ → [Co(SCN)₄]²⁻ (Intense Blue Complex!)');
    }
    // 42. CO₃²⁻ + Ca(OH)₂ -> Milky White CaCO₃ (Limewater Test!)
    if (!this.completedReactions.has('co3_lime') && this.hasAny(['Na2CO3', 'NaHCO3'], 1.5) && this.has('CaOH2', 1.5)) {
      this.completedReactions.add('co3_lime');
      this.addPrecipitate('Calcium Carbonate', 'CaCO₃', 0xd8dee6, 1.7);
      notify('CO₃²⁻ CONFIRMED: CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky White Limewater!)');
    }
    // 43. S²⁻ + Pb²⁺ -> Jet-Black PbS
    if (!this.completedReactions.has('s_pbs') && this.has('Na2S', 1.5) && this.has('PbNO3', 1.5)) {
      this.completedReactions.add('s_pbs');
      this.addPrecipitate('Lead(II) Sulfide', 'PbS', 0x0f172a, 1.8);
      notify('S²⁻ CONFIRMED: Pb²⁺ + S²⁻ → PbS↓ (Jet-Black Precipitate!)');
    }
    // 44. Br⁻ + AgNO₃ -> Pale Yellow AgBr
    if (!this.completedReactions.has('br_ag') && this.has('KBr', 1.5) && this.has('AgNO3', 1.5)) {
      this.completedReactions.add('br_ag');
      this.addPrecipitate('Silver Bromide', 'AgBr', 0xfef08a, 1.6);
      notify('Br⁻ CONFIRMED: Ag⁺ + Br⁻ → AgBr↓ (Pale Yellow, sparingly sol. in NH₃!)');
    }
    // 45. CH₃COO⁻ + FeCl₃ -> Wine-Red [Fe(CH₃COO)₃] Complex
    if (!this.completedReactions.has('acetate_fe') && this.has('CH3COOH', 1.5) && this.has('FeCl3', 1.5)) {
      this.completedReactions.add('acetate_fe');
      this.flashTimer = 2.4; this.flashColor = 0x991b1b;
      notify('CH₃COO⁻ CONFIRMED: 3 CH₃COO⁻ + Fe³⁺ → Fe(CH₃COO)₃ (Wine-Red Complex!)');
    }
    // 46. NO₂⁻ + KI + Starch + Acid -> Deep Blue Starch-Iodine
    if (!this.completedReactions.has('no2_starch') && this.has('NaNO2', 1.5) && this.has('KI', 1.5) && this.has('Starch', 0.5) && this.hasAny(['HCl', 'H2SO4'], 1)) {
      this.completedReactions.add('no2_starch');
      this.flashTimer = 2.8; this.flashColor = 0x1e3a8a;
      this.emitVfx('plasma', 0x3b82f6, 8);
      notify('NO₂⁻ CONFIRMED: 2 NO₂⁻ + 2 I⁻ + 4 H⁺ → I₂ + 2 NO↑ (Deep Blue w/ Starch!)');
    }
    // 47. CrO₄²⁻ + Ba²⁺/Pb²⁺ -> Canary Yellow BaCrO₄ / PbCrO₄
    if (!this.completedReactions.has('cro4_yellow') && this.has('K2CrO4', 1.5) && this.hasAny(['BaCl2', 'PbNO3'], 1.5)) {
      this.completedReactions.add('cro4_yellow');
      const ion = this.has('PbNO3', 1.5) ? 'PbCrO₄' : 'BaCrO₄';
      this.addPrecipitate(ion === 'PbCrO₄' ? 'Lead Chromate' : 'Barium Chromate', ion, 0xfacc15, 1.8);
      this.emitVfx('precipitateCloud', 0xfacc15, 16);
      notify(`${ion === 'PbCrO₄' ? 'Pb²⁺' : 'Ba²⁺'} CONFIRMED: Bright Canary Yellow ${ion}↓!`);
    }

    // === 32 NEW +1/+2, JEE, ORGANIC & INORGANIC CURRICULUM REACTIONS ===
    const addCurriculum = (key, cond, fn) => {
      if (!this.completedReactions.has(key) && cond) {
        this.completedReactions.add(key);
        fn();
      }
    };
    addCurriculum('cu_carbonate', this.has('CuSO4', 1.5) && this.has('Na2CO3', 1.5), () => {
      this.addPrecipitate('Basic Copper Carbonate', 'Cu₂(OH)₂CO₃', 0x2dd4bf, 1.7);
      this.bubbleRate = Math.max(this.bubbleRate, 0.35);
      this.emitVfx('precipitateCloud', 0x2dd4bf, 16);
      this.emitVfx('gasEffervescence', 0x2dd4bf, 10);
      this.lastEquation = '2 CuSO₄ + 2 Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ (Malachite) + CO₂↑';
      notify('Malachite Basic Copper Carbonate↓ (Turquoise) + CO₂↑!');
    });
    addCurriculum('fe2_naoh', this.has('FeSO4', 1.5) && this.hasAny(['NaOH', 'KOH'], 1.5), () => {
      this.addPrecipitate('Iron(II) Hydroxide', 'Fe(OH)₂', 0x4d7c0f, 1.6);
      this.emitVfx('precipitateCloud', 0x65a30d, 16);
      this.lastEquation = 'FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green) + Na₂SO₄';
      notify('Fe²⁺ CONFIRMED: Dirty-Green Fe(OH)₂↓ (air-oxidizes to brown Fe(OH)₃)!');
    });
    addCurriculum('fe3_naoh', this.has('FeCl3', 1.5) && this.hasAny(['NaOH', 'KOH', 'NH3'], 1.5), () => {
      this.addPrecipitate('Iron(III) Hydroxide', 'Fe(OH)₃', 0x9a3412, 1.8);
      this.emitVfx('precipitateCloud', 0xb45309, 18);
      this.lastEquation = 'FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Reddish-Brown) + 3 NaCl';
      notify('Fe³⁺ Group III: Reddish-Brown Gelatinous Fe(OH)₃↓!');
    });
    addCurriculum('ca_co3_ppt', this.has('CaCl2', 1.5) && this.has('Na2CO3', 1.5), () => {
      this.addPrecipitate('Calcium Carbonate', 'CaCO₃', 0xf8fafc, 1.7);
      this.emitVfx('precipitateCloud', 0xf8fafc, 16);
      this.lastEquation = 'CaCl₂ + Na₂CO₃ → CaCO₃↓ (White Chalk) + 2 NaCl';
      notify('Ca²⁺ Group V: White Chalky CaCO₃↓ Precipitate!');
    });
    addCurriculum('ba_co3_ppt', this.has('BaCl2', 1.5) && this.has('Na2CO3', 1.5), () => {
      this.addPrecipitate('Barium Carbonate', 'BaCO₃', 0xf1f5f9, 1.8);
      this.emitVfx('precipitateCloud', 0xe2e8f0, 16);
      this.lastEquation = 'BaCl₂ + Na₂CO₃ → BaCO₃↓ (White) + 2 NaCl';
      notify('Ba²⁺ Group V: Dense White BaCO₃↓ (soluble in CH₃COOH)!');
    });
    addCurriculum('sr_so4_ppt', this.has('SrCl2', 1.5) && this.hasAny(['H2SO4', 'CuSO4', 'FeSO4', 'ZnSO4'], 1.5), () => {
      this.addPrecipitate('Strontium Sulfate', 'SrSO₄', 0xf8fafc, 1.6);
      this.emitVfx('precipitateCloud', 0xf1f5f9, 14);
      this.lastEquation = 'Sr²⁺ + SO₄²⁻ → SrSO₄↓ (White, Ksp = 3.4×10⁻⁷)';
      notify('Sr²⁺ Group V: Fine White SrSO₄↓ Precipitate!');
    });
    addCurriculum('sr_co3_ppt', this.has('SrCl2', 1.5) && this.has('Na2CO3', 1.5), () => {
      this.addPrecipitate('Strontium Carbonate', 'SrCO₃', 0xf8fafc, 1.6);
      this.emitVfx('precipitateCloud', 0xf8fafc, 14);
      this.lastEquation = 'SrCl₂ + Na₂CO₃ → SrCO₃↓ (White) + 2 NaCl';
      notify('Sr²⁺ CONFIRMED: White SrCO₃↓ Precipitate!');
    });
    addCurriculum('co_oh_blue', this.has('CoCl2', 1.5) && this.hasAny(['NaOH', 'KOH'], 1.5), () => {
      this.addPrecipitate('Cobalt(II) Hydroxide', 'Co(OH)₂', 0x2563eb, 1.6);
      this.emitVfx('precipitateCloud', 0x3b82f6, 16);
      this.lastEquation = 'CoCl₂ + 2 NaOH → Co(OH)₂↓ (Blue → Rose Pink on warm)';
      notify('Co²⁺: Sky-Blue Basic Cobalt Hydroxide Co(OH)₂↓!');
    });
    addCurriculum('co_s_black', this.has('CoCl2', 1.5) && this.has('Na2S', 1.5), () => {
      this.addPrecipitate('Cobalt Sulfide', 'CoS', 0x0f172a, 1.7);
      this.emitVfx('precipitateCloud', 0x1e293b, 14);
      this.lastEquation = 'CoCl₂ + Na₂S → CoS↓ (Black, Group IV) + 2 NaCl';
      notify('Co²⁺ Group IV: Black CoS↓ Precipitate!');
    });
    addCurriculum('ni_s_black', this.has('NiSO4', 1.5) && this.has('Na2S', 1.5), () => {
      this.addPrecipitate('Nickel Sulfide', 'NiS', 0x09090b, 1.7);
      this.emitVfx('precipitateCloud', 0x18181b, 14);
      this.lastEquation = 'NiSO₄ + Na₂S → NiS↓ (Black, Group IV) + Na₂SO₄';
      notify('Ni²⁺ Group IV: Black NiS↓ Precipitate!');
    });
    addCurriculum('zn_s_white', this.has('ZnSO4', 1.5) && this.has('Na2S', 1.5), () => {
      this.addPrecipitate('Zinc Sulfide', 'ZnS', 0xf8fafc, 1.7);
      this.emitVfx('precipitateCloud', 0xf8fafc, 16);
      this.lastEquation = 'ZnSO₄ + Na₂S → ZnS↓ (Dirty White, Group IV) + Na₂SO₄';
      notify('Zn²⁺ Group IV: Classic White ZnS↓ Precipitate!');
    });
    addCurriculum('zn_ferro_white', this.has('ZnSO4', 1.5) && this.has('K4FeCN6', 1.5), () => {
      this.addPrecipitate('Zinc Ferrocyanide', 'Zn₂[Fe(CN)₆]', 0xe0f2fe, 1.6);
      this.emitVfx('precipitateCloud', 0xbae6fd, 16);
      this.lastEquation = '2 Zn²⁺ + [Fe(CN)₆]⁴⁻ → Zn₂[Fe(CN)₆]↓ (Bluish-White)';
      notify('Zn²⁺ CONFIRMED: Bluish-White Zn₂[Fe(CN)₆]↓!');
    });
    addCurriculum('fe_s_black', this.hasAny(['FeSO4', 'FeCl3'], 1.5) && this.has('Na2S', 1.5), () => {
      this.addPrecipitate('Iron Sulfide', 'FeS', 0x18181b, 1.7);
      this.emitVfx('precipitateCloud', 0x27272a, 14);
      this.lastEquation = 'Fe²⁺ + S²⁻ → FeS↓ (Black, soluble in dil. HCl → H₂S↑)';
      notify('FeS↓ Jet-Black Precipitate formed!');
    });
    addCurriculum('ag_s_black', this.has('AgNO3', 1.5) && this.has('Na2S', 1.5), () => {
      this.addPrecipitate('Silver Sulfide', 'Ag₂S', 0x09090b, 1.8);
      this.emitVfx('precipitateCloud', 0x18181b, 14);
      this.lastEquation = '2 AgNO₃ + Na₂S → Ag₂S↓ (Tarnish Black) + 2 NaNO₃';
      notify('Silver Tarnish: Dense Black Ag₂S↓!');
    });
    addCurriculum('ag_oh_brown', this.has('AgNO3', 1.5) && this.hasAny(['NaOH', 'KOH'], 1.5), () => {
      this.addPrecipitate('Silver(I) Oxide', 'Ag₂O', 0x78350f, 1.6);
      this.emitVfx('precipitateCloud', 0x92400e, 14);
      this.lastEquation = '2 AgNO₃ + 2 NaOH → Ag₂O↓ (Brown) + H₂O + 2 NaNO₃';
      notify('Brown Ag₂O↓ Precipitate (dissolves in NH₄OH → Tollens!)');
    });
    addCurriculum('ag_co3_yellow', this.has('AgNO3', 1.5) && this.has('Na2CO3', 1.5), () => {
      this.addPrecipitate('Silver Carbonate', 'Ag₂CO₃', 0xfef08a, 1.5);
      this.emitVfx('precipitateCloud', 0xfde047, 14);
      this.lastEquation = '2 AgNO₃ + Na₂CO₃ → Ag₂CO₃↓ (Pale Yellow) + 2 NaNO₃';
      notify('Pale Yellow Ag₂CO₃↓ Precipitate!');
    });
    addCurriculum('pb_co3_white', this.has('PbNO3', 1.5) && this.has('Na2CO3', 1.5), () => {
      this.addPrecipitate('Lead Carbonate', 'PbCO₃', 0xf8fafc, 1.8);
      this.emitVfx('precipitateCloud', 0xf1f5f9, 16);
      this.lastEquation = 'Pb(NO₃)₂ + Na₂CO₃ → PbCO₃↓ (White Lead) + 2 NaNO₃';
      notify('White Lead Carbonate (PbCO₃↓) precipitated!');
    });
    addCurriculum('pb_so4_white', this.has('PbNO3', 1.5) && this.hasAny(['H2SO4', 'CuSO4', 'ZnSO4'], 1.5), () => {
      this.addPrecipitate('Lead(II) Sulfate', 'PbSO₄', 0xf8fafc, 1.9);
      this.emitVfx('precipitateCloud', 0xffffff, 16);
      this.lastEquation = 'Pb²⁺ + SO₄²⁻ → PbSO₄↓ (Dense White, Lead-Acid Battery)';
      notify('Pb²⁺ CONFIRMED: Dense White PbSO₄↓!');
    });
    addCurriculum('pb_cl2_white', this.has('PbNO3', 1.5) && this.hasAny(['HCl', 'NaCl'], 1.5), () => {
      this.addPrecipitate('Lead(II) Chloride', 'PbCl₂', 0xf8fafc, 1.7);
      this.emitVfx('crystalGrowth', 0xf8fafc, 14);
      this.lastEquation = 'Pb²⁺ + 2 Cl⁻ → PbCl₂↓ (White, Group I — sol. in hot H₂O)';
      notify('Group I Pb²⁺: White PbCl₂↓ Needle Crystals!');
    });
    addCurriculum('ca_oxalate_white', this.has('CaCl2', 1.5) && this.has('H2C2O4', 1.5), () => {
      this.addPrecipitate('Calcium Oxalate', 'CaC₂O₄', 0xf8fafc, 1.6);
      this.emitVfx('crystalGrowth', 0xe2e8f0, 14);
      this.lastEquation = 'Ca²⁺ + C₂O₄²⁻ → CaC₂O₄↓ (White, confirmatory Ca²⁺ test!)';
      notify('Ca²⁺ CONFIRMED: White Calcium Oxalate CaC₂O₄↓!');
    });
    addCurriculum('cu_ki_iodometry', this.hasAny(['CuSO4', 'CuCl2'], 1.5) && this.has('KI', 1.5), () => {
      this.addPrecipitate('Copper(I) Iodide', 'CuI', 0xf5f5f4, 1.6);
      this.components.Iodine = (this.components.Iodine || 0) + 6;
      this.emitVfx('colorWave', 0x92400e, 14);
      this.lastEquation = '2 Cu²⁺ + 4 I⁻ → 2 CuI↓ (White) + I₂ (Brown Solution)';
      notify('Iodometry: White CuI↓ + Liberated Brown I₂!');
    });
    addCurriculum('fe3_ki_redox', this.has('FeCl3', 1.5) && this.has('KI', 1.5), () => {
      this.components.Iodine = (this.components.Iodine || 0) + 8;
      this.emitVfx('colorWave', 0x78350f, 14);
      this.lastEquation = '2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂ (Brown — Redox!)';
      notify('Redox: Fe³⁺ oxidizes I⁻ → Brown I₂ (turns blue w/ Starch)!');
    });
    addCurriculum('iodine_thiosulfate', this.has('Iodine', 1.5) && this.has('Na2S2O3', 1.5), () => {
      this.consume('Iodine', Math.min(this.components.Iodine || 0, 14));
      this.emitVfx('colorWave', 0xe0f2fe, 14);
      this.lastEquation = 'I₂ (Brown) + 2 S₂O₃²⁻ → 2 I⁻ (Colorless) + S₄O₆²⁻';
      notify('Iodometric Titration: Thiosulfate bleached brown I₂ colorless!');
    });
    addCurriculum('bromine_thiosulfate', this.has('BromineWater', 1.5) && this.has('Na2S2O3', 1.5), () => {
      this.consume('BromineWater', Math.min(this.components.BromineWater || 0, 12));
      this.emitVfx('colorWave', 0xf0f9ff, 12);
      this.lastEquation = 'Br₂ + S₂O₃²⁻ → 2 Br⁻ (Colorless) + SO₄²⁻';
      notify('Bromine Water decolorized by Sodium Thiosulfate!');
    });
    addCurriculum('so3_dichromate', this.has('Na2SO3', 1.5) && this.has('K2Cr2O7', 1.5) && this.hasAny(['H2SO4', 'HCl'], 1), () => {
      this.flashTimer = 2.6; this.flashColor = 0x16a34a;
      this.emitVfx('colorWave', 0x16a34a, 16);
      this.lastEquation = 'Cr₂O₇²⁻ (Orange) + 3 SO₃²⁻ + 8 H⁺ → 2 Cr³⁺ (Green) + 3 SO₄²⁻ + 4 H₂O';
      notify('SO₃²⁻ CONFIRMED: Orange Dichromate turned Emerald Green Cr³⁺!');
    });
    addCurriculum('eth_dichromate_breath', this.has('Ethanol', 2) && this.has('K2Cr2O7', 1.5) && this.has('H2SO4', 1.5), () => {
      this.temperature = Math.min(95, this.temperature + 14);
      this.flashTimer = 2.8; this.flashColor = 0x059669;
      this.emitVfx('colorWave', 0x10b981, 16);
      this.lastEquation = '3 C₂H₅OH + 2 Cr₂O₇²⁻ + 16 H⁺ → 3 CH₃COOH + 4 Cr³⁺ (Green)';
      notify('Breathalyzer Chemistry: Ethanol turns orange Cr₂O₇²⁻ Green!');
    });
    addCurriculum('so3_ba_ppt', this.has('Na2SO3', 1.5) && this.has('BaCl2', 1.5), () => {
      this.addPrecipitate('Barium Sulfite', 'BaSO₃', 0xf8fafc, 1.5);
      this.emitVfx('precipitateCloud', 0xf1f5f9, 14);
      this.lastEquation = 'Ba²⁺ + SO₃²⁻ → BaSO₃↓ (White, dissolves in dil. HCl!)';
      notify('SO₃²⁻ Test: White BaSO₃↓ (distinguishes from acid-insoluble BaSO₄)!');
    });
    addCurriculum('na2s2o3_acid_clock', this.has('Na2S2O3', 2) && this.hasAny(['HCl', 'H2SO4'], 1.5), () => {
      this.addPrecipitate('Colloidal Sulfur', 'S(s)', 0xfef08a, 1.4);
      this.bubbleRate = Math.max(this.bubbleRate, 0.35);
      this.emitVfx('precipitateCloud', 0xfde047, 16);
      this.lastEquation = 'S₂O₃²⁻ + 2 H⁺ → S↓ (Milky Yellow) + SO₂↑ + H₂O';
      notify('Disappearing Cross Kinetics: Colloidal Sulfur S↓ clouds vessel!');
    });
    addCurriculum('fe3_oxalate_yellow', this.has('FeCl3', 1.5) && this.has('H2C2O4', 2) && !this.has('KSCN', 0.5), () => {
      this.flashTimer = 2.0; this.flashColor = 0xa3e635;
      this.emitVfx('colorWave', 0x84cc16, 12);
      this.lastEquation = 'Fe³⁺ + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Chartreuse-Green Complex)';
      notify('Ferrioxalate Complex [Fe(C₂O₄)₃]³⁻ formed (light-sensitive blueprint ink)!');
    });
    addCurriculum('nh4oh_hcl_white_fume', this.has('NH3', 1.5) && this.has('HCl', 1.5), () => {
      this.fumeRate = 1.0; this.fumeColor = 0xf8fafc;
      this.emitVfx('smokeCascade', 0xf8fafc, 24);
      this.lastEquation = 'NH₃(g) + HCl(g) → NH₄Cl(s) (Dense White Aerosol)';
      notify('Classic Ammonium Chloride White Smoke Ring NH₄Cl(s)!');
    });
    addCurriculum('hno3_cu_brown_gas', this.has('HNO3', 2) && (this.solidGrams.CuTurnings || 0) > 0.1, () => {
      this.temperature = Math.min(95, this.temperature + 18);
      this.bubbleRate = 0.85; this.fumeRate = 0.9; this.fumeColor = 0x92400e;
      this.emitVfx('gasEffervescence', 0xb45309, 22);
      this.lastEquation = 'Cu + 4 HNO₃ → Cu(NO₃)₂(Blue-Green) + 2 NO₂↑(Brown) + 2 H₂O';
      notify('Toxic Brown NO₂↑ Fumes from Cu + conc. HNO₃! Run in Fume Hood!', 'warn');
    });
    addCurriculum('ca_h2o_fizz', (this.solidGrams.CaMetal || 0) > 0.1 && this.has('H2O', 2), () => {
      this.temperature = Math.min(82, this.temperature + 16);
      this.bubbleRate = 0.9;
      this.addPrecipitate('Calcium Hydroxide', 'Ca(OH)₂', 0xf8fafc, 1.5);
      this.emitVfx('gasEffervescence', 0xe0f2fe, 22);
      this.lastEquation = 'Ca(s) + 2 H₂O → Ca(OH)₂↓ (Milky) + H₂(g)↑';
      notify('Calcium + Water: Brisk H₂↑ Bubbles & Milky Ca(OH)₂↓!');
    });
    addCurriculum('li_h2o_crimson', (this.solidGrams.LiMetal || 0) > 0.1 && this.has('H2O', 2), () => {
      this.temperature = Math.min(88, this.temperature + 22);
      this.bubbleRate = 0.95;
      this.flashTimer = 2.6; this.flashColor = 0xf43f5e;
      this.emitVfx('gasEffervescence', 0xfda4af, 22);
      this.emitVfx('atomicFlame', 0xf43f5e, 14);
      this.lastEquation = '2 Li(s) + 2 H₂O → 2 LiOH + H₂↑ + Crimson Emission';
      notify('Lithium + Water: Vigorous H₂↑ & Crimson Flame Glow!');
    });

    // === 22 NEW ENJOYABLE, SPECTACULAR & VISUAL SHOWCASE REACTIONS ===
    addCurriculum('golden_shower_pb_i', this.has('PbNO3', 2) && this.has('KI', 2), () => {
      this.addPrecipitate('Lead(II) Iodide Hexagonal Plates', 'PbI₂', 0xfacc15, 2.2);
      this.emitVfx('crystalGrowth', 0xfde047, 26);
      this.lastEquation = 'Pb(NO₃)₂ + 2 KI → PbI₂↓ (Shimmering Golden Rain!)';
      notify('✨ GOLDEN RAIN: Shimmering Hexagonal PbI₂ Crystals!', 'rxn', 'golden_rain');
    });
    addCurriculum('silver_christmas_tree', this.has('AgNO3', 2) && (this.solidGrams.CuTurnings || 0) > 0.1, () => {
      this.silverMirror = Math.max(this.silverMirror, 0.55);
      this.emitVfx('metalPlate', 0xe2e8f0, 22);
      this.emitVfx('colorWave', 0x0284c7, 12);
      this.lastEquation = 'Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag(s)↓ (Dendrites)';
      notify('✨ SILVER TREE: Metallic Ag Crystals plating onto Copper!', 'rxn');
    });
    addCurriculum('copper_garden_zn', this.has('CuSO4', 2) && (this.solidGrams.ZnGranules || 0) > 0.1, () => {
      this.addPrecipitate('Spongy Copper Metal', 'Cu(s)', 0xc2410c, 1.8);
      this.temperature = Math.min(82, this.temperature + 12);
      this.emitVfx('metalPlate', 0xd97745, 20);
      this.lastEquation = 'Zn(s) + CuSO₄(Blue) → ZnSO₄(Clear) + Cu(s)↓ (Red-Brown)';
      notify('✨ DISPLACEMENT GARDEN: Copper plating on Zinc granules!', 'rxn');
    });
    addCurriculum('rainbow_ph_acid', this.has('UniversalInd', 0.4) && this.hasAny(['HCl', 'H2SO4', 'CH3COOH'], 1.5), () => {
      this.emitVfx('colorWave', 0xef4444, 18);
      this.lastEquation = 'H⁺ + Universal Indicator → Crimson-Red (pH < 3)';
      notify('🌈 RAINBOW pH: Shifted to Vivid Acid Crimson!', 'rxn');
    });
    addCurriculum('rainbow_ph_base', this.has('UniversalInd', 0.4) && this.hasAny(['NaOH', 'KOH', 'NH3'], 1.5), () => {
      this.emitVfx('colorWave', 0x3b82f6, 18);
      this.lastEquation = 'OH⁻ + Universal Indicator → Deep Indigo-Blue (pH > 11)';
      notify('🌈 RAINBOW pH: Shifted to Deep Alkaline Indigo!', 'rxn');
    });
    addCurriculum('crimson_sr_flame_mix', this.has('SrCl2', 1.5) && this.has('Ethanol', 2), () => {
      this.flashTimer = 3.2; this.flashColor = 0xef4444;
      this.emitVfx('atomicFlame', 0xef4444, 18);
      this.lastEquation = 'Sr²⁺ (650–680 nm) → Brilliant Crimson Fire';
      notify('🔥 CRIMSON FIRE PREP: Heat for Scarlet Strontium Emission!', 'rxn');
    });
    addCurriculum('emerald_cu_flame_mix', this.hasAny(['CuCl2', 'CuSO4'], 1.5) && this.has('Ethanol', 2), () => {
      this.flashTimer = 3.2; this.flashColor = 0x10b981;
      this.emitVfx('atomicFlame', 0x10b981, 18);
      this.lastEquation = 'Cu²⁺ (510–530 nm) → Emerald-Green Fire';
      notify('🔥 EMERALD FIRE PREP: Heat for Vivid Green Copper Flame!', 'rxn');
    });
    addCurriculum('lilac_k_flame_mix', this.hasAny(['KI', 'KBr', 'KClO3'], 1.5) && this.has('Ethanol', 2), () => {
      this.flashTimer = 3.2; this.flashColor = 0xc084fc;
      this.emitVfx('atomicFlame', 0xc084fc, 18);
      this.lastEquation = 'K⁺ (766 nm / 404 nm) → Royal Violet-Lilac Fire';
      notify('🔥 LILAC FIRE PREP: Heat for Potassium Violet Emission!', 'rxn');
    });
    addCurriculum('golden_na_flame_mix', this.has('NaCl', 1.5) && this.has('Ethanol', 2), () => {
      this.flashTimer = 3.2; this.flashColor = 0xfbbf24;
      this.emitVfx('atomicFlame', 0xfbbf24, 18);
      this.lastEquation = 'Na⁺ D-line (589 nm) → Intense Golden-Yellow Fire';
      notify('🔥 GOLDEN FIRE PREP: Classic Sodium D-Line Emission!', 'rxn');
    });
    addCurriculum('apple_green_ba_mix', this.has('BaCl2', 1.5) && this.has('Ethanol', 2), () => {
      this.flashTimer = 3.2; this.flashColor = 0x84cc16;
      this.emitVfx('atomicFlame', 0x84cc16, 18);
      this.lastEquation = 'Ba²⁺ (524 nm) → Apple-Green Pyrotechnic Flame';
      notify('🔥 APPLE-GREEN FIRE PREP: Barium Pyrotechnic Emission!', 'rxn');
    });
    addCurriculum('magic_purple_blood_fade', this.has('KMnO4', 1.5) && this.has('Na2SO3', 1.5), () => {
      this.consume('KMnO4', Math.min(this.components.KMnO4 || 0, 12));
      this.emitVfx('colorWave', 0xf8fafc, 16);
      this.lastEquation = 'MnO₄⁻ (Purple) → Mn²⁺ (Crystal Clear Magic Trick)';
      notify('✨ WATER-INTO-WINE REVERSE: Purple KMnO₄ vanished crystal clear!', 'rxn');
    });
    addCurriculum('cobalt_mood_ring', this.has('CoCl2', 1.5) && this.has('H2O', 3) && this.has('HCl', 1.5), () => {
      this.emitVfx('colorWave', 0x2563eb, 16);
      this.lastEquation = '[Co(H₂O)₆]²⁺ (Pink) ⇌ [CoCl₄]²⁻ (Electric Blue)';
      notify('✨ LIQUID MOOD RING: Co(II) switched Pink ↔ Electric Blue!', 'rxn');
    });
    addCurriculum('carbon_dehydration_snake', (this.solidGrams.Sucrose || 0) > 0.2 && this.has('H2SO4', 3), () => {
      this.temperature = Math.min(98, this.temperature + 42);
      this.foamLevel = Math.max(this.foamLevel, 0.95);
      this.fumeRate = 0.85; this.fumeColor = 0xd4d4d8;
      this.addPrecipitate('Porous Carbon Tower', 'C(s)', 0x09090b, 3.0);
      this.emitVfx('foamEruption', 0x18181b, 20);
      this.emitVfx('smokeCascade', 0xe2e8f0, 14);
      this.lastEquation = 'C₁₂H₂₂O₁₁ —[conc. H₂SO₄]→ 12 C(s)↑ + 11 H₂O(g)↑';
      notify('🐍 BLACK CARBON SERPENT: Expanding Carbon Tower rising!', 'rxn', 'carbon_snake');
    });
    addCurriculum('luminol_electric_glow', this.has('Luminol', 1.5) && this.has('H2O2', 1.5) && this.hasAny(['FeCl3', 'K4FeCN6', 'CuSO4'], 0.8), () => {
      this.flashTimer = 6.5; this.flashColor = 0x38bdf8;
      this.emitVfx('chemilum', 0x38bdf8, 28);
      this.lastEquation = 'Luminol + H₂O₂ —[Fe³⁺/Cu²⁺]→ 3-APA* + hν (425 nm Blue Glow)';
      notify('✨ FORENSIC LUMINOL: Cold Electric-Blue Chemiluminescence!', 'rxn', 'luminol_glow');
    });
    addCurriculum('dry_ice_cascade_demo', this.has('NaHCO3', 1.5) && this.has('CH3COOH', 1.5) && this.has('H2O', 2), () => {
      this.temperature = Math.max(10, this.temperature - 6.5);
      this.bubbleRate = 0.92;
      this.emitVfx('gasEffervescence', 0xf8fafc, 22);
      this.emitVfx('smokeCascade', 0xe2e8f0, 16);
      this.lastEquation = 'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑ (ΔH > 0 Cool!)';
      notify('❄️ ENDOTHERMIC FIZZ: Vessel cooled ΔT ≈ −6.5 °C with CO₂ cascade!', 'rxn');
    });
    addCurriculum('ferro_blood_vanish', this.has('FeCl3', 1) && this.has('KSCN', 1) && this.has('H2C2O4', 1.5), () => {
      this.emitVfx('colorWave', 0xfef3c7, 16);
      this.lastEquation = '[Fe(SCN)]²⁺ (Blood Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Colorless)';
      notify('✨ VANISHING BLOOD: Oxalate erased Blood-Red Fe(SCN)²⁺!', 'rxn');
    });
    addCurriculum('purple_iodine_vapor_burst', (this.solidGrams.AlPowder || 0) > 0.1 && (this.solidGrams.IodineSolid || 0) > 0.1 && this.has('H2O', 0.5), () => {
      this.temperature = Math.min(98, this.temperature + 45);
      this.fumeRate = 1.0; this.fumeColor = 0x7e22ce;
      this.flashTimer = 4.2; this.flashColor = 0xa855f7;
      this.emitVfx('vaporPlume', 0x9333ea, 24);
      this.emitVfx('sparkShower', 0xe879f9, 18);
      this.lastEquation = '2 Al + 3 I₂ —[H₂O cat.]→ 2 AlI₃ + Violet I₂(g) Plume!';
      notify('💜 AL + I₂ VIOLET ERUPTION: Instant Purple Iodine Sublimation!', 'rxn', 'purple_vapor');
    });
    addCurriculum('chameleon_sugar_magic', this.has('KMnO4', 1.5) && this.has('NaOH', 1.5) && this.has('Glucose', 1.5), () => {
      this.chameleonTimer = 14.0;
      this.emitVfx('colorWave', 0x9333ea, 16);
      this.lastEquation = 'MnO₄⁻ (Violet) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)';
      notify('🦎 CHEMICAL CHAMELEON: Cycling Violet → Blue → Green → Gold!', 'rxn');
    });
    addCurriculum('violet_phenol_ink', this.has('Phenol', 1.5) && this.has('FeCl3', 1.5), () => {
      this.emitVfx('colorWave', 0x6d28d9, 16);
      this.lastEquation = '6 C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ (Royal Violet Ink)';
      notify('💜 INVISIBLE INK REVEAL: Deep Violet Phenol–Fe(III) Complex!', 'rxn');
    });
    addCurriculum('blue_chromium_butterfly', this.has('K2Cr2O7', 1.5) && this.has('H2SO4', 1) && this.has('H2O2', 1.5), () => {
      this.flashTimer = 3.8; this.flashColor = 0x1d4ed8;
      this.bubbleRate = 0.72;
      this.emitVfx('chemilum', 0x2563eb, 20);
      this.lastEquation = 'Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Electric Blue) + 5 H₂O';
      notify('🦋 CHROMIUM BUTTERFLY: Vivid Electric-Blue CrO₅ Peroxide!', 'rxn');
    });
    addCurriculum('sparkling_mg_acid', (this.solidGrams.MgRibbon || 0) > 0.1 && this.hasAny(['HCl', 'H2SO4'], 1.5), () => {
      this.temperature = Math.min(92, this.temperature + 28);
      this.bubbleRate = 1.0;
      this.emitVfx('gasEffervescence', 0xffffff, 26);
      this.emitVfx('sparkShower', 0xfef9c3, 10);
      this.lastEquation = 'Mg(s) + 2 H⁺ → Mg²⁺ + H₂(g)↑ + Heat (Fast!)';
      notify('⚡ MAGNESIUM TURBO-FIZZ: Roaring H₂ Gas Evolution!', 'rxn');
    });
    addCurriculum('brown_ring_nitrate_show', this.has('FeSO4', 1.5) && this.has('H2SO4', 1.5) && this.hasAny(['PbNO3', 'AgNO3', 'HNO3'], 1.0), () => {
      this.emitVfx('brownRing', 0x78350f, 18);
      this.lastEquation = '[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring Interface)';
      notify('💍 BROWN RING INTERFACE: Classic NO₃⁻ Junction Ring formed!', 'rxn', 'brown_ring');
    });

    // 27. Elephant Toothpaste: H2O2 + KI or MnO2
    if (this.has('H2O2', 4) && (this.has('KI', 1) || (this.solidGrams.MnO2 || 0) > 0.1)) {
      const amt = Math.min(this.components.H2O2, 28);
      this.consume('H2O2', amt * 0.78);
      this.components.H2O = (this.components.H2O || 0) + amt * 0.78;
      this.temperature = Math.min(98, this.temperature + 38);
      this.bubbleRate = 1.0; this.foamLevel = 1.0; this.steamRate = 0.95;
      this.fumeColor = 0xf8fafc; this.fumeRate = 0.75;
      this.emitVfx('foamColumn', 0xf8fafc, 1);
      notify('Catalytic Oxygen Eruption: 2 H₂O₂ → 2 H₂O + O₂↑ + Foam Column!', 'rxn', 'energetic_blast');
    }

    // Check Phenolphthalein endpoint achievement
    if (this.has('Phenolphthalein', 0.5) && this.pH >= 8.2 && this.has('NaCl', 2)) {
      notify('Titration Endpoint Reached (pH > 8.2 — Phenolphthalein Magenta)!', 'rxn', 'titration_pro');
    }
  }

  recomputeVisuals() {
    const total = this.totalVolumeMl;
    if (total <= 0.05) {
      this.pH = 7.0;
      this.color.setHex(0xcbe9f7);
      this.opacity = 0.22;
      return;
    }

    let hPlus = 0;
    let ohMinus = 0;
    for (const [id, vol] of Object.entries(this.components)) {
      const r = REAGENTS[id];
      if (!r) continue;
      const moles = (vol / 1000) * r.molarity;
      if (r.kind === 'acid') hPlus += moles * (r.strength || 1);
      if (r.kind === 'base') ohMinus += moles * (r.strength || 1);
    }

    const totalLiters = Math.max(0.001, total / 1000);
    const netH = (hPlus - ohMinus) / totalLiters;
    if (netH > 1e-6) this.pH = Math.max(0.1, Math.min(6.9, -Math.log10(netH)));
    else if (netH < -1e-6) this.pH = Math.min(13.9, Math.max(7.1, 14 + Math.log10(-netH)));
    else this.pH = 7.0;

    // Henderson-Hasselbalch Weak-Acid/Base Buffer plateau (CH3COOH/NaOH pKa=4.76, NH3/HCl pKb=4.75)
    if ((this.components.CH3COOH || 0) > 1 && (this.components.NaOH || 0) > 0.5 && (this.components.HCl || 0) < 0.2) {
      const ratio = Math.max(0.08, Math.min(12, this.components.NaOH / Math.max(0.5, this.components.CH3COOH)));
      this.pH = Math.max(3.6, Math.min(6.0, 4.76 + Math.log10(ratio)));
    } else if ((this.components.NH3 || 0) > 1 && (this.components.HCl || 0) > 0.5 && (this.components.NaOH || 0) < 0.2) {
      const ratio = Math.max(0.08, Math.min(12, this.components.NH3 / Math.max(0.5, this.components.HCl)));
      this.pH = Math.max(8.0, Math.min(10.5, 9.25 + Math.log10(ratio)));
    }

    const blended = new THREE.Color(0, 0, 0);
    let weightSum = 0;
    let opacityAccum = 0;

    const customColors = {
      CuNH3Complex: { color: 0x1d4ed8, opacity: 0.9 },
      CuNO3: { color: 0x059669, opacity: 0.8 },
      PrussianComplex: { color: 0x172554, opacity: 0.95 },
      FeSCNComplex: { color: 0x991b1b, opacity: 0.92 },
      PhenolFeViolet: { color: 0x6d28d9, opacity: 0.88 },
      CoCl4Complex: { color: 0x1e3a8a, opacity: 0.84 },
      NiNH3Complex: { color: 0x4338ca, opacity: 0.84 },
      Cr3Green: { color: 0x047857, opacity: 0.84 },
      CrO5Blue: { color: 0x1d4ed8, opacity: 0.92 },
      BrownRingComplex: { color: 0x451a03, opacity: 0.94 },
      LuminolGlow: { color: 0x38bdf8, opacity: 0.92 }
    };

    for (const [id, vol] of Object.entries(this.components)) {
      const r = REAGENTS[id];
      const spec = r || customColors[id];
      if (!spec) continue;
      if (r && r.state === 'solid') continue;
      const w = vol * (spec.opacity > 0.45 ? 4.0 : 1.0);
      const c = new THREE.Color(spec.color);
      blended.r += c.r * w;
      blended.g += c.g * w;
      blended.b += c.b * w;
      weightSum += w;
      opacityAccum += spec.opacity * vol;
    }

    if (weightSum > 0) {
      blended.multiplyScalar(1 / weightSum);
      this.color.copy(blended);
      this.opacity = Math.min(0.95, Math.max(0.22, opacityAccum / total));
    }

    // Chemical Chameleon dynamic color ramp (Purple -> Emerald Green -> Golden Amber)
    if (this.chameleonTimer > 0) {
      if (this.chameleonTimer > 5.0) this.color.setHex(0x7e22ce);
      else if (this.chameleonTimer > 2.5) this.color.setHex(0x059669);
      else this.color.setHex(0xb45309);
      this.opacity = 0.88;
    }

    // Oscillating Blue Bottle (Methylene Blue + Glucose + NaOH)
    if (this.has('MethyleneBlue', 0.4) && this.has('Glucose', 2) && this.hasAny(['NaOH', 'KOH'], 2)) {
      if (this.blueBottleTimer > 0.4) {
        this.color.lerp(new THREE.Color(0x1d4ed8), 0.9);
        this.opacity = 0.88;
      } else {
        this.color.lerp(new THREE.Color(0xeef6ff), 0.92);
        this.opacity = 0.24;
      }
    }

    if (this.has('Starch', 0.5) && this.has('Iodine', 0.5)) {
      this.color.lerp(new THREE.Color(0x111842), 0.92);
      this.opacity = 0.94;
    }
    if (this.has('Phenolphthalein', 0.5) && this.pH >= 8.2) {
      const intensity = Math.min(1, (this.pH - 8.0) / 2.2);
      this.color.lerp(new THREE.Color(0xe11d74), 0.78 * intensity + 0.16);
      this.opacity = Math.max(this.opacity, 0.74);
    }
    if (this.has('MethylOrange', 0.5)) {
      const moHex = this.pH < 3.2 ? 0xef4444 : this.pH < 4.5 ? 0xf97316 : 0xfacc15;
      this.color.lerp(new THREE.Color(moHex), 0.85);
      this.opacity = Math.max(this.opacity, 0.78);
    }
    if (this.has('UniversalInd', 0.5)) {
      let indHex = 0x10b981;
      if (this.pH < 3) indHex = 0xef4444;
      else if (this.pH < 5.5) indHex = 0xf97316;
      else if (this.pH < 6.5) indHex = 0xeab308;
      else if (this.pH < 7.8) indHex = 0x10b981;
      else if (this.pH < 9.5) indHex = 0x06b6d4;
      else if (this.pH < 11.5) indHex = 0x3b82f6;
      else indHex = 0x1d4ed8;
      this.color.lerp(new THREE.Color(indHex), 0.88);
      this.opacity = Math.max(this.opacity, 0.8);
    }

    if (this.precipitates.length > 0 && !this.centrifuged) {
      const p = this.precipitates[0];
      const suspension = Math.max(0, 1 - p.settledRatio);
      if (suspension > 0.1) {
        this.color.lerp(new THREE.Color(p.color), 0.48 * suspension);
        this.opacity = Math.min(0.96, this.opacity + 0.35 * suspension);
      }
    }
  }

  getFlameColorHex() {
    for (const id of Object.keys(this.components)) if (REAGENTS[id]?.flameColor) return REAGENTS[id].flameColor;
    for (const id of Object.keys(this.solidGrams)) if (REAGENTS[id]?.flameColor) return REAGENTS[id].flameColor;
    return null;
  }

  step(dt, heatPowerWatts = 0, stirRpm = 0, onReaction = null) {
    this.stirSpeed = stirRpm;
    if (this.flashTimer > 0) this.flashTimer = Math.max(0, this.flashTimer - dt);

    // Smooth organic chemical color diffusion bloom!
    this.displayColor.lerp(this.color, Math.min(1, dt * 2.1));

    if (this.chameleonTimer > 0) {
      this.chameleonTimer = Math.max(0, this.chameleonTimer - dt);
      this.recomputeVisuals();
    }
    if (this.iodineClockTimer > 0) {
      this.iodineClockTimer -= dt;
      if (this.iodineClockTimer <= 0) {
        this.iodineClockTimer = 0;
        if (this.has('KI', 1) && this.has('Starch', 0.3)) {
          delete this.components.Na2S2O3;
          this.components.Iodine = (this.components.Iodine || 0) + 12;
          this.emitVfx('plasma', 0x312e81, 20);
          this.lastEquation = 'H₂O₂ + 2 I⁻ + 2 H⁺ + Starch → I₃⁻–Starch (Instant Snap)';
          this.recomputeVisuals();
          if (onReaction) onReaction('IODINE CLOCK SNAP: Instant Blue-Black Starch Complex!', 'rxn', null, this.lastEquation);
        }
      }
    }
    if (this.blueBottleTimer > 0) {
      this.blueBottleTimer = Math.max(0, this.blueBottleTimer - dt);
      if (stirRpm > 80) this.blueBottleTimer = 6.0;
      this.recomputeVisuals();
    } else if (stirRpm > 80 && this.has('MethyleneBlue', 0.4) && this.has('Glucose', 2)) {
      this.blueBottleTimer = 6.0;
      this.recomputeVisuals();
    }

    if (this.totalVolumeMl > 0.1 || Object.keys(this.solidGrams).length > 0) {
      const heatMass = Math.max(15, this.totalVolumeMl);
      if (heatPowerWatts > 0) {
        const dT = (heatPowerWatts / (heatMass * 4.18)) * dt * 1.6;
        this.temperature = Math.min(102.0, this.temperature + dT);

        if (this.temperature > 42 && this.has('Tollens', 2) && this.has('Glucose', 2)) {
          this.evaluateReactions(onReaction); this.recomputeVisuals();
        }
        if (this.temperature > 45 && this.has('FehlingA', 2) && this.has('Glucose', 2)) {
          this.evaluateReactions(onReaction); this.recomputeVisuals();
        }
        if (this.temperature > 48 && this.has('KMnO4', 1) && this.has('H2C2O4', 2)) {
          this.evaluateReactions(onReaction); this.recomputeVisuals();
        }
        if (!this.completedReactions.has('fischer_ester') && this.temperature > 58 && this.has('Ethanol', 2) && this.has('CH3COOH', 2) && this.has('H2SO4', 1)) {
          this.completedReactions.add('fischer_ester');
          const amt = Math.min(this.components.Ethanol, this.components.CH3COOH) * 0.6;
          this.consume('Ethanol', amt); this.consume('CH3COOH', amt);
          this.components.H2O = (this.components.H2O || 0) + amt * 1.4;
          this.steamRate = Math.max(this.steamRate, 0.4);
          this.lastEquation = 'CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ (Sweet Fruity Ester) + H₂O';
          this.recomputeVisuals();
          if (onReaction) onReaction('Fischer Esterification: Sweet-smelling Ethyl Acetate synthesized!', 'rxn', null, this.lastEquation);
        }
        // Colored Alcohol Flame Beaker (Ethanol + Metal Ion > 62 C — latched once lit!)
        if (!this.completedReactions.has('alcohol_flame') && this.temperature > 62 && this.has('Ethanol', 4) && !this.has('CH3COOH', 1)) {
          this.completedReactions.add('alcohol_flame');
          const fCol = this.getFlameColorHex() || 0x38bdf8;
          this.consume('Ethanol', Math.min(this.components.Ethanol, 12));
          this.flashTimer = 5.4;
          this.flashColor = fCol;
          this.steamRate = 0.7;
          this.emitVfx('coloredFire', fCol, 1);
          const fName = fCol === 0x22ff99 || fCol === 0x2dd4bf ? 'EMERALD COPPER' : fCol === 0xef4444 || fCol === 0xf43f5e ? 'CRIMSON STRONTIUM' : 'COBALT ALCOHOL';
          this.lastEquation = `C₂H₅OH + O₂ —[${fName} ION]→ Colored Spectral Fire`;
          this.recomputeVisuals();
          if (onReaction) onReaction(`${fName} FIRE TORCH: Ethanol ignites with spectral emission!`, 'rxn', 'energetic_blast', this.lastEquation);
        }
        if (!this.completedReactions.has('cuoh2_dehyd') && this.temperature > 70 && this.precipitates.some((p) => p.formula === 'Cu(OH)₂')) {
          this.completedReactions.add('cuoh2_dehyd');
          const cuoh = this.precipitates.find((p) => p.formula === 'Cu(OH)₂');
          cuoh.name = 'Copper(II) Oxide'; cuoh.formula = 'CuO'; cuoh.color = 0x111827;
          if (onReaction) onReaction('Thermal Dehydration: Cu(OH)₂(Blue) —[Δ]→ CuO(Black) + H₂O', 'rxn', null);
        }

        // Realistic Arrhenius pre-ignition thermal kinetics ramp (incipient embers before full ignition!)
        if (this.temperature > 56 && this.temperature <= 80 && ((this.solidGrams.Fe2O3 && this.solidGrams.AlPowder) || this.solidGrams.NH4Cr2O7 || (this.solidGrams.KNO3Solid && this.solidGrams.Charcoal))) {
          this.steamRate = Math.max(this.steamRate, 0.32);
          if (Math.random() < dt * 3.5) this.emitVfx('sparks', 0xf97316, 2);
        }

        // Thermite: Fe2O3 + AlPowder (+ optional MgRibbon) > 80 C
        if (this.temperature > 80 && (this.solidGrams.Fe2O3 || 0) > 0.2 && (this.solidGrams.AlPowder || 0) > 0.2) {
          delete this.solidGrams.Fe2O3; delete this.components.Fe2O3;
          delete this.solidGrams.AlPowder; delete this.components.AlPowder;
          delete this.solidGrams.MgRibbon; delete this.components.MgRibbon;
          this.flashTimer = 5.4; this.flashColor = 0xffffff;
          this.steamRate = 1.0; this.fumeRate = 1.0; this.fumeColor = 0xfef3c7;
          this.emitVfx('thermite', 0xfef08a, 1);
          this.addPrecipitate('Molten Iron Slag', 'Fe(l)', 0xf97316, 2.8);
          this.lastEquation = 'Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower';
          this.recomputeVisuals();
          if (onReaction) onReaction('THERMITE IGNITION: Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower!', 'warn', 'thermite_forge', this.lastEquation);
        }

        // Black Powder Deflagration: KNO3Solid + Charcoal (+ optional Sulfur) > 72 C
        if (this.temperature > 72 && (this.solidGrams.KNO3Solid || 0) > 0.2 && (this.solidGrams.Charcoal || 0) > 0.2) {
          delete this.solidGrams.KNO3Solid; delete this.components.KNO3Solid;
          delete this.solidGrams.Charcoal; delete this.components.Charcoal;
          delete this.solidGrams.Sulfur; delete this.components.Sulfur;
          this.flashTimer = 4.6; this.flashColor = 0xfbbf24;
          this.steamRate = 1.0; this.fumeRate = 1.0; this.fumeColor = 0xe4e4e7;
          this.emitVfx('explosion', 0xf97316, 1);
          this.emitVfx('vaporPlume', 0xd4d4d8, 1);
          this.addPrecipitate('Potassium Sulfide Ash', 'K₂S/K₂CO₃', 0x27272a, 1.9);
          this.lastEquation = '2 KNO₃ + S + 3 C → K₂S + N₂↑ + 3 CO₂↑';
          this.queueDetonation('Black Powder rapid gas overpressure!', 0.85);
          this.recomputeVisuals();
          if (onReaction) onReaction('BLACK POWDER DEFLAGRATION: 2 KNO₃ + S + 3 C → Flash, Sparks & Smoke!', 'warn', 'energetic_blast', this.lastEquation);
        }

        // Saltpeter Sugar Smoke Bomb: KNO3Solid + Sucrose > 74 C
        if (this.temperature > 74 && (this.solidGrams.KNO3Solid || 0) > 0.2 && (this.solidGrams.Sucrose || 0) > 0.2) {
          delete this.solidGrams.KNO3Solid; delete this.components.KNO3Solid;
          delete this.solidGrams.Sucrose; delete this.components.Sucrose;
          this.flashTimer = 4.0; this.flashColor = 0xf97316;
          this.steamRate = 1.0; this.fumeRate = 1.0; this.fumeColor = 0xf8fafc;
          this.emitVfx('vaporPlume', 0xf8fafc, 1);
          this.emitVfx('explosion', 0xfbbf24, 1);
          this.addPrecipitate('Potassium Carbonate Ash', 'K₂CO₃', 0x334155, 1.8);
          this.lastEquation = 'KNO₃ + Sucrose → N₂ + CO₂ + H₂O Dense Plume';
          this.recomputeVisuals();
          if (onReaction) onReaction('SMOKE PLUME: KNO₃ + Sucrose → Dense White N₂/CO₂/Steam Cloud!', 'warn', 'energetic_blast', this.lastEquation);
        }

        if (this.temperature > 68 && (this.solidGrams.KClO3 || 0) > 0.2 && (this.solidGrams.Sucrose || 0) > 0.2) {
          delete this.solidGrams.KClO3; delete this.components.KClO3;
          delete this.solidGrams.Sucrose; delete this.components.Sucrose;
          this.flashTimer = 4.4; this.flashColor = 0xe879f9;
          this.steamRate = 1.0; this.fumeRate = 1.0; this.fumeColor = 0xf8fafc;
          this.emitVfx('explosion', 0xe879f9, 1);
          this.emitVfx('vaporPlume', 0xf3e8ff, 1);
          this.addPrecipitate('Carbon Char', 'C(s)', 0x1e293b, 2.0);
          this.lastEquation = '8 KClO₃ + C₁₂H₂₂O₁₁ → 8 KCl + 12 CO₂↑ + Lilac Fire';
          this.recomputeVisuals();
          if (onReaction) onReaction('SCREAMING OXIDATION: 8 KClO₃ + Sucrose → Lilac Fire Plume!', 'warn', 'energetic_blast', this.lastEquation);
        }
        if (this.temperature > 82 && (this.solidGrams.NH4Cr2O7 || 0) > 0.2) {
          delete this.solidGrams.NH4Cr2O7; delete this.components.NH4Cr2O7;
          this.flashTimer = 5.6; this.flashColor = 0xff6b00;
          this.steamRate = 1.0; this.fumeRate = 0.95; this.fumeColor = 0xa7f3d0;
          this.emitVfx('volcano', 0xf97316, 1);
          this.addPrecipitate('Chromium(III) Oxide', 'Cr₂O₃', 0x15803d, 2.4);
          this.lastEquation = '(NH₄)₂Cr₂O₇ → Cr₂O₃(s) + N₂↑ + 4 H₂O↑';
          this.recomputeVisuals();
          if (onReaction) onReaction('CHEMICAL VOLCANO: (NH₄)₂Cr₂O₇ → Cr₂O₃ (Green Ash) + Sparks!', 'warn', 'energetic_blast', this.lastEquation);
        }

        // Zinc + Sulfur Rocket Flash: ZnGranules + Sulfur > 68 C -> Green-Blue ZnS flare & plume
        if (this.temperature > 68 && (this.solidGrams.ZnGranules || 0) > 0.2 && (this.solidGrams.Sulfur || 0) > 0.2) {
          delete this.solidGrams.ZnGranules; delete this.components.ZnGranules;
          delete this.solidGrams.Sulfur; delete this.components.Sulfur;
          this.flashTimer = 4.8; this.flashColor = 0x34d399;
          this.steamRate = 1.0; this.fumeRate = 1.0; this.fumeColor = 0xe2e8f0;
          this.emitVfx('coloredFire', 0x34d399, 1);
          this.emitVfx('vaporPlume', 0xe2e8f0, 1);
          this.addPrecipitate('Zinc Sulfide', 'ZnS', 0xf1f5f9, 2.2);
          this.lastEquation = 'Zn(s) + S(s) —[Δ]→ ZnS(s) + Green-Blue Rocket Flash';
          this.recomputeVisuals();
          if (onReaction) onReaction('ROCKET PROPELLANT FLASH: Zn + S → ZnS + Emerald-Blue Flare!', 'warn', 'energetic_blast', this.lastEquation);
        }

        // Magnesium + Boiling Steam UV Ignition: MgRibbon + H2O > 88 C -> Blinding white flash + MgO
        if (this.temperature > 88 && (this.solidGrams.MgRibbon || 0) > 0.2 && this.has('H2O', 5)) {
          delete this.solidGrams.MgRibbon; delete this.components.MgRibbon;
          this.consume('H2O', Math.min(this.components.H2O, 8));
          this.flashTimer = 4.2; this.flashColor = 0xffffff;
          this.steamRate = 1.0; this.bubbleRate = 1.0;
          this.emitVfx('explosion', 0xffffff, 1);
          this.addPrecipitate('Magnesium Oxide', 'MgO', 0xf8fafc, 1.5);
          this.lastEquation = 'Mg(s) + H₂O(g) —[Δ]→ MgO(s) + H₂↑ + Brilliant White UV Flash';
          this.recomputeVisuals();
          if (onReaction) onReaction('STEAM IGNITION: Mg + H₂O(g) → MgO + H₂↑ + White Flare!', 'warn', 'energetic_blast', this.lastEquation);
        }
      } else if (heatPowerWatts < 0) {
        const dT = (heatPowerWatts / (heatMass * 4.18)) * dt * 1.8;
        this.temperature = Math.max(-2.0, this.temperature + dT);
        const coldPbi2 = this.precipitates.find((p) => p.formula === 'PbI₂');
        if (coldPbi2 && this.temperature < 35 && Math.random() < dt * 2.5) {
          this.emitVfx('crystals', 0xfacc15, 8);
        }
      } else {
        // Volume-aware Newton's Law of Cooling (large flasks retain heat longer than small tubes!)
        const coolK = 0.085 * Math.min(2.2, Math.max(0.42, 75 / Math.max(18, heatMass)));
        this.temperature += (this.ambientTemp - this.temperature) * coolK * dt;
      }

      if (this.totalVolumeMl > 1 && this.temperature >= 96.0) {
        const boil = Math.min(1, (this.temperature - 95.0) / 5.0);
        this.bubbleRate = Math.max(this.bubbleRate, boil);
        this.steamRate = Math.max(this.steamRate, boil * 0.92);
      } else if (this.totalVolumeMl > 1 && this.temperature > 65) {
        this.steamRate = Math.max(this.steamRate * 0.98, ((this.temperature - 65) / 35) * 0.35);
      } else {
        this.steamRate = Math.max(0, this.steamRate - dt * 0.25);
      }

      const pbi2 = this.precipitates.find((p) => p.formula === 'PbI₂');
      if (pbi2 && this.temperature > 72) pbi2.settledRatio = Math.min(1, pbi2.settledRatio + dt * 0.16);
    } else {
      this.temperature += (this.ambientTemp - this.temperature) * 0.2 * dt;
      this.bubbleRate = 0;
      this.steamRate = 0;
    }

    this.bubbleRate = Math.max(0, this.bubbleRate - dt * 0.036);
    this.fumeRate = Math.max(0, this.fumeRate - dt * 0.028);
    this.foamLevel = Math.max(0, this.foamLevel - dt * 0.024);

    for (const p of this.precipitates) {
      if (stirRpm > 40) {
        p.settledRatio = Math.max(0.05, p.settledRatio - dt * 0.45);
        this.centrifuged = false;
      } else if (p.settledRatio < 1.0) {
        p.settledRatio = Math.min(1.0, p.settledRatio + dt * 0.035);
      }
    }
  }

  getConductivityMs() {
    const vol = Math.max(1, this.totalVolumeMl);
    let ionicSum = 0.05; // pure DI water ~0.05 mS/cm baseline
    for (const [id, v] of Object.entries(this.components)) {
      const r = REAGENTS[id];
      if (!r || id === 'H2O' || r.state === 'solid') continue;
      const conc = (r.molarity || 0) * (v / vol);
      const factor = r.kind === 'acid' ? 350 : r.kind === 'base' ? 210 : r.kind === 'salt' ? 125 : 8;
      ionicSum += conc * factor;
    }
    return Math.min(999, ionicSum);
  }

  getSummaryLines() {
    const vol = this.totalVolumeMl;
    const hasSolids = Object.values(this.solidGrams).some((g) => g > 0.05);
    if (this.mysteryTag && vol > 1) {
      return [
        `UNKNOWN SAMPLE [?] • ${vol.toFixed(1)} mL • ${this.temperature.toFixed(1)} °C`,
        `Test with reagents, pH meter & Flame Loop to identify!`
      ];
    }
    if (vol <= 0.1 && !hasSolids && this.precipitates.length === 0) {
      return [
        `Empty • Capacity ${this.capacityMl} mL`,
        `Tare: ${this.tareMass.toFixed(2)} g • Temp: ${this.temperature.toFixed(1)} °C`
      ];
    }
    const parts = [];
    for (const [id, v] of Object.entries(this.components)) {
      if (v > 0.4 && REAGENTS[id]?.state !== 'solid') parts.push(`${REAGENTS[id]?.formula || id}(${v.toFixed(0)}mL)`);
    }
    for (const [id, g] of Object.entries(this.solidGrams)) {
      if (g > 0.05) parts.push(`${REAGENTS[id]?.formula || id}(${g.toFixed(1)}g)`);
    }
    for (const p of this.precipitates) parts.push(`${p.formula}↓(${p.grams.toFixed(1)}g)`);

    const lines = [
      `${vol.toFixed(1)}/${this.capacityMl} mL • pH ${this.pH.toFixed(2)} • ${this.temperature.toFixed(1)} °C`,
      `Mass: ${this.totalMassGrams.toFixed(2)} g • σ ${this.getConductivityMs().toFixed(1)} mS/cm`
    ];
    if (parts.length > 0) lines.push(parts.slice(0, 4).join(' + '));
    return lines;
  }

  predictMix(reagentId) {
    if (!reagentId) return null;
    const has = (id) => this.has(id, 0.5);
    const acids = ['HCl', 'H2SO4', 'HNO3', 'CH3COOH', 'H2C2O4'];
    const bases = ['NaOH', 'KOH', 'NH3', 'CaOH2'];
    const sulfates = ['CuSO4', 'FeSO4', 'NiSO4', 'MnSO4', 'ZnSO4', 'H2SO4'];
    const chlorides = ['HCl', 'NaCl', 'BaCl2', 'CaCl2', 'SrCl2', 'LiCl', 'FeCl3', 'CoCl2', 'CuCl2', 'AlCl3'];

    if ((reagentId === 'KSCN' && has('FeCl3')) || (reagentId === 'FeCl3' && has('KSCN')))
      return 'Blood-Red [Fe(SCN)]²⁺ complex (Fe³⁺ confirmed)';
    if ((reagentId === 'Phenol' && has('FeCl3')) || (reagentId === 'FeCl3' && has('Phenol')))
      return 'Deep Violet Phenol–Fe(III) complex';
    if ((reagentId === 'BromineWater' && has('Phenol')) || (reagentId === 'Phenol' && has('BromineWater')))
      return 'White 2,4,6-Tribromophenol↓ + Br₂ decolorizes';
    if ((reagentId === 'KI' && has('PbNO3')) || (reagentId === 'PbNO3' && has('KI')))
      return 'Golden Rain PbI₂↓ shimmering yellow crystals';
    if ((reagentId === 'K2CrO4' && has('PbNO3')) || (reagentId === 'PbNO3' && has('K2CrO4')))
      return 'Chrome-Yellow PbCrO₄↓ precipitate';
    if ((reagentId === 'K4FeCN6' && has('FeCl3')) || (reagentId === 'FeCl3' && has('K4FeCN6')))
      return 'Royal Prussian Blue Fe₄[Fe(CN)₆]₃↓ pigment';
    if ((reagentId === 'BaCl2' && sulfates.some(has)) || (sulfates.includes(reagentId) && has('BaCl2')))
      return 'Dense white BaSO₄↓ precipitate (SO₄²⁻ test)';
    if ((reagentId === 'AgNO3' && chlorides.some(has)) || (chlorides.includes(reagentId) && has('AgNO3')))
      return 'Curdy white AgCl↓ precipitate (Cl⁻ test)';
    if ((reagentId === 'NH3' && (has('CuSO4') || has('CuCl2'))) || ((reagentId === 'CuSO4' || reagentId === 'CuCl2') && has('NH3')))
      return 'Deep sapphire [Cu(NH₃)₄]²⁺ complex';
    if ((reagentId === 'HCl' && has('CoCl2')) || (reagentId === 'CoCl2' && has('HCl')))
      return 'Pink → Blue [CoCl₄]²⁻ equilibrium shift';
    if (reagentId === 'H2O2' && has('K2Cr2O7') && has('H2SO4'))
      return 'Deep Blue Chromium Pentoxide (CrO₅) Butterfly!';
    if ((reagentId === 'KMetal' && this.totalVolumeMl > 5) || (reagentId === 'H2O' && has('KMetal')))
      return 'CAUTION: Explosive Lilac K + H₂O Fireball!';
    if ((reagentId === 'NaMetal' && this.totalVolumeMl > 5) || (reagentId === 'H2O' && has('NaMetal')))
      return 'CAUTION: Vigorous Na + H₂O golden spark burst!';
    if ((reagentId === 'Glycerin' && has('KMnO4Solid')) || (reagentId === 'KMnO4Solid' && has('Glycerin')))
      return 'CAUTION: Spontaneous KMnO₄ + Glycerol ignition!';
    if ((reagentId === 'HNO3' && has('CuTurnings')) || (reagentId === 'CuTurnings' && has('HNO3')))
      return 'CAUTION: Toxic brown NO₂↑ gas evolution (Use Hood)';
    if ((reagentId === 'H2O2' && (has('KI') || has('MnO2'))) || ((reagentId === 'KI' || reagentId === 'MnO2') && has('H2O2')))
      return 'Rapid catalytic O₂↑ Elephant Toothpaste foam!';
    if ((reagentId === 'Tollens' && has('Glucose')) || (reagentId === 'Glucose' && has('Tollens')))
      return 'Heat >42 °C for Reflective Silver Mirror Ag↓';
    if ((reagentId === 'FehlingA' && has('Glucose')) || (reagentId === 'Glucose' && has('FehlingA')))
      return 'Heat >45 °C for Brick-Red Cu₂O↓';
    if ((reagentId === 'Na2CO3' && acids.some(has)) || (acids.includes(reagentId) && has('Na2CO3')))
      return 'Brisk CO₂↑ gas effervescence';
    if ((acids.includes(reagentId) && bases.some(has)) || (bases.includes(reagentId) && acids.some(has)))
      return 'Exothermic Acid–Base Neutralization';
    return null;
  }
}
