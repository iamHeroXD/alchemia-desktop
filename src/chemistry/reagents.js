export const REAGENTS = {
  // --- SOLVENTS & OXIDIZERS ---
  H2O: { id: 'H2O', name: 'Deionized Water', formula: 'H₂O', molarity: 55.5, density: 1.0, color: 0xcbe9f7, opacity: 0.2, state: 'liquid', pH: 7.0, kind: 'solvent', bottleType: 'clear', hazard: '0-0-0', shelf: 'island' },
  H2O2: { id: 'H2O2', name: 'Hydrogen Peroxide (30%)', formula: 'H₂O₂', molarity: 9.8, density: 1.11, color: 0xdff5ff, opacity: 0.26, state: 'liquid', pH: 5.0, kind: 'oxidizer', bottleType: 'amber', hazard: '3-0-2', shelf: 'hood' },
  Ethanol: { id: 'Ethanol', name: 'Absolute Ethanol', formula: 'C₂H₅OH', molarity: 17.1, density: 0.79, color: 0xeef8ff, opacity: 0.2, state: 'liquid', pH: 7.0, kind: 'organic', bottleType: 'clear', hazard: '1-3-0', shelf: 'organic' },
  Acetone: { id: 'Acetone', name: 'Propanone (Acetone)', formula: 'CH₃COCH₃', molarity: 13.6, density: 0.79, color: 0xf1f9ff, opacity: 0.2, state: 'liquid', pH: 7.0, kind: 'organic', bottleType: 'clear', hazard: '1-3-0', shelf: 'organic' },
  Glycerin: { id: 'Glycerin', name: 'Glycerol (Anhydrous)', formula: 'C₃H₈O₃', molarity: 13.7, density: 1.26, color: 0xf4f8fc, opacity: 0.32, state: 'liquid', pH: 7.0, kind: 'organic', bottleType: 'clear', hazard: '1-1-0', shelf: 'hood' },

  // --- ACIDS ---
  HCl: { id: 'HCl', name: 'Hydrochloric Acid (3M)', formula: 'HCl', molarity: 3.0, density: 1.05, color: 0xeaf6ff, opacity: 0.24, state: 'liquid', pH: 0.5, kind: 'acid', strength: 1.0, bottleType: 'clear', hazard: '3-0-1', shelf: 'island' },
  H2SO4: { id: 'H2SO4', name: 'Sulfuric Acid (2M)', formula: 'H₂SO₄', molarity: 2.0, density: 1.12, color: 0xf0f7ff, opacity: 0.28, state: 'liquid', pH: 0.3, kind: 'acid', strength: 1.5, bottleType: 'clear', hazard: '3-0-2', shelf: 'island' },
  HNO3: { id: 'HNO3', name: 'Nitric Acid (6M)', formula: 'HNO₃', molarity: 6.0, density: 1.19, color: 0xfff6d6, opacity: 0.3, state: 'liquid', pH: 0.2, kind: 'acid', strength: 1.0, bottleType: 'amber', hazard: '3-0-2', shelf: 'hood' },
  CH3COOH: { id: 'CH3COOH', name: 'Acetic Acid (2M)', formula: 'CH₃COOH', molarity: 2.0, density: 1.02, color: 0xecf7ff, opacity: 0.24, state: 'liquid', pH: 2.4, kind: 'acid', strength: 0.15, bottleType: 'clear', hazard: '2-2-0', shelf: 'organic' },
  H2C2O4: { id: 'H2C2O4', name: 'Oxalic Acid (0.5M)', formula: 'H₂C₂O₄', molarity: 0.5, density: 1.03, color: 0xf0f9ff, opacity: 0.25, state: 'liquid', pH: 1.6, kind: 'acid', strength: 0.4, bottleType: 'clear', hazard: '2-0-0', shelf: 'island' },

  // --- BASES ---
  NaOH: { id: 'NaOH', name: 'Sodium Hydroxide (2M)', formula: 'NaOH', molarity: 2.0, density: 1.08, color: 0xeaf5ff, opacity: 0.24, state: 'liquid', pH: 13.8, kind: 'base', strength: 1.0, bottleType: 'clear', hazard: '3-0-1', shelf: 'island' },
  KOH: { id: 'KOH', name: 'Potassium Hydroxide (2M)', formula: 'KOH', molarity: 2.0, density: 1.09, color: 0xedf6ff, opacity: 0.24, state: 'liquid', pH: 13.9, kind: 'base', strength: 1.0, bottleType: 'clear', hazard: '3-0-1', shelf: 'island' },
  NH3: { id: 'NH3', name: 'Aqueous Ammonia (4M)', formula: 'NH₄OH', molarity: 4.0, density: 0.96, color: 0xedf8ff, opacity: 0.24, state: 'liquid', pH: 11.8, kind: 'base', strength: 0.45, bottleType: 'clear', hazard: '2-1-0', shelf: 'island' },
  CaOH2: { id: 'CaOH2', name: 'Limewater (Sat.)', formula: 'Ca(OH)₂', molarity: 0.02, density: 1.01, color: 0xf2faff, opacity: 0.24, state: 'liquid', pH: 12.2, kind: 'base', strength: 0.2, bottleType: 'clear', hazard: '2-0-0', shelf: 'salt' },

  // --- INDICATORS ---
  Phenolphthalein: { id: 'Phenolphthalein', name: 'Phenolphthalein', formula: 'C₂₀H₁₄O₄', molarity: 0.03, density: 0.85, color: 0xf5f9ff, opacity: 0.25, state: 'liquid', pH: 7.0, kind: 'indicator', bottleType: 'dropper', hazard: '1-2-0', shelf: 'island' },
  MethylOrange: { id: 'MethylOrange', name: 'Methyl Orange', formula: 'C₁₄H₁₄N₃NaO₃S', molarity: 0.02, density: 0.98, color: 0xf97316, opacity: 0.84, state: 'liquid', pH: 7.0, kind: 'indicator', bottleType: 'dropper', hazard: '2-0-0', shelf: 'island' },
  UniversalInd: { id: 'UniversalInd', name: 'Universal pH Indicator', formula: 'pH Mix', molarity: 0.05, density: 0.9, color: 0x10b981, opacity: 0.78, state: 'liquid', pH: 7.0, kind: 'indicator', bottleType: 'dropper', hazard: '1-2-0', shelf: 'island' },
  MethyleneBlue: { id: 'MethyleneBlue', name: 'Methylene Blue Indicator', formula: 'C₁₆H₁₈ClN₃S', molarity: 0.01, density: 1.0, color: 0x1d4ed8, opacity: 0.88, state: 'liquid', pH: 7.0, kind: 'indicator', bottleType: 'dropper', hazard: '1-0-0', shelf: 'organic' },
  Starch: { id: 'Starch', name: 'Starch Indicator (1%)', formula: '(C₆H₁₀O₅)ₙ', molarity: 0.05, density: 1.0, color: 0xf1f5f9, opacity: 0.42, state: 'liquid', pH: 7.0, kind: 'indicator', bottleType: 'dropper', hazard: '0-0-0', shelf: 'organic' },

  // --- ORGANIC & TITRATION SOLUTIONS ---
  KMnO4: { id: 'KMnO4', name: 'Potassium Permanganate', formula: 'KMnO₄', molarity: 0.1, density: 1.02, color: 0x9d174d, opacity: 0.92, state: 'liquid', pH: 7.0, kind: 'oxidizer', bottleType: 'amber', hazard: '2-0-2', shelf: 'island' },
  K2Cr2O7: { id: 'K2Cr2O7', name: 'Potassium Dichromate', formula: 'K₂Cr₂O₇', molarity: 0.2, density: 1.04, color: 0xea580c, opacity: 0.88, state: 'liquid', pH: 4.5, kind: 'oxidizer', bottleType: 'amber', hazard: '3-0-1', shelf: 'organic' },
  K2CrO4: { id: 'K2CrO4', name: 'Potassium Chromate', formula: 'K₂CrO₄', molarity: 0.2, density: 1.03, color: 0xfacc15, opacity: 0.82, state: 'liquid', pH: 8.6, kind: 'salt', bottleType: 'clear', hazard: '3-0-1', shelf: 'salt' },
  Iodine: { id: 'Iodine', name: 'Lugol Iodine Solution', formula: 'I₂ / KI', molarity: 0.1, density: 1.02, color: 0x78350f, opacity: 0.88, state: 'liquid', pH: 6.5, kind: 'oxidizer', bottleType: 'amber', hazard: '2-0-0', shelf: 'organic' },
  BromineWater: { id: 'BromineWater', name: 'Bromine Water (Sat.)', formula: 'Br₂ (aq)', molarity: 0.2, density: 1.03, color: 0xc2410c, opacity: 0.82, state: 'liquid', pH: 5.5, kind: 'oxidizer', bottleType: 'amber', hazard: '3-0-1', shelf: 'organic' },
  Na2S2O3: { id: 'Na2S2O3', name: 'Sodium Thiosulfate', formula: 'Na₂S₂O₃', molarity: 0.5, density: 1.06, color: 0xf1f7ff, opacity: 0.26, state: 'liquid', pH: 7.2, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', shelf: 'organic' },
  Tollens: { id: 'Tollens', name: 'Tollens Reagent', formula: '[Ag(NH₃)₂]⁺', molarity: 0.15, density: 1.02, color: 0xf3f7fb, opacity: 0.26, state: 'liquid', pH: 11.2, kind: 'organic', bottleType: 'amber', hazard: '2-0-1', shelf: 'organic' },
  FehlingA: { id: 'FehlingA', name: 'Fehling Solution A+B', formula: 'Cu²⁺ Tartrate', molarity: 0.3, density: 1.05, color: 0x0284c7, opacity: 0.78, state: 'liquid', pH: 12.0, kind: 'organic', bottleType: 'clear', hazard: '2-0-0', shelf: 'organic' },
  Glucose: { id: 'Glucose', name: 'D-Glucose Solution', formula: 'C₆H₁₂O₆', molarity: 0.5, density: 1.03, color: 0xf4f9ff, opacity: 0.28, state: 'liquid', pH: 7.0, kind: 'organic', bottleType: 'clear', hazard: '0-0-0', shelf: 'organic' },
  Phenol: { id: 'Phenol', name: 'Phenol Solution (5%)', formula: 'C₆H₅OH', molarity: 0.5, density: 1.02, color: 0xfdf2f8, opacity: 0.3, state: 'liquid', pH: 5.8, kind: 'organic', bottleType: 'amber', hazard: '3-2-0', shelf: 'organic' },
  Luminol: { id: 'Luminol', name: 'Luminol Reagent (Alkaline)', formula: 'C₈H₇N₃O₂', molarity: 0.05, density: 1.02, color: 0xe0f2fe, opacity: 0.32, state: 'liquid', pH: 11.0, kind: 'organic', bottleType: 'amber', hazard: '1-0-0', shelf: 'organic' },

  // --- JEE INORGANIC SALTS (CATIONS & ANIONS) ---
  CuSO4: { id: 'CuSO4', name: 'Copper(II) Sulfate', formula: 'CuSO₄', molarity: 0.5, density: 1.08, color: 0x0ea5e9, opacity: 0.68, state: 'liquid', pH: 4.8, kind: 'salt', bottleType: 'clear', hazard: '2-0-0', flameColor: 0x22ff99, shelf: 'island' },
  CuCl2: { id: 'CuCl2', name: 'Copper(II) Chloride', formula: 'CuCl₂', molarity: 0.5, density: 1.07, color: 0x0d9488, opacity: 0.72, state: 'liquid', pH: 4.4, kind: 'salt', bottleType: 'clear', hazard: '2-0-0', flameColor: 0x2dd4bf, shelf: 'salt' },
  FeCl3: { id: 'FeCl3', name: 'Iron(III) Chloride', formula: 'FeCl₃', molarity: 0.5, density: 1.07, color: 0xd97706, opacity: 0.74, state: 'liquid', pH: 2.2, kind: 'salt', bottleType: 'amber', hazard: '2-0-0', shelf: 'island' },
  FeSO4: { id: 'FeSO4', name: 'Iron(II) Sulfate', formula: 'FeSO₄', molarity: 0.5, density: 1.06, color: 0x86efac, opacity: 0.52, state: 'liquid', pH: 4.0, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', shelf: 'salt' },
  K4FeCN6: { id: 'K4FeCN6', name: 'Pot. Ferrocyanide', formula: 'K₄[Fe(CN)₆]', molarity: 0.3, density: 1.04, color: 0xfde68a, opacity: 0.52, state: 'liquid', pH: 7.2, kind: 'salt', bottleType: 'amber', hazard: '1-0-0', shelf: 'island' },
  KSCN: { id: 'KSCN', name: 'Pot. Thiocyanate', formula: 'KSCN', molarity: 0.5, density: 1.03, color: 0xf1f7ff, opacity: 0.25, state: 'liquid', pH: 7.0, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', shelf: 'salt' },
  PbNO3: { id: 'PbNO3', name: 'Lead(II) Nitrate', formula: 'Pb(NO₃)₂', molarity: 0.3, density: 1.09, color: 0xf1f7ff, opacity: 0.28, state: 'liquid', pH: 4.5, kind: 'salt', bottleType: 'clear', hazard: '3-0-1', shelf: 'island' },
  KI: { id: 'KI', name: 'Potassium Iodide', formula: 'KI', molarity: 0.6, density: 1.07, color: 0xf4f9ff, opacity: 0.26, state: 'liquid', pH: 7.0, kind: 'salt', bottleType: 'amber', hazard: '1-0-0', flameColor: 0xc084fc, shelf: 'island' },
  KBr: { id: 'KBr', name: 'Potassium Bromide', formula: 'KBr', molarity: 0.6, density: 1.06, color: 0xf4f9ff, opacity: 0.25, state: 'liquid', pH: 7.0, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', flameColor: 0xc084fc, shelf: 'salt' },
  AgNO3: { id: 'AgNO3', name: 'Silver Nitrate', formula: 'AgNO₃', molarity: 0.2, density: 1.03, color: 0xf4f9ff, opacity: 0.26, state: 'liquid', pH: 5.5, kind: 'salt', bottleType: 'amber', hazard: '3-0-1', shelf: 'salt' },
  BaCl2: { id: 'BaCl2', name: 'Barium Chloride', formula: 'BaCl₂', molarity: 0.4, density: 1.06, color: 0xf1f7ff, opacity: 0.26, state: 'liquid', pH: 6.8, kind: 'salt', bottleType: 'clear', hazard: '3-0-0', flameColor: 0x84cc16, shelf: 'salt' },
  CaCl2: { id: 'CaCl2', name: 'Calcium Chloride', formula: 'CaCl₂', molarity: 0.5, density: 1.06, color: 0xf2f8ff, opacity: 0.25, state: 'liquid', pH: 6.9, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', flameColor: 0xf97316, shelf: 'salt' },
  Na2CO3: { id: 'Na2CO3', name: 'Sodium Carbonate', formula: 'Na₂CO₃', molarity: 1.0, density: 1.09, color: 0xf1f7ff, opacity: 0.26, state: 'liquid', pH: 11.4, kind: 'base', strength: 0.4, bottleType: 'clear', hazard: '2-0-0', flameColor: 0xfbbf24, shelf: 'salt' },
  NaHCO3: { id: 'NaHCO3', name: 'Sodium Bicarbonate', formula: 'NaHCO₃', molarity: 0.8, density: 1.05, color: 0xf4f9ff, opacity: 0.24, state: 'liquid', pH: 8.4, kind: 'base', strength: 0.15, bottleType: 'clear', hazard: '0-0-0', flameColor: 0xfbbf24, shelf: 'salt' },
  Na2S: { id: 'Na2S', name: 'Sodium Sulfide (S²⁻)', formula: 'Na₂S', molarity: 0.4, density: 1.05, color: 0xfef9c3, opacity: 0.34, state: 'liquid', pH: 12.1, kind: 'salt', bottleType: 'amber', hazard: '3-1-1', shelf: 'salt' },
  Na2SO3: { id: 'Na2SO3', name: 'Sodium Sulfite (SO₃²⁻)', formula: 'Na₂SO₃', molarity: 0.5, density: 1.06, color: 0xf1f7ff, opacity: 0.26, state: 'liquid', pH: 9.2, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', shelf: 'salt' },
  NaNO2: { id: 'NaNO2', name: 'Sodium Nitrite (NO₂⁻)', formula: 'NaNO₂', molarity: 0.5, density: 1.05, color: 0xfcfbe3, opacity: 0.28, state: 'liquid', pH: 7.8, kind: 'salt', bottleType: 'amber', hazard: '2-0-2', shelf: 'salt' },
  NaCl: { id: 'NaCl', name: 'Sodium Chloride', formula: 'NaCl', molarity: 1.0, density: 1.04, color: 0xecf7ff, opacity: 0.24, state: 'liquid', pH: 7.0, kind: 'salt', bottleType: 'clear', hazard: '0-0-0', flameColor: 0xffb703, shelf: 'salt' },
  SrCl2: { id: 'SrCl2', name: 'Strontium Chloride', formula: 'SrCl₂', molarity: 0.5, density: 1.06, color: 0xf1f8ff, opacity: 0.26, state: 'liquid', pH: 6.9, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', flameColor: 0xef4444, shelf: 'salt' },
  LiCl: { id: 'LiCl', name: 'Lithium Chloride', formula: 'LiCl', molarity: 0.5, density: 1.04, color: 0xf1f8ff, opacity: 0.26, state: 'liquid', pH: 7.0, kind: 'salt', bottleType: 'clear', hazard: '1-0-0', flameColor: 0xf43f5e, shelf: 'salt' },
  CoCl2: { id: 'CoCl2', name: 'Cobalt(II) Chloride', formula: 'CoCl₂', molarity: 0.4, density: 1.05, color: 0xf43f5e, opacity: 0.64, state: 'liquid', pH: 5.5, kind: 'salt', bottleType: 'clear', hazard: '2-0-0', shelf: 'salt' },
  NiSO4: { id: 'NiSO4', name: 'Nickel(II) Sulfate', formula: 'NiSO₄', molarity: 0.4, density: 1.06, color: 0x10b981, opacity: 0.64, state: 'liquid', pH: 5.4, kind: 'salt', bottleType: 'clear', hazard: '2-0-0', shelf: 'salt' },
  MnSO4: { id: 'MnSO4', name: 'Manganese(II) Sulfate', formula: 'MnSO₄', molarity: 0.4, density: 1.06, color: 0xfce7f3, opacity: 0.36, state: 'liquid', pH: 5.6, kind: 'salt', bottleType: 'clear', hazard: '2-0-0', shelf: 'salt' },
  ZnSO4: { id: 'ZnSO4', name: 'Zinc Sulfate (Zn²⁺)', formula: 'ZnSO₄', molarity: 0.5, density: 1.07, color: 0xf1f7ff, opacity: 0.26, state: 'liquid', pH: 5.2, kind: 'salt', bottleType: 'clear', hazard: '2-0-0', shelf: 'salt' },
  AlCl3: { id: 'AlCl3', name: 'Aluminium Chloride', formula: 'AlCl₃', molarity: 0.5, density: 1.06, color: 0xf0f7ff, opacity: 0.26, state: 'liquid', pH: 3.4, kind: 'salt', bottleType: 'clear', hazard: '2-0-1', shelf: 'salt' },

  // --- REACTIVE METALS & SOLID SALTS (FUME HOODS) ---
  ZnGranules: { id: 'ZnGranules', name: 'Zinc Metal Granules', formula: 'Zn (s)', molarity: 15.0, density: 7.14, color: 0x94a3b8, opacity: 0.95, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '1-1-0', shelf: 'hood' },
  CuTurnings: { id: 'CuTurnings', name: 'Copper Turnings', formula: 'Cu (s)', molarity: 14.0, density: 8.96, color: 0xd97745, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '1-0-0', flameColor: 0x22ff99, shelf: 'hood' },
  MgRibbon: { id: 'MgRibbon', name: 'Magnesium Ribbon', formula: 'Mg (s)', molarity: 12.0, density: 1.74, color: 0xe2e8f0, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '1-3-1', flameColor: 0xffffff, shelf: 'hood' },
  AlPowder: { id: 'AlPowder', name: 'Aluminium Powder', formula: 'Al (s)', molarity: 14.0, density: 2.7, color: 0xcbd5e1, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '1-2-1', shelf: 'hood' },
  LiMetal: { id: 'LiMetal', name: 'Lithium Metal', formula: 'Li (s)', molarity: 10.0, density: 0.53, color: 0xd1d5db, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '3-3-2', flameColor: 0xf43f5e, shelf: 'hood' },
  NaMetal: { id: 'NaMetal', name: 'Sodium Metal (in Oil)', formula: 'Na (s)', molarity: 10.0, density: 0.97, color: 0xcbd5e1, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '3-3-2', flameColor: 0xfbbf24, shelf: 'hood' },
  KMetal: { id: 'KMetal', name: 'Potassium Metal', formula: 'K (s)', molarity: 9.0, density: 0.86, color: 0xe2e8f0, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '3-3-3', flameColor: 0xc084fc, shelf: 'hood' },
  CaC2: { id: 'CaC2', name: 'Calcium Carbide', formula: 'CaC₂ (s)', molarity: 8.0, density: 2.22, color: 0x475569, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'salt', bottleType: 'jar', hazard: '2-3-2', shelf: 'hood' },
  MnO2: { id: 'MnO2', name: 'Manganese(IV) Oxide', formula: 'MnO₂ (s)', molarity: 8.0, density: 5.03, color: 0x1e293b, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '2-0-1', shelf: 'hood' },
  Fe2O3: { id: 'Fe2O3', name: 'Iron(III) Oxide (Thermite)', formula: 'Fe₂O₃ (s)', molarity: 7.0, density: 5.24, color: 0x991b1b, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '1-0-1', shelf: 'hood' },
  NH4Cr2O7: { id: 'NH4Cr2O7', name: 'Ammonium Dichromate', formula: '(NH₄)₂Cr₂O₇', molarity: 5.0, density: 2.15, color: 0xf97316, opacity: 0.96, state: 'solid', pH: 4.5, kind: 'oxidizer', bottleType: 'jar', hazard: '3-2-2', shelf: 'hood' },
  KClO3: { id: 'KClO3', name: 'Potassium Chlorate', formula: 'KClO₃ (s)', molarity: 6.0, density: 2.34, color: 0xf8fafc, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '2-0-3', shelf: 'hood' },
  KNO3Solid: { id: 'KNO3Solid', name: 'Potassium Nitrate (Saltpeter)', formula: 'KNO₃ (s)', molarity: 6.0, density: 2.11, color: 0xf8fafc, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '1-0-2', shelf: 'hood' },
  Sucrose: { id: 'Sucrose', name: 'Sucrose Crystals', formula: 'C₁₂H₂₂O₁₁ (s)', molarity: 4.0, density: 1.59, color: 0xffffff, opacity: 0.95, state: 'solid', pH: 7.0, kind: 'organic', bottleType: 'jar', hazard: '0-1-0', shelf: 'hood' },
  IodineSolid: { id: 'IodineSolid', name: 'Iodine Crystals', formula: 'I₂ (s)', molarity: 5.0, density: 4.93, color: 0x312e81, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '2-0-1', shelf: 'hood' },
  KMnO4Solid: { id: 'KMnO4Solid', name: 'KMnO₄ Crystals (Solid)', formula: 'KMnO₄ (s)', molarity: 6.0, density: 2.7, color: 0x831843, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '2-0-2', shelf: 'hood' },
  Sulfur: { id: 'Sulfur', name: 'Sulfur Powder', formula: 'S₈ (s)', molarity: 8.0, density: 2.07, color: 0xfacc15, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'oxidizer', bottleType: 'jar', hazard: '1-2-0', shelf: 'hood' },
  Charcoal: { id: 'Charcoal', name: 'Activated Carbon / Charcoal', formula: 'C (s)', molarity: 10.0, density: 1.8, color: 0x18181b, opacity: 0.98, state: 'solid', pH: 7.0, kind: 'organic', bottleType: 'jar', hazard: '0-2-0', shelf: 'hood' },
  CaMetal: { id: 'CaMetal', name: 'Calcium Metal Turnings', formula: 'Ca (s)', molarity: 10.0, density: 1.55, color: 0xe2e8f0, opacity: 0.96, state: 'solid', pH: 7.0, kind: 'metal', bottleType: 'jar', hazard: '2-2-2', flameColor: 0xf97316, shelf: 'hood' }
};

// Full searchable Reaction Encyclopedia (used in Lab Book & Equation Search!)
export const REACTION_CATALOG = [
  // JEE CATION & ANION SALT ANALYSIS
  { cat: 'JEE Salt Analysis', name: 'Fe³⁺ Blood-Red Thiocyanate', eq: 'FeCl₃ + 3 KSCN → [Fe(SCN)(H₂O)₅]²⁺ (Blood Red)', note: 'Confirmatory test for Group III Fe³⁺ ion.' },
  { cat: 'JEE Salt Analysis', name: 'Prussian Blue Synthesis (Fe³⁺)', eq: '4 FeCl₃ + 3 K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃↓ + 12 KCl', note: 'Intense royal Prussian Blue precipitate confirms Fe³⁺.' },
  { cat: 'JEE Salt Analysis', name: 'Turnbull Blue (Fe²⁺ + Ferrocyanide)', eq: 'FeSO₄ + K₄[Fe(CN)₆] → Bluish-White / Light Blue ↓', note: 'Distinguishes Fe²⁺ from Fe³⁺.' },
  { cat: 'JEE Salt Analysis', name: 'Copper(II) Ferrocyanide (Chocolate)', eq: '2 CuSO₄ + K₄[Fe(CN)₆] → Cu₂[Fe(CN)₆]↓ (Chocolate Brown)', note: 'Classic JEE confirmatory test for Cu²⁺.' },
  { cat: 'JEE Salt Analysis', name: 'Copper(II) Tetraammine Complex', eq: '[Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Deep Sapphire)', note: 'Pale blue Cu(OH)₂ dissolves in excess NH₄OH.' },
  { cat: 'JEE Salt Analysis', name: 'Copper(II) Hydroxide Precipitation', eq: 'CuSO₄ + 2 NaOH → Cu(OH)₂↓ (Sky Blue) + Na₂SO₄', note: 'Turns black CuO↓ on boiling (>70 °C)!' },
  { cat: 'JEE Salt Analysis', name: 'Copper(II) Sulfide Black Precipitate', eq: 'CuSO₄ + Na₂S → CuS↓ (Black) + Na₂SO₄', note: 'Group II black sulfide precipitate.' },
  { cat: 'JEE Salt Analysis', name: 'Lead(II) Sulfide Black Precipitate', eq: 'Pb(NO₃)₂ + Na₂S → PbS↓ (Black)', note: 'Group I/II black sulfide.' },
  { cat: 'JEE Salt Analysis', name: 'Lead(II) Chromate Yellow Test', eq: 'Pb(NO₃)₂ + K₂CrO₄ → PbCrO₄↓ (Chrome Yellow)', note: 'Confirmatory test for Pb²⁺.' },
  { cat: 'JEE Salt Analysis', name: 'Lead(II) Iodide Golden Rain', eq: 'Pb(NO₃)₂ + 2 KI → PbI₂↓ (Golden Crystals)', note: 'Dissolves on heating >70 °C and recrystallizes.' },
  { cat: 'JEE Salt Analysis', name: 'Silver Chloride White Precipitate', eq: 'AgNO₃ + Cl⁻ → AgCl↓ (Curdy White)', note: 'Confirms Cl⁻ anion; dissolves in NH₄OH.' },
  { cat: 'JEE Salt Analysis', name: 'Silver Bromide Pale Yellow', eq: 'AgNO₃ + KBr → AgBr↓ (Pale Yellow)', note: 'Confirms Br⁻ anion.' },
  { cat: 'JEE Salt Analysis', name: 'Silver Iodide Bright Yellow', eq: 'AgNO₃ + KI → AgI↓ (Yellow)', note: 'Confirms I⁻ anion; insoluble in NH₄OH.' },
  { cat: 'JEE Salt Analysis', name: 'Silver Chromate Brick-Red', eq: '2 AgNO₃ + K₂CrO₄ → Ag₂CrO₄↓ (Brick Red)', note: 'Used in Mohr titration endpoint.' },
  { cat: 'JEE Salt Analysis', name: 'Sulfate Barium White Test', eq: 'BaCl₂ + SO₄²⁻ → BaSO₄↓ (Dense White)', note: 'Confirms SO₄²⁻; insoluble in conc. HCl.' },
  { cat: 'JEE Salt Analysis', name: 'Barium Chromate Yellow', eq: 'BaCl₂ + K₂CrO₄ → BaCrO₄↓ (Yellow)', note: 'Confirms Ba²⁺ in Group V.' },
  { cat: 'JEE Salt Analysis', name: 'Carbonate / Bicarbonate Effervescence', eq: 'CO₃²⁻ / HCO₃⁻ + 2 H⁺ → H₂O + CO₂(g)↑', note: 'Brisk colorless CO₂ effervescence.' },
  { cat: 'JEE Salt Analysis', name: 'Limewater Milky Test', eq: 'CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky White)', note: 'Confirms carbonate / CO₂.' },
  { cat: 'JEE Salt Analysis', name: 'Sulfite SO₂ Evolution & KMnO₄ Bleach', eq: 'SO₃²⁻ + 2 H⁺ → SO₂↑ + H₂O | SO₃²⁻ + MnO₄⁻ → Colorless', note: 'Sulfite reduces purple permanganate & orange dichromate.' },
  { cat: 'JEE Salt Analysis', name: 'Sulfide H₂S Rotten-Egg Gas Evolution', eq: 'Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑', note: 'Turns Pb(NO₃)₂ black.' },
  { cat: 'JEE Salt Analysis', name: 'Nitrite Brown NO₂ Evolution', eq: '2 NaNO₂ + 2 HCl → NO↑ + NO₂↑ (Brown) + H₂O', note: 'Dilute acid releases brown fumes from NO₂⁻!' },
  { cat: 'JEE Salt Analysis', name: 'Nitrite + KI Starch-Blue Oxidation', eq: '2 NO₂⁻ + 2 I⁻ + 4 H⁺ → I₂ + 2 NO↑ + 2 H₂O', note: 'Liberated I₂ turns Starch deep blue-black.' },
  { cat: 'JEE Salt Analysis', name: 'Nickel(II) Hydroxide Apple-Green', eq: 'NiSO₄ + 2 NaOH → Ni(OH)₂↓ (Apple Green)', note: 'Group IV Ni²⁺ test.' },
  { cat: 'JEE Salt Analysis', name: 'Nickel(II) Hexammine Violet-Blue', eq: 'NiSO₄ + 6 NH₃ → [Ni(NH₃)₆]²⁺ (Violet-Blue)', note: 'Complexation of Ni²⁺ with excess ammonia.' },
  { cat: 'JEE Salt Analysis', name: 'Manganese(II) Hydroxide Buff-Brown', eq: 'MnSO₄ + 2 NaOH → Mn(OH)₂↓ (Buff → Brown)', note: 'Group IV Mn²⁺ precipitates.' },
  { cat: 'JEE Salt Analysis', name: 'Zinc Hydroxide Amphoteric Dissolve', eq: 'ZnSO₄ + 2 NaOH → Zn(OH)₂↓ (White) → [Zn(OH)₄]²⁻', note: 'Soluble in excess NaOH.' },
  { cat: 'JEE Salt Analysis', name: 'Aluminium Hydroxide Gelatinous White', eq: 'AlCl₃ + 3 NH₄OH → Al(OH)₃↓ (Gelatinous White)', note: 'Group III Al³⁺ confirmatory test.' },
  { cat: 'JEE Salt Analysis', name: 'Iron(III) Hydroxide Reddish-Brown', eq: 'FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Red-Brown)', note: 'Group III Fe³⁺ rust precipitate.' },
  { cat: 'JEE Salt Analysis', name: 'Iron(II) Hydroxide Dirty-Green', eq: 'FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green)', note: 'Slowly oxidizes on air contact.' },
  { cat: 'JEE Salt Analysis', name: 'Cobalt(II) Chloride Equilibrium Shift', eq: '[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue)', note: 'Add HCl for blue; dilute with H₂O for pink!' },

  // VOLUMETRIC, REDOX & COORDINATION
  { cat: 'Titrations & Redox', name: 'Acid–Base Neutralization (Exothermic)', eq: 'H⁺ + OH⁻ → H₂O  [ΔH = -57.3 kJ/mol]', note: 'Sharp pH jump + heat release.' },
  { cat: 'Titrations & Redox', name: 'Phenolphthalein Magenta Endpoint', eq: 'HIn (Colorless, pH < 8.2) ↔ In⁻ (Magenta, pH ≥ 8.2)', note: 'Standard +1/+2 titration indicator.' },
  { cat: 'Titrations & Redox', name: 'Methyl Orange Acid-Base Shift', eq: 'pH < 3.1 (Red) ↔ 3.1–4.4 (Orange) ↔ >4.4 (Yellow)', note: 'Used for strong acid vs weak base (Na₂CO₃).' },
  { cat: 'Titrations & Redox', name: 'Universal Indicator Full pH Rainbow', eq: 'pH 1 Red → 4 Orange → 7 Green → 10 Blue → 13 Violet', note: 'Visual pH across 0–14 scale.' },
  { cat: 'Titrations & Redox', name: 'KMnO₄ vs FeSO₄ Self-Titration', eq: 'MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O', note: 'JEE classic redox titration.' },
  { cat: 'Titrations & Redox', name: 'KMnO₄ vs Oxalic Acid (Warm >55 °C)', eq: '2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑', note: 'Autocatalyzed by Mn²⁺ when warmed!' },
  { cat: 'Titrations & Redox', name: 'Chromate–Dichromate pH Equilibrium', eq: '2 CrO₄²⁻ (Yellow) + 2 H⁺ ⇌ Cr₂O₇²⁻ (Orange) + H₂O', note: 'Reversible with acid/base (JEE Inorganic).' },
  { cat: 'Titrations & Redox', name: 'Chromium Pentoxide Butterfly Blue (CrO₅)', eq: 'Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O', note: 'Famous JEE Advanced peroxide complex!' },
  { cat: 'Titrations & Redox', name: 'Chemical Chameleon (KMnO₄ + NaOH + Glucose)', eq: 'MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)', note: 'Watch manganese step through 3 oxidation states!' },
  { cat: 'Titrations & Redox', name: 'Blue Bottle (Glucose + NaOH + Methylene Blue)', eq: 'MB (Blue) + Glucose → Colorless  |  Swirl [T] + O₂ → Blue', note: 'Shake/swirl [T] to re-oxidize back to deep blue!' },
  { cat: 'Titrations & Redox', name: 'Iodine–Thiosulfate Iodometric Bleaching', eq: 'I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻', note: 'Foundation of iodometric titrations.' },
  { cat: 'Titrations & Redox', name: 'Dichromate + KI Iodine Liberation', eq: 'Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O', note: 'Liberates brown I₂.' },

  // ORGANIC FUNCTIONAL GROUP TESTS
  { cat: 'Organic Tests', name: 'Tollens Silver Mirror (Aldehyde)', eq: 'C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓', note: 'Heat >42 °C to deposit reflective silver mirror!' },
  { cat: 'Organic Tests', name: 'Fehling Brick-Red Cu₂O Test', eq: 'R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O↓ (Red)', note: 'Distinguishes aldehydes/reducing sugars.' },
  { cat: 'Organic Tests', name: 'Iodoform Yellow Crystals (Methyl Ketone)', eq: 'CH₃COCH₃ / C₂H₅OH + I₂ + NaOH → CHI₃↓ (Yellow)', note: 'Confirms CH₃-CO- or CH₃-CH(OH)- group.' },
  { cat: 'Organic Tests', name: 'Bromine Water + Phenol Tribromophenol', eq: 'C₆H₅OH + 3 Br₂(aq) → 2,4,6-Tribromophenol↓ (White)', note: 'Instant decolorization + white precipitate.' },
  { cat: 'Organic Tests', name: 'Neutral FeCl₃ + Phenol Violet Complex', eq: '6 C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ (Deep Violet)', note: 'Classic +2 organic phenol test.' },
  { cat: 'Organic Tests', name: 'Ethanol Oxidation by Acidified Dichromate', eq: '3 C₂H₅OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃CHO + 2 Cr³⁺ (Green)', note: 'Orange Cr(VI) reduces to emerald Cr(III).' },
  { cat: 'Organic Tests', name: 'Iodine–Starch Helix Complex', eq: 'I₂ + Amylose Starch → Deep Blue-Black Complex', note: 'Sensitive indicator for trace iodine.' },

  // ENERGETIC, METALS & HIGH-ENERGY DEMOS
  { cat: 'Energetic & Metals', name: 'Lithium + Water Crimson Fizz', eq: '2 Li + 2 H₂O → 2 LiOH + H₂↑ + Crimson Spark', note: 'Group 1 reactivity series (#1).' },
  { cat: 'Energetic & Metals', name: 'Sodium + Water Golden Burst', eq: '2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Flash', note: 'Group 1 reactivity series (#2).' },
  { cat: 'Energetic & Metals', name: 'Potassium + Water Lilac Ignition', eq: '2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Explosion', note: 'Most vigorous Group 1 metal demo!' },
  { cat: 'Energetic & Metals', name: 'Thermite (Fe₂O₃ + Al + Mg Fuse) >80 °C', eq: 'Fe₂O₃ + 2 Al —[Δ]→ 2 Fe(l) + Al₂O₃ + 3000K Spark Shower', note: 'Place in Crucible & heat on Bunsen Burner!' },
  { cat: 'Energetic & Metals', name: 'KMnO₄ + Glycerol Spontaneous Flame', eq: '14 KMnO₄(s) + 4 C₃H₅(OH)₃ → Fire + Steam + Mn₂O₃', note: 'Self-igniting hypergolic oxidation!' },
  { cat: 'Energetic & Metals', name: 'KClO₃ + Sucrose Oxidation Plume', eq: '8 KClO₃ + C₁₂H₂₂O₁₁ —[Δ]→ 8 KCl + 12 CO₂↑ + Lilac Plume', note: 'Heat >68 °C on Bunsen Burner.' },
  { cat: 'Energetic & Metals', name: 'Saltpeter Sugar Smoke Bomb (KNO₃ + Sucrose)', eq: 'KNO₃(s) + Sucrose —[Δ]→ Dense White Smoke Plume', note: 'Heat on Bunsen/Hotplate >75 °C.' },
  { cat: 'Energetic & Metals', name: 'Aluminium + Iodine Vapor Eruption', eq: '2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Dense Violet I₂ Vapor', note: 'Water triggers instant purple vapor + sparks.' },
  { cat: 'Energetic & Metals', name: 'Ammonium Dichromate Volcano', eq: '(NH₄)₂Cr₂O₇ —[Δ]→ Cr₂O₃ (Green Ash) + N₂↑ + Sparks', note: 'Heat >82 °C for orange sparks & green ash.' },
  { cat: 'Energetic & Metals', name: 'Catalytic Elephant Toothpaste (H₂O₂ + KI/MnO₂)', eq: '2 H₂O₂(30%) → 2 H₂O + O₂↑ + Hot Foam Column', note: 'Vigorous oxygen foam eruption.' },
  { cat: 'Energetic & Metals', name: 'Calcium Carbide Acetylene Burst', eq: 'CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂↓ + Flash', note: 'Miners carbide lamp chemistry.' },
  { cat: 'Energetic & Metals', name: 'Copper + Conc. Nitric Acid NO₂ Plume', eq: 'Cu + 4 HNO₃ → Cu(NO₃)₂ (Green-Blue) + 2 NO₂↑ (Brown)', note: 'Run inside Walk-In Fume Hood!' },
  { cat: 'Energetic & Metals', name: 'Mg / Zn + Acid Hydrogen Effervescence', eq: 'Mg / Zn + 2 HCl → MCl₂ + H₂↑ + Heat', note: 'Exothermic hydrogen evolution.' },
  { cat: 'Energetic & Metals', name: 'Aluminium Amphoteric NaOH Reaction', eq: '2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂↑', note: 'Proves Al is amphoteric (JEE classic).' },
  { cat: 'Titrations & Redox', name: 'Iodine Clock Reaction', eq: 'H₂O₂ + 2 I⁻ + 2 H⁺ → I₂ + 2 H₂O  |  S₂O₃²⁻ Delay → Blue-Black', note: 'Wait ~3 s while colorless S₂O₃²⁻ depletes, then snaps jet-black with Starch!' },
  { cat: 'Titrations & Redox', name: 'Copper–Silver Nitrate Displacement Tree', eq: 'Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag(s)↓', note: 'Classic electrochemical series single-displacement metal crystals.' },
  { cat: 'Organic Tests', name: 'Fischer Esterification (Ethyl Acetate)', eq: 'CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ + H₂O', note: 'Heat >58 °C with acid catalyst for sweet fruity ester synthesis.' },
  { cat: 'Energetic & Metals', name: 'Ghost Ammonium Chloride Smoke', eq: 'HCl(aq) + NH₃(aq) → NH₄Cl(s) (Dense White Aerosol)', note: 'Produces instant billowing white ammonium chloride vapor cloud!' },
  { cat: 'Energetic & Metals', name: 'Emerald / Crimson Fire Beaker', eq: 'C₂H₅OH + CuCl₂ / SrCl₂ —[Δ]→ Spectral Fire Torch', note: 'Heat Ethanol + Metal Salt on Bunsen/Hotplate >62 °C for colored fire!' },
  { cat: 'JEE Salt Analysis', name: 'Artificial Blood Vanishing Mask', eq: '[Fe(SCN)]²⁺ (Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Clear)', note: 'Oxalate ligand displaces SCN⁻, instantly bleaching red Fe(SCN)²⁺ colorless.' },
  { cat: 'Energetic & Metals', name: 'Zinc + Sulfur Rocket Propellant Flash', eq: 'Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flash', note: 'Amateur rocketry solid propellant reaction inside Crucible.' },
  { cat: 'Energetic & Metals', name: 'Magnesium + Superheated Steam Ignition', eq: 'Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV Flash', note: 'Burning Mg reduces water directly to magnesium oxide & hydrogen gas!' },
  { cat: 'Titrations & Redox', name: 'KMnO₄ + FeSO₄ Redox Permanganometry', eq: 'MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺ + 4 H₂O', note: 'Self-indicating volumetric titration (+2 CBSE / JEE practical).' },
  { cat: 'JEE Salt Analysis', name: 'Nitrate Brown Ring Test (NO₃⁻)', eq: '[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring Junction)', note: 'Add freshly prepared FeSO₄ + Nitrate salt + H₂SO₄ for classic brown ring!' },
  // --- +32 CURRICULUM / JEE / INORGANIC / ANALYTICAL ADDITIONS ---
  { cat: 'JEE Salt Analysis', name: 'Basic Copper Carbonate (Malachite)', eq: '2 CuSO₄ + 2 Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + CO₂↑', note: 'Turquoise malachite precipitate with brisk CO₂.' },
  { cat: 'JEE Salt Analysis', name: 'Iron(II) Hydroxide Dirty Green', eq: 'FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green) + Na₂SO₄', note: 'Group III Fe²⁺ test; slowly oxidizes brown.' },
  { cat: 'JEE Salt Analysis', name: 'Iron(III) Hydroxide Red-Brown', eq: 'FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Reddish-Brown)', note: 'Group III Fe³⁺ gelatinous precipitate.' },
  { cat: 'JEE Salt Analysis', name: 'Calcium Carbonate Chalk Test', eq: 'CaCl₂ + Na₂CO₃ → CaCO₃↓ (White) + 2 NaCl', note: 'Group V Ca²⁺ test.' },
  { cat: 'JEE Salt Analysis', name: 'Barium Carbonate White Test', eq: 'BaCl₂ + Na₂CO₃ → BaCO₃↓ (White) + 2 NaCl', note: 'Group V Ba²⁺; soluble in CH₃COOH.' },
  { cat: 'JEE Salt Analysis', name: 'Strontium Sulfate White Test', eq: 'Sr²⁺ + SO₄²⁻ → SrSO₄↓ (White, Ksp = 3.4×10⁻⁷)', note: 'Distinguishes Sr²⁺ in Group V.' },
  { cat: 'JEE Salt Analysis', name: 'Strontium Carbonate Test', eq: 'SrCl₂ + Na₂CO₃ → SrCO₃↓ (White)', note: 'Confirms Sr²⁺ before crimson flame test.' },
  { cat: 'JEE Salt Analysis', name: 'Cobalt(II) Hydroxide Blue', eq: 'CoCl₂ + 2 NaOH → Co(OH)₂↓ (Blue → Rose Pink)', note: 'Classic transition-metal hydroxide.' },
  { cat: 'JEE Salt Analysis', name: 'Cobalt Sulfide Group IV Black', eq: 'CoCl₂ + Na₂S → CoS↓ (Black)', note: 'Insoluble in dil. HCl; soluble in aqua regia.' },
  { cat: 'JEE Salt Analysis', name: 'Nickel Sulfide Group IV Black', eq: 'NiSO₄ + Na₂S → NiS↓ (Black)', note: 'Precipitates in ammoniacal medium.' },
  { cat: 'JEE Salt Analysis', name: 'Zinc Sulfide Group IV White', eq: 'ZnSO₄ + Na₂S → ZnS↓ (Dirty White)', note: 'Only white sulfide in Group IV!' },
  { cat: 'JEE Salt Analysis', name: 'Zinc Ferrocyanide Bluish-White', eq: '2 Zn²⁺ + [Fe(CN)₆]⁴⁻ → Zn₂[Fe(CN)₆]↓', note: 'High-yield JEE confirmatory test for Zn²⁺.' },
  { cat: 'JEE Salt Analysis', name: 'Iron(II) Sulfide Black', eq: 'Fe²⁺ + S²⁻ → FeS↓ (Black)', note: 'Releases H₂S gas with dilute HCl.' },
  { cat: 'JEE Salt Analysis', name: 'Silver Sulfide Tarnish', eq: '2 AgNO₃ + Na₂S → Ag₂S↓ (Black)', note: 'Extremely low Ksp (6×10⁻⁵¹).' },
  { cat: 'JEE Salt Analysis', name: 'Silver(I) Oxide Brown', eq: '2 AgNO₃ + 2 NaOH → Ag₂O↓ (Brown) + H₂O', note: 'Intermediate in Tollens reagent prep.' },
  { cat: 'JEE Salt Analysis', name: 'Silver Carbonate Pale Yellow', eq: '2 AgNO₃ + Na₂CO₃ → Ag₂CO₃↓ (Pale Yellow)', note: 'Decomposes on warming to Ag₂O + CO₂.' },
  { cat: 'JEE Salt Analysis', name: 'Lead(II) Carbonate White Lead', eq: 'Pb(NO₃)₂ + Na₂CO₃ → PbCO₃↓ (White)', note: 'Soluble in dilute HNO₃ and CH₃COOH.' },
  { cat: 'JEE Salt Analysis', name: 'Lead(II) Sulfate Battery White', eq: 'Pb²⁺ + SO₄²⁻ → PbSO₄↓ (Dense White)', note: 'Lead-acid accumulator chemistry.' },
  { cat: 'JEE Salt Analysis', name: 'Lead(II) Chloride Group I Needles', eq: 'Pb²⁺ + 2 Cl⁻ → PbCl₂↓ (White Needles)', note: 'Unique Group I chloride soluble in hot H₂O!' },
  { cat: 'JEE Salt Analysis', name: 'Calcium Oxalate Confirmatory', eq: 'Ca²⁺ + C₂O₄²⁻ → CaC₂O₄↓ (White)', note: 'Confirms Ca²⁺ in Group V.' },
  { cat: 'Titrations & Redox', name: 'Copper Iodometry (CuI + I₂)', eq: '2 Cu²⁺ + 4 I⁻ → 2 CuI↓ (White) + I₂ (Brown)', note: 'Basis of iodometric Cu²⁺ estimation.' },
  { cat: 'Titrations & Redox', name: 'Fe³⁺ + KI Redox Oxidation', eq: '2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂ (Brown)', note: 'Shows Fe³⁺ is a stronger oxidizer than I₂.' },
  { cat: 'Titrations & Redox', name: 'Iodine–Thiosulfate Titration', eq: 'I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻', note: 'Classic JEE iodometric redox titration.' },
  { cat: 'Titrations & Redox', name: 'Bromine–Thiosulfate Bleach', eq: 'Br₂ + S₂O₃²⁻ → 2 Br⁻ + SO₄²⁻', note: 'Rapidly decolorizes orange Br₂ water.' },
  { cat: 'Titrations & Redox', name: 'Dichromate + Sulfite Green Cr³⁺', eq: 'Cr₂O₇²⁻ + 3 SO₃²⁻ + 8 H⁺ → 2 Cr³⁺ (Green) + 3 SO₄²⁻', note: 'Confirmatory test for SO₃²⁻ gas.' },
  { cat: 'Organic Tests', name: 'Ethanol Breathalyzer Cr₂O₇²⁻', eq: '3 C₂H₅OH + 2 Cr₂O₇²⁻ + 16 H⁺ → 3 CH₃COOH + 4 Cr³⁺ (Green)', note: 'Classic orange-to-emerald primary alcohol test.' },
  { cat: 'JEE Salt Analysis', name: 'Barium Sulfite Acid-Soluble Test', eq: 'Ba²⁺ + SO₃²⁻ → BaSO₃↓ (White)', note: 'Unlike BaSO₄, dissolves in dil. HCl!' },
  { cat: 'Titrations & Redox', name: 'Thiosulfate Disappearing Cross', eq: 'S₂O₃²⁻ + 2 H⁺ → S↓ (Milky Yellow) + SO₂↑', note: 'Rate-law kinetics lab demonstration.' },
  { cat: 'JEE Salt Analysis', name: 'Ferrioxalate Blueprint Complex', eq: 'Fe³⁺ + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Chartreuse)', note: 'Photochemical actinometer complex.' },
  { cat: 'Energetic & Metals', name: 'Calcium + Water Milkiness', eq: 'Ca + 2 H₂O → Ca(OH)₂↓ + H₂↑', note: 'Group 2 reactivity demo.' },
  { cat: 'Energetic & Metals', name: 'Lithium + Water Crimson Fizz', eq: '2 Li + 2 H₂O → 2 LiOH + H₂↑ + Crimson Glow', note: 'Gentle Group 1 alkali reaction.' },
  // --- +22 ENJOYABLE / SHOWCASE REACTIONS ---
  { cat: 'Showcase & Fun', name: 'Crimson Strontium Fire Beaker', eq: 'Sr²⁺ (650 nm) + C₂H₅OH → Scarlet Flame', note: 'Atomic emission fireworks red.' },
  { cat: 'Showcase & Fun', name: 'Emerald Copper Fire Beaker', eq: 'Cu²⁺ (520 nm) + C₂H₅OH → Green Flame', note: 'Vivid green boron/copper flame demo.' },
  { cat: 'Showcase & Fun', name: 'Lilac Potassium Fire Beaker', eq: 'K⁺ (404/766 nm) + C₂H₅OH → Royal Violet', note: 'Potassium spectral emission.' },
  { cat: 'Showcase & Fun', name: 'Golden Sodium D-Line Fire', eq: 'Na⁺ (589 nm) + C₂H₅OH → Golden Yellow', note: 'Intense street-lamp gold flame.' },
  { cat: 'Showcase & Fun', name: 'Apple-Green Barium Fire', eq: 'Ba²⁺ (524 nm) + C₂H₅OH → Lime-Green', note: 'Pyrotechnic green star color.' },
  { cat: 'Showcase & Fun', name: 'Copper–Zinc Displacement Garden', eq: 'Zn(s) + CuSO₄ → ZnSO₄ + Cu(s)↓ (Red-Brown)', note: 'Watches Cu sponge grow on Zn metal.' },
  { cat: 'Showcase & Fun', name: 'Rainbow Universal pH Sweep', eq: 'Universal Ind + Acid/Base → Red ↔ Green ↔ Indigo', note: 'Full visible-spectrum pH showcase.' },
  { cat: 'Showcase & Fun', name: 'Endothermic Cooling Fizz (Baking Soda)', eq: 'NaHCO₃ + CH₃COOH → CO₂↑ (ΔT ≈ −6.5 °C)', note: 'Cold CO₂ fog cascades downward!' },
  { cat: 'Showcase & Fun', name: 'Black Carbon Sugar Serpent', eq: 'C₁₂H₂₂O₁₁ + conc. H₂SO₄ → 12 C(s)↑ + Steam', note: 'Rising black porous carbon tower.' },
  { cat: 'Showcase & Fun', name: 'Magic Water-to-Wine Bleach', eq: 'MnO₄⁻ (Purple) + SO₃²⁻ → Mn²⁺ (Clear)', note: 'Instant color vanishing magic trick.' },
  { cat: 'Showcase & Fun', name: 'Cobalt Mood Ring Equilibrium', eq: '[Co(H₂O)₆]²⁺ (Pink) ⇌ [CoCl₄]²⁻ (Blue)', note: 'Reversible Le Chatelier mood shift.' },
  { cat: 'Showcase & Fun', name: 'Magnesium Acid Turbo-Fizz', eq: 'Mg + 2 HCl → MgCl₂ + H₂↑ + Spark', note: 'Exothermic rapid gas rush.' },
  { cat: 'Showcase & Fun', name: 'Silver Christmas Tree', eq: 'Cu + 2 AgNO₃ → Cu(NO₃)₂ + 2 Ag(s)↓', note: 'Glittering metallic silver dendrites.' },
  // --- +26 ORGANIC, COORDINATION, BIOCHEM & SPECTACULAR ENCYCLOPEDIA ENTRIES ---
  { cat: 'Organic Tests', name: 'Iodoform Yellow Crystal Test', eq: 'CH₃COCH₃ + 3 I₂ + 4 NaOH → CHI₃↓ (Yellow) + CH₃COONa', note: 'Confirms methyl ketone / CH₃CH(OH)– group.' },
  { cat: 'Organic Tests', name: 'Benedict Reducing Sugar Test', eq: 'RCHO + 2 Cu²⁺ (Citrate) + 5 OH⁻ → Cu₂O↓ (Brick Red)', note: 'Blue → Green → Yellow → Brick-Red progression.' },
  { cat: 'Organic Tests', name: 'Biuret Peptide Violet Test', eq: 'Peptide + CuSO₄ + NaOH → Violet Cu²⁺-Biuret Complex', note: 'Classic +2 biomolecule protein test.' },
  { cat: 'Organic Tests', name: 'Xanthoproteic Protein Test', eq: 'Aromatic Protein + conc. HNO₃ → Yellow Nitro-Compound', note: 'Turns deep orange on adding NH₄OH.' },
  { cat: 'Organic Tests', name: 'Molisch Carbohydrate Ring', eq: 'Carbohydrate + α-Naphthol + H₂SO₄ → Violet Ring', note: 'General confirmatory test for all sugars.' },
  { cat: 'Organic Tests', name: 'Lucas Alcohol Distinction', eq: 'R–OH + HCl/ZnCl₂ → R–Cl (Turbidity)', note: '3° instant • 2° ~5 min • 1° no turbidity at RT.' },
  { cat: 'Organic Tests', name: 'Bromine Unsaturation Test', eq: 'R–CH=CH–R + Br₂ (Orange) → Colorless Dibromide', note: 'Instant decolorization confirms alkene/alkyne.' },
  { cat: 'Organic Tests', name: 'Baeyer Alkene Test (Cold KMnO₄)', eq: '3 C₂H₄ + 2 KMnO₄ + 4 H₂O → 3 Glycol + 2 MnO₂↓', note: 'Purple permanganate turns brown-clear.' },
  { cat: 'Organic Tests', name: 'Liebermann Phenol Nitroso Test', eq: 'Phenol + NaNO₂ + H₂SO₄ → Green → Red → Deep Blue', note: 'High-yield JEE qualitative organic test.' },
  { cat: 'Organic Tests', name: 'Carbylamine Foul Isocyanide Test', eq: 'R–NH₂ + CHCl₃ + 3 KOH → R–NC (Pungent) + 3 KCl', note: 'Exclusive test for 1° amines.' },
  { cat: 'Organic Tests', name: 'Hinsberg Amine Classification', eq: 'R–NH₂ + C₆H₅SO₂Cl → Alkali-Soluble Sulfonamide', note: 'Separates 1°, 2°, and 3° amines.' },
  { cat: 'Organic Tests', name: 'Saponification Ester Hydrolysis', eq: 'RCOOR′ + NaOH —[Δ]→ RCOONa (Soap) + R′OH', note: 'Industrial soap-making alkaline hydrolysis.' },
  { cat: 'Organic Tests', name: 'Cannizzaro Disproportionation', eq: '2 HCHO + conc. NaOH → CH₃OH + HCOONa', note: 'Aldehydes lacking α-H undergo self-redox.' },
  { cat: 'Organic Tests', name: 'Sodium Bicarbonate Acid Test', eq: 'R–COOH + NaHCO₃ → R–COONa + H₂O + CO₂↑', note: 'Distinguishes carboxylic acids from phenols!' },
  { cat: 'JEE Salt Analysis', name: 'DMG Nickel Rosy-Red Complex', eq: 'Ni²⁺ + 2 DMG + 2 NH₃ → [Ni(DMG)₂]↓ (Rosy Red)', note: 'Iconic JEE confirmatory test for Ni²⁺!' },
  { cat: 'JEE Salt Analysis', name: 'Nessler Ammonia Brown Precipitate', eq: '2 K₂[HgI₄] + NH₃ + 3 KOH → [OHg₂NH₂]I↓ (Brown)', note: 'Ultra-sensitive NH₄⁺ / NH₃ test.' },
  { cat: 'JEE Salt Analysis', name: 'Chromyl Chloride Red Vapor (Cl⁻)', eq: '4 NaCl + K₂Cr₂O₇ + 6 H₂SO₄ → 2 CrO₂Cl₂↑ (Red)', note: 'Only ionic chlorides give red CrO₂Cl₂ gas.' },
  { cat: 'JEE Salt Analysis', name: 'Borax Bead Cobalt Sapphire', eq: 'Na₂B₄O₇ + CoO —[Δ]→ Co(BO₂)₂ (Deep Blue Bead)', note: 'Classic dry blowpipe test for Co²⁺.' },
  { cat: 'JEE Salt Analysis', name: 'Cobalt Nitrate Charcoal (Zn/Al)', eq: 'ZnO + CoO → Rinmann Green | Al₂O₃ + CoO → Thénard Blue', note: 'Confirms Al³⁺ (blue) vs Zn²⁺ (green) dry test.' },
  { cat: 'JEE Salt Analysis', name: 'Ammonium Molybdate Phosphate', eq: 'PO₄³⁻ + 12 MoO₄²⁻ + 24 H⁺ → (NH₄)₃PO₄·12MoO₃↓', note: 'Canary-yellow precipitate on gentle warming.' },
  { cat: 'Titrations & Redox', name: 'Potassium Permanganate–Oxalate', eq: '2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂↑', note: 'Classic CBSE +2 hot titration (60 °C).' },
  { cat: 'Titrations & Redox', name: 'Briggs–Rauscher Oscillating Clock', eq: 'H₂O₂ + IO₃⁻ + Malonic Acid → Amber ↔ Blue ↔ Clear', note: 'Mesmerizing multi-cycle chemical oscillator!' },
  { cat: 'Titrations & Redox', name: 'Belousov–Zhabotinsky Waves', eq: 'BrO₃⁻ + Ce⁴⁺/Fe(phen)₃ → Pulsing Red ↔ Blue Rings', note: 'Non-equilibrium thermodynamic waves.' },
  { cat: 'Showcase & Fun', name: 'Pharaoh Serpent (Baking Soda + Sugar)', eq: 'Sucrose + NaHCO₃ + Fuel → Growing Black Carbon Ash', note: 'Safe tabletop expanding ash column.' },
  { cat: 'Showcase & Fun', name: 'Chemiluminescent Glow Stick (TCPO)', eq: 'TCPO + H₂O₂ + Dye → Cold Fluorescent Emission', note: 'Real concert glow-stick chemistry.' },
  { cat: 'Showcase & Fun', name: 'Green Boron Methanol Flame', eq: 'B(OCH₃)₃ + 4.5 O₂ → Bright Neon-Green Vortex Fire', note: 'Famous boric acid green fire tornado demo.' }
];

export const EXPERIMENT_CATEGORIES = [
  {
    category: 'JEE Qualitative Analysis',
    items: [
      {
        id: 'fe_kscn',
        title: 'Fe³⁺ Blood-Red Thiocyanate Test',
        equation: 'FeCl₃(aq) + 3 KSCN(aq) → [Fe(SCN)(H₂O)₅]²⁺ + 3 KCl',
        steps: 'Dispense Iron(III) Chloride into a beaker or test tube, then add Potassium Thiocyanate (KSCN). An instant deep blood-red complex confirms Fe³⁺.',
        arSteps: [
          { text: 'Dispense Iron(III) Chloride (FeCl₃) into a beaker', targetReagent: 'FeCl3' },
          { text: 'Add Potassium Thiocyanate (KSCN) to confirm Fe³⁺', targetReagent: 'KSCN' }
        ]
      },
      {
        id: 'cr_butterfly',
        title: 'Chromium Pentoxide Blue Butterfly (CrO₅)',
        equation: 'Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O',
        steps: 'Mix Potassium Dichromate + H₂SO₄ in a beaker, then add 30% Hydrogen Peroxide (H₂O₂) to form the vivid deep-blue CrO₅ peroxide complex!',
        arSteps: [
          { text: 'Dispense Potassium Dichromate (K₂Cr₂O₇) into a beaker', targetReagent: 'K2Cr2O7' },
          { text: 'Acidify with Sulfuric Acid (H₂SO₄)', targetReagent: 'H2SO4' },
          { text: 'Add 30% Hydrogen Peroxide (H₂O₂) for blue CrO₅!', targetReagent: 'H2O2' }
        ]
      },
      {
        id: 'ba_so4',
        title: 'Sulfate (SO₄²⁻) Confirmation via BaCl₂',
        equation: 'BaCl₂(aq) + CuSO₄(aq) → BaSO₄(s)↓ + CuCl₂(aq)',
        steps: 'Dispense Copper(II) Sulfate into a beaker, then add Barium Chloride (BaCl₂). Dense white BaSO₄ crystals precipitate immediately.',
        arSteps: [
          { text: 'Dispense Copper(II) Sulfate (CuSO₄) into a beaker', targetReagent: 'CuSO4' },
          { text: 'Add Barium Chloride (BaCl₂) for white BaSO₄↓', targetReagent: 'BaCl2' }
        ]
      },
      {
        id: 'co_eq',
        title: 'Cobalt(II) Chloride Equilibrium Shift',
        equation: '[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue) + 6 H₂O',
        steps: 'Pour pink Cobalt(II) Chloride into a flask, then add Hydrochloric Acid (HCl) to drive equilibrium toward deep blue [CoCl₄]²⁻.',
        arSteps: [
          { text: 'Pour Cobalt(II) Chloride (CoCl₂) into a flask', targetReagent: 'CoCl2' },
          { text: 'Add Hydrochloric Acid (HCl) to shift equilibrium blue', targetReagent: 'HCl' }
        ]
      },
      {
        id: 'cu_nh3',
        title: 'Copper(II) Tetraammine & UV-Vis Scan',
        equation: '[Cu(H₂O)₆]²⁺ + 4 NH₃(aq) → [Cu(NH₃)₄]²⁺ (Royal Sapphire)',
        steps: 'Pour Copper(II) Sulfate into a beaker, add Aqueous Ammonia (NH₄OH) for sapphire-blue [Cu(NH₃)₄]²⁺, then scan on the UV-Vis Spectrophotometer!',
        arSteps: [
          { text: 'Dispense Copper(II) Sulfate (CuSO₄) into a beaker', targetReagent: 'CuSO4' },
          { text: 'Add Aqueous Ammonia (NH₄OH) for sapphire complex', targetReagent: 'NH3' },
          { text: 'Place vessel on UV-Vis Spectrophotometer & scan [E]', targetEquip: 'spectro' }
        ]
      },
      {
        id: 'flame_test',
        title: 'Atomic Emission Flame Spectroscopy',
        equation: 'Li⁺ Crimson | Sr²⁺ Red | Na⁺ Gold | Ba²⁺ Green | Cu²⁺ Emerald | K⁺ Lilac',
        steps: 'Pick up the Platinum Flame Loop [E], coat it with SrCl₂ / CuSO₄ / BaCl₂ [F], ignite the Bunsen Burner [E], and hold the loop in the flame [F]!',
        arSteps: [
          { text: 'Pick up the Platinum Flame Test Loop [E]', targetKind: 'flameloop' },
          { text: 'Aim at Strontium Chloride (SrCl₂) & press [F]', targetReagent: 'SrCl2' },
          { text: 'Ignite Bunsen Burner [E] & press [F] to see crimson flame', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'brown_ring',
        title: 'Nitrate Brown Ring Test (NO₃⁻)',
        equation: 'NO₃⁻ + 3 Fe²⁺ + 4 H⁺ + [Fe(H₂O)₆]²⁺ → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring)',
        steps: 'Combine Lead(II) Nitrate or KNO₃ with Iron(II) Sulfate (FeSO₄) in a test tube, then add Sulfuric Acid (H₂SO₄) to form the signature deep brown ring!',
        arSteps: [
          { text: 'Dispense Lead(II) Nitrate Pb(NO₃)₂ into a vessel', targetReagent: 'PbNO3' },
          { text: 'Add Iron(II) Sulfate (FeSO₄)', targetReagent: 'FeSO4' },
          { text: 'Carefully pour Sulfuric Acid (H₂SO₄) to form Brown Ring!', targetReagent: 'H2SO4' }
        ]
      }
    ]
  },
  {
    category: '+1 / +2 Practicals & Titrations',
    items: [
      {
        id: 'hcl_naoh',
        title: 'Acid–Base Titration (Phenolphthalein)',
        equation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   [ΔH = -57.3 kJ/mol]',
        steps: 'Add HCl + Phenolphthalein to a Titration Flask. Place it under the NaOH Burette and drip NaOH [E] until the vivid magenta endpoint appears at pH > 8.2.',
        arSteps: [
          { text: 'Dispense Hydrochloric Acid (HCl) into a flask', targetReagent: 'HCl' },
          { text: 'Add Phenolphthalein indicator into the same flask', targetReagent: 'Phenolphthalein' },
          { text: 'Place flask under NaOH Burette & drip [E] to pink endpoint', targetEquip: 'burette' }
        ]
      },
      {
        id: 'golden_rain',
        title: 'Golden Rain Crystallization (PbI₂)',
        equation: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)↓ + 2 KNO₃(aq)',
        steps: 'Mix Lead(II) Nitrate with Potassium Iodide in a beaker. Shimmering golden PbI₂ crystals swirl and settle! Spin in the Centrifuge or heat >70 °C!',
        arSteps: [
          { text: 'Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker', targetReagent: 'PbNO3' },
          { text: 'Add Potassium Iodide (KI) to form Golden Rain PbI₂↓', targetReagent: 'KI' },
          { text: 'Place on Centrifuge & press [E] to separate crystals', targetEquip: 'centrifuge' }
        ]
      },
      {
        id: 'kmno4_oxalic',
        title: 'JEE KMnO₄ vs Oxalic Acid Titration',
        equation: '2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑ + 8 H₂O',
        steps: 'Pour Oxalic Acid (H₂C₂O₄) + H₂SO₄ into a flask, warm on the Hotplate (>50 °C), and titrate with purple KMnO₄ until self-indicator decolorization!',
        arSteps: [
          { text: 'Pour Oxalic Acid (H₂C₂O₄) into a flask', targetReagent: 'H2C2O4' },
          { text: 'Acidify with Sulfuric Acid (H₂SO₄)', targetReagent: 'H2SO4' },
          { text: 'Warm flask on Hotplate (>50 °C) & titrate with KMnO₄', targetEquip: 'hotplate' }
        ]
      },
      {
        id: 'chameleon',
        title: 'Chemical Chameleon (Mn Oxidation States)',
        equation: 'MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)',
        steps: 'Mix D-Glucose + NaOH in a beaker, then add KMnO₄. Watch manganese step rapidly through violet, emerald green, and golden amber!',
        arSteps: [
          { text: 'Dispense D-Glucose into a beaker', targetReagent: 'Glucose' },
          { text: 'Add Sodium Hydroxide (NaOH)', targetReagent: 'NaOH' },
          { text: 'Add Potassium Permanganate (KMnO₄) to trigger color shift', targetReagent: 'KMnO4' }
        ]
      },
      {
        id: 'rainbow_ph',
        title: 'Universal Indicator Full pH Rainbow',
        equation: 'pH 1 Red ↔ pH 4 Orange ↔ pH 7 Green ↔ pH 10 Blue ↔ pH 13 Violet',
        steps: 'Add Universal Indicator + HCl to a 500 mL beaker, then slowly titrate or pour NaOH step-by-step to watch every color of the pH rainbow!',
        arSteps: [
          { text: 'Dispense Hydrochloric Acid (HCl) into a beaker', targetReagent: 'HCl' },
          { text: 'Add Universal pH Indicator (vivid crimson red)', targetReagent: 'UniversalInd' },
          { text: 'Gradually add NaOH [F] or use Burette to sweep rainbow!', targetReagent: 'NaOH' }
        ]
      },
      {
        id: 'cryo_gold',
        title: 'Cryo-Chilled Golden Rain Crystal Snow',
        equation: 'PbI₂(aq, Hot >70 °C) —[Cryo -2 °C]→ PbI₂(s)↓ Shimmering Flakes',
        steps: 'Mix Pb(NO₃)₂ + KI in a beaker, place on the Peltier Cryo Chiller (-2 °C) [E] to trigger sparkling golden crystal precipitation!',
        arSteps: [
          { text: 'Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker', targetReagent: 'PbNO3' },
          { text: 'Add Potassium Iodide (KI)', targetReagent: 'KI' },
          { text: 'Cool on Peltier Cryo Chiller (-2 °C) [E] for crystal snow!', targetEquip: 'chiller' }
        ]
      },
      {
        id: 'blood_magic',
        title: 'Fake Blood & Oxalate Vanishing Trick',
        equation: 'Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (Red) —[C₂O₄²⁻]→ [Fe(C₂O₄)₃]³⁻ (Clear)',
        steps: 'Synthesize deep artificial blood with FeCl₃ + KSCN, then add Oxalic Acid (H₂C₂O₄) to snap the red complex completely clear!',
        arSteps: [
          { text: 'Dispense Iron(III) Chloride (FeCl₃) into a beaker', targetReagent: 'FeCl3' },
          { text: 'Add Potassium Thiocyanate (KSCN) for fake blood', targetReagent: 'KSCN' },
          { text: 'Add Oxalic Acid (H₂C₂O₄) to vanish the blood red!', targetReagent: 'H2C2O4' }
        ]
      }
    ]
  },
  {
    category: 'Organic & Analytical Chemistry',
    items: [
      {
        id: 'tollens',
        title: 'Tollens Silver Mirror Test (Aldehyde)',
        equation: 'C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓ + NH₃',
        steps: 'Mix D-Glucose with Tollens Reagent in a beaker, then heat on the Hotplate or Bunsen Burner (>42 °C) to coat the vessel with metallic silver!',
        arSteps: [
          { text: 'Dispense D-Glucose into a beaker', targetReagent: 'Glucose' },
          { text: 'Add Tollens Reagent [Ag(NH₃)₂]⁺', targetReagent: 'Tollens' },
          { text: 'Warm beaker on Hotplate or Bunsen Burner (>42 °C)', targetEquip: 'hotplate' }
        ]
      },
      {
        id: 'phenol_fecl3',
        title: 'Phenol Identification (Neutral FeCl₃ & Br₂)',
        equation: '6 C₆H₅OH + FeCl₃ → Violet Complex  |  C₆H₅OH + 3 Br₂ → White ↓',
        steps: 'Test Phenol Solution with Iron(III) Chloride for a vivid violet complex, or with Bromine Water for white 2,4,6-tribromophenol precipitate!',
        arSteps: [
          { text: 'Dispense Phenol Solution into a test tube/beaker', targetReagent: 'Phenol' },
          { text: 'Add Iron(III) Chloride (FeCl₃) for violet complex', targetReagent: 'FeCl3' }
        ]
      },
      {
        id: 'blue_bottle',
        title: 'Oscillating "Blue Bottle" Redox Clock',
        equation: 'MB (Blue) + Glucose/OH⁻ → Colorless  |  Swirl [T] + O₂ → Blue',
        steps: 'Mix Glucose + NaOH + Methylene Blue in a flask. It turns colorless on standing; press [T] to swirl/oxygenate and snap it back to deep sapphire blue!',
        arSteps: [
          { text: 'Pour D-Glucose into a flask', targetReagent: 'Glucose' },
          { text: 'Add Sodium Hydroxide (NaOH)', targetReagent: 'NaOH' },
          { text: 'Add Methylene Blue Indicator & swirl [T]!', targetReagent: 'MethyleneBlue' }
        ]
      },
      {
        id: 'fehling',
        title: 'Fehling Reducing Sugar Test (Brick-Red Cu₂O)',
        equation: 'R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O(s)↓ + 3 H₂O',
        steps: 'Mix D-Glucose with Fehling Solution A+B and warm >45 °C on the Hotplate or Bunsen Burner to precipitate brick-red Cu₂O!',
        arSteps: [
          { text: 'Dispense D-Glucose into a beaker', targetReagent: 'Glucose' },
          { text: 'Add Fehling Solution A+B', targetReagent: 'FehlingA' },
          { text: 'Heat on Hotplate or Bunsen Burner (>45 °C)', targetEquip: 'hotplate' }
        ]
      }
    ]
  },
  {
    category: 'Energetic & Dramatic Demos (Fume Hood)',
    items: [
      {
        id: 'thermite',
        title: 'Thermite Crucible Ignition (Fe₂O₃ + Al + Mg)',
        equation: 'Fe₂O₃(s) + 2 Al(s) —[Mg Fuse, Δ]→ 2 Fe(l) + Al₂O₃ + Spark Shower',
        steps: 'Add Iron(III) Oxide (Fe₂O₃) + Aluminium Powder + Magnesium Ribbon into a Porcelain Crucible, place on the Bunsen Ring Stand, and ignite [E] for an incandescent spark shower!',
        arSteps: [
          { text: 'Pick up a Porcelain Crucible or Hood beaker', targetKind: 'vessel' },
          { text: 'Add Iron(III) Oxide (Fe₂O₃)', targetReagent: 'Fe2O3' },
          { text: 'Add Aluminium Powder (Al) & Magnesium Ribbon (Mg)', targetReagent: 'AlPowder' },
          { text: 'Place on Bunsen Ring Stand & ignite [E]!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'alkali_k',
        title: 'Potassium Metal + Water Lilac Explosion',
        equation: '2 K(s) + 2 H₂O(l) → 2 KOH(aq) + H₂(g)↑ + Lilac Fireball',
        steps: 'Engage Fume Hood fan [E]! Fill a 500 mL beaker with DI Water + Phenolphthalein, then drop Potassium Metal (K) for an instant lilac spark burst and magenta KOH!',
        arSteps: [
          { text: 'Turn ON a Fume Hood exhaust fan [E]', targetEquip: 'fumehood' },
          { text: 'Pour Deionized Water (H₂O) into a Hood beaker', targetReagent: 'H2O' },
          { text: 'Drop Potassium Metal (K) for lilac ignition!', targetReagent: 'KMetal' }
        ]
      },
      {
        id: 'kmno4_glycerin',
        title: 'KMnO₄ + Glycerol Spontaneous Flame',
        equation: '14 KMnO₄(s) + 4 C₃H₅(OH)₃ → 7 K₂CO₃ + 7 Mn₂O₃ + Steam + Fire',
        steps: 'Place solid KMnO₄ Crystals in a Fume Hood crucible/beaker and pour Glycerol to trigger spontaneous roaring flames & steam!',
        arSteps: [
          { text: 'Add KMnO₄ Solid Crystals into a crucible or beaker', targetReagent: 'KMnO4Solid' },
          { text: 'Pour Glycerol onto the crystals!', targetReagent: 'Glycerin' }
        ]
      },
      {
        id: 'al_iodine',
        title: 'Aluminium + Iodine Violet Vapor Eruption',
        equation: '2 Al(s) + 3 I₂(s) —[H₂O cat.]→ 2 AlI₃ + Purple I₂ Plume + Sparks',
        steps: 'Combine Aluminium Powder + Iodine Crystals in a Hood beaker, then add DI Water as catalyst to unleash billowing purple iodine vapor and sparks!',
        arSteps: [
          { text: 'Add Aluminium Powder (Al) into a Hood beaker', targetReagent: 'AlPowder' },
          { text: 'Add Iodine Crystals (I₂)', targetReagent: 'IodineSolid' },
          { text: 'Add Deionized Water (H₂O) to trigger purple vapor!', targetReagent: 'H2O' }
        ]
      },
      {
        id: 'smoke_bomb',
        title: 'Saltpeter + Sugar Smoke Plume (KNO₃)',
        equation: 'KNO₃(s) + C₁₂H₂₂O₁₁(s) —[Δ]→ K₂CO₃ + N₂↑ + Dense White Smoke',
        steps: 'Combine Potassium Nitrate (KNO₃) + Sucrose in a crucible/beaker and heat on the Bunsen Burner (>75 °C) for a massive billowing white smoke cloud!',
        arSteps: [
          { text: 'Add Potassium Nitrate KNO₃(s) to a vessel', targetReagent: 'KNO3Solid' },
          { text: 'Add Sucrose Crystals', targetReagent: 'Sucrose' },
          { text: 'Heat on Bunsen Ring Stand [E]!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'elephant_toothpaste',
        title: 'Catalytic Oxygen Foam ("Elephant Toothpaste")',
        equation: '2 H₂O₂(30%) —[I⁻ / MnO₂]→ 2 H₂O + O₂(g)↑ + Overflowing Foam',
        steps: 'Pour 30% Hydrogen Peroxide into a 500 mL beaker or tall cylinder and add MnO₂ or KI catalyst for an overflowing oxygen foam column!',
        arSteps: [
          { text: 'Pour 30% Hydrogen Peroxide (H₂O₂) into a large vessel', targetReagent: 'H2O2' },
          { text: 'Add MnO₂ or KI catalyst for foam eruption!', targetReagent: 'MnO2' }
        ]
      },
      {
        id: 'volcano',
        title: 'Ammonium Dichromate Chemical Volcano',
        equation: '(NH₄)₂Cr₂O₇(s) —[Δ]→ Cr₂O₃(s) (Green Ash) + N₂↑ + Sparks',
        steps: 'Put Ammonium Dichromate in a vessel on the Bunsen Ring Stand and ignite [E] to erupt incandescent sparks and green Cr₂O₃ ash!',
        arSteps: [
          { text: 'Add Ammonium Dichromate (NH₄)₂Cr₂O₇ to a vessel', targetReagent: 'NH4Cr2O7' },
          { text: 'Heat on Bunsen Ring Stand [E]!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'black_powder',
        title: 'Classic Black Powder Deflagration',
        equation: '2 KNO₃ + S + 3 C —[Δ]→ K₂S + N₂↑ + 3 CO₂↑ + Flash & Smoke',
        steps: 'Mix Potassium Nitrate (KNO₃) + Sulfur Powder + Charcoal inside a Fume Hood Crucible, place on the Bunsen Ring Stand, and ignite [E]!',
        arSteps: [
          { text: 'Add Potassium Nitrate KNO₃(s) into a Crucible', targetReagent: 'KNO3Solid' },
          { text: 'Add Charcoal (C) & Sulfur Powder (S₈)', targetReagent: 'Charcoal' },
          { text: 'Place Crucible on Bunsen Ring Stand & ignite [E]!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'luminol_glow',
        title: 'Luminol Electric-Blue Chemiluminescence',
        equation: 'Luminol + H₂O₂ —[Cu²⁺ / Fe³⁺]→ 3-APA* → hν (425 nm Blue Glow)',
        steps: 'Mix Luminol Reagent + 30% Hydrogen Peroxide (H₂O₂) + a splash of CuSO₄ or FeCl₃ catalyst to watch the solution emit brilliant cold blue chemiluminescence!',
        arSteps: [
          { text: 'Dispense Luminol Reagent into a flask', targetReagent: 'Luminol' },
          { text: 'Add 30% Hydrogen Peroxide (H₂O₂)', targetReagent: 'H2O2' },
          { text: 'Add Copper(II) Sulfate (CuSO₄) catalyst for blue glow!', targetReagent: 'CuSO4' }
        ]
      },
      {
        id: 'carbon_snake',
        title: 'Dehydration Carbon Serpent (Sucrose + H₂SO₄)',
        equation: 'C₁₂H₂₂O₁₁(s) + H₂SO₄ → 12 C(s) (Expanding Column) + 11 H₂O(g)↑',
        steps: 'Add Sucrose Crystals to a beaker in the Fume Hood and pour Sulfuric Acid (H₂SO₄) to grow a steaming black carbon foam column!',
        arSteps: [
          { text: 'Add Sucrose Crystals to a Hood beaker', targetReagent: 'Sucrose' },
          { text: 'Pour Sulfuric Acid (H₂SO₄) to erupt carbon foam!', targetReagent: 'H2SO4' }
        ]
      },
      {
        id: 'iodine_clock',
        title: 'Delayed Iodine Clock Oscillation Snap',
        equation: 'H₂O₂ + 2 I⁻ + 2 H⁺ —[S₂O₃²⁻ + Starch]→ Sudden I₃⁻–Starch Blue-Black',
        steps: 'Combine H₂SO₄ + KI + Na₂S₂O₃ + Starch + H₂O₂ in a beaker. Watch the clear solution hold steady for 3 seconds before snapping jet-black!',
        arSteps: [
          { text: 'Dispense Potassium Iodide (KI) into a beaker', targetReagent: 'KI' },
          { text: 'Add Sodium Thiosulfate (Na₂S₂O₃) & Starch', targetReagent: 'Na2S2O3' },
          { text: 'Add Sulfuric Acid (H₂SO₄) & 30% H₂O₂ to start clock!', targetReagent: 'H2O2' }
        ]
      },
      {
        id: 'nh4cl_smoke',
        title: 'Ghost Smoke Cloud (HCl + NH₄OH)',
        equation: 'HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol Cloud',
        steps: 'Pour Hydrochloric Acid (HCl) into a 500 mL beaker, then add Aqueous Ammonia (NH₄OH) to unleash thick white ammonium chloride fog!',
        arSteps: [
          { text: 'Dispense Hydrochloric Acid (HCl) into a beaker', targetReagent: 'HCl' },
          { text: 'Add Aqueous Ammonia (NH₄OH) for white cloud!', targetReagent: 'NH3' }
        ]
      },
      {
        id: 'green_fire',
        title: 'Emerald Copper-Alcohol Fire Beaker',
        equation: 'C₂H₅OH + CuCl₂ + O₂ —[Δ >62 °C]→ Emerald Green Spectral Flame',
        steps: 'Mix Absolute Ethanol + Copper(II) Chloride (CuCl₂) in a beaker or crucible and heat on the Bunsen Burner or Hotplate for an intense green fire!',
        arSteps: [
          { text: 'Pour Absolute Ethanol (C₂H₅OH) into a vessel', targetReagent: 'Ethanol' },
          { text: 'Add Copper(II) Chloride (CuCl₂) for copper ions', targetReagent: 'CuCl2' },
          { text: 'Heat on Bunsen Burner or Hotplate [E] to ignite!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'crimson_fire',
        title: 'Strontium Crimson Fire Beaker',
        equation: 'C₂H₅OH + SrCl₂ + O₂ —[Δ >62 °C]→ Deep Ruby Crimson Flame',
        steps: 'Mix Absolute Ethanol + Strontium Chloride (SrCl₂) in a vessel and heat on the Bunsen Burner to burn with dazzling scarlet fireworks color!',
        arSteps: [
          { text: 'Pour Absolute Ethanol (C₂H₅OH) into a vessel', targetReagent: 'Ethanol' },
          { text: 'Add Strontium Chloride (SrCl₂)', targetReagent: 'SrCl2' },
          { text: 'Heat on Bunsen Burner [E] to ignite crimson fire!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'zn_sulfur',
        title: 'Zinc–Sulfur Rocket Propellant Flash',
        equation: 'Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flare',
        steps: 'Add Zinc Granules + Sulfur Powder to the Porcelain Crucible inside the Fume Hood, then ignite on the Bunsen Burner!',
        arSteps: [
          { text: 'Add Zinc Metal Granules (Zn) into the Crucible', targetReagent: 'ZnGranules' },
          { text: 'Add Sulfur Powder (S₈) into the same Crucible', targetReagent: 'Sulfur' },
          { text: 'Heat on Bunsen Burner [E] to trigger rocket flash!', targetEquip: 'bunsen' }
        ]
      },
      {
        id: 'mg_steam',
        title: 'Magnesium + Superheated Steam Ignition',
        equation: 'Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV White Flash',
        steps: 'Place Magnesium Ribbon + Deionized Water in a beaker and heat above 88 °C on the Bunsen Burner or Hotplate for an intense white flash!',
        arSteps: [
          { text: 'Pour Deionized Water (H₂O) into a beaker', targetReagent: 'H2O' },
          { text: 'Add Magnesium Ribbon (Mg)', targetReagent: 'MgRibbon' },
          { text: 'Heat >88 °C on Bunsen Burner [E] to ignite!', targetEquip: 'bunsen' }
        ]
      }
    ]
  }
];

export const MYSTERY_SALTS = [
  { id: 'ms_fecl3', label: 'Mystery Sample α', reagentId: 'FeCl3', cation: 'Fe³⁺', anion: 'Cl⁻', hint: 'Test with KSCN (Blood-Red), K₄[Fe(CN)₆] (Prussian Blue), and AgNO₃ (White AgCl↓).' },
  { id: 'ms_cuso4', label: 'Mystery Sample β', reagentId: 'CuSO4', cation: 'Cu²⁺', anion: 'SO₄²⁻', hint: 'Test with NH₄OH (Sapphire Complex), BaCl₂ (White BaSO₄↓), and Bunsen Flame (Emerald Green).' },
  { id: 'ms_pbno3', label: 'Mystery Sample γ', reagentId: 'PbNO3', cation: 'Pb²⁺', anion: 'NO₃⁻', hint: 'Test with KI (Golden Rain PbI₂↓), K₂CrO₄ (Chrome Yellow), and Na₂S (Black PbS↓).' },
  { id: 'ms_baCl2', label: 'Mystery Sample δ', reagentId: 'BaCl2', cation: 'Ba²⁺', anion: 'Cl⁻', hint: 'Test with CuSO₄/H₂SO₄ (White BaSO₄↓), AgNO₃ (AgCl↓), and Flame Loop (Apple Green).' },
  { id: 'ms_cocl2', label: 'Mystery Sample ε', reagentId: 'CoCl2', cation: 'Co²⁺', anion: 'Cl⁻', hint: 'Add conc. HCl to shift Pink → Deep Blue [CoCl₄]²⁻, and test Cl⁻ with AgNO₃.' },
  { id: 'ms_na2co3', label: 'Mystery Sample ζ', reagentId: 'Na2CO3', cation: 'Na⁺', anion: 'CO₃²⁻', hint: 'Test with HCl (CO₂↑ effervescence), Limewater (Milky CaCO₃↓), and Flame Loop (Golden Yellow).' }
];

export const ACHIEVEMENTS = [
  { id: 'ar_visor', title: 'Augmented Chemist', desc: 'Equip the Northwind AI Smart Glasses', xp: 50 },
  { id: 'first_flame', title: 'Ignition Sequence', desc: 'Ignite a Bunsen Burner', xp: 40 },
  { id: 'precision_mass', title: 'Milligram Precision', desc: 'Weigh a vessel on the Analytical Balance', xp: 50 },
  { id: 'titration_pro', title: 'Endpoint Maestro', desc: 'Reach the Phenolphthalein magenta endpoint', xp: 100 },
  { id: 'golden_rain', title: 'Alchemist’s Gold', desc: 'Precipitate Golden Rain PbI₂ crystals', xp: 90 },
  { id: 'jee_fe3', title: 'JEE Analyst', desc: 'Confirm Fe³⁺ with blood-red [Fe(SCN)]²⁺', xp: 80 },
  { id: 'cr_butterfly', title: 'Blue Butterfly', desc: 'Synthesize deep-blue Chromium Pentoxide CrO₅', xp: 110 },
  { id: 'chameleon_master', title: 'Chameleon Chemist', desc: 'Observe KMnO₄ step through multiple colors', xp: 100 },
  { id: 'flame_spec', title: 'Spectrum Hunter', desc: 'Perform an atomic emission Flame Test', xp: 75 },
  { id: 'silver_mirror', title: 'Silver Mirror Artisan', desc: 'Reduce Tollens Reagent to metallic Ag↓', xp: 110 },
  { id: 'spectro_scan', title: 'Beer–Lambert Explorer', desc: 'Scan a sample on the UV-Vis Spectrophotometer', xp: 80 },
  { id: 'centrifuge_spin', title: '6,000 RPM', desc: 'Separate a precipitate in the Centrifuge', xp: 70 },
  { id: 'thermite_forge', title: 'Thermite Forge', desc: 'Ignite a high-temperature Thermite reaction', xp: 150 },
  { id: 'energetic_blast', title: 'Thermochemical Daredevil', desc: 'Trigger an energetic flash or smoke plume', xp: 120 },
  { id: 'mystery_solver', title: 'Unknown Salt Detective', desc: 'Correctly identify a Mystery JEE Salt', xp: 140 },
  { id: 'journal_author', title: 'Lab Chronicler', desc: 'Save an observation in your Lab Journal', xp: 60 }
];
