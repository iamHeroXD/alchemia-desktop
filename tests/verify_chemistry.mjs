import { ChemicalMixture } from '../src/chemistry/engine.js';
import { REAGENTS, REACTION_CATALOG } from '../src/chemistry/reagents.js';

function assert(cond, msg) {
  if (!cond) {
    console.error('ASSERTION FAILED:', msg);
    process.exit(1);
  }
}

const logs = [];
const onRxn = (msg) => logs.push(msg);

assert(Object.keys(REAGENTS).length >= 74, `Expected >=74 reagents, got ${Object.keys(REAGENTS).length}`);
for (const key of ['Luminol', 'Sulfur', 'Charcoal', 'CaMetal']) {
  assert(Boolean(REAGENTS[key]), `Expected reagent ${key}`);
}
assert(REACTION_CATALOG.length >= 50, `Expected >=50 catalog entries, got ${REACTION_CATALOG.length}`);

// 1. Acid-Base Titration + Phenolphthalein
const flask = new ChemicalMixture(124.8, 250);
flask.addReagent('HCl', 20, 22, onRxn);
flask.addReagent('Phenolphthalein', 2, 22, onRxn);
assert(flask.pH < 2.0, `Expected acidic pH < 2, got ${flask.pH}`);
flask.addReagent('NaOH', 40, 22, onRxn);
assert(flask.pH > 8.2, `Expected basic pH > 8.2, got ${flask.pH}`);

// 2. JEE Fe3+ Blood-Red Thiocyanate + Phenol Violet
const feTube = new ChemicalMixture(24.1, 25);
feTube.addReagent('FeCl3', 5, 22, onRxn);
feTube.addReagent('KSCN', 5, 22, onRxn);
assert(feTube.has('FeSCNComplex', 1), 'Expected FeSCNComplex');

const phTube = new ChemicalMixture(24.1, 25);
phTube.addReagent('Phenol', 5, 22, onRxn);
phTube.addReagent('FeCl3', 5, 22, onRxn);
assert(phTube.has('PhenolFeViolet', 1), 'Expected PhenolFeViolet');

// 3. CrO5 Butterfly Blue
const crBeaker = new ChemicalMixture(112.4, 250);
crBeaker.addReagent('K2Cr2O7', 10, 22, onRxn);
crBeaker.addReagent('H2SO4', 10, 22, onRxn);
crBeaker.addReagent('H2O2', 10, 22, onRxn);
assert(crBeaker.has('CrO5Blue', 1), 'Expected CrO5Blue complex');

// 4. Tollens Silver Mirror on heating
const tollens = new ChemicalMixture(112.4, 250);
tollens.addReagent('Tollens', 15, 22, onRxn);
tollens.addReagent('Glucose', 15, 22, onRxn);
tollens.step(5.0, 600, 0, onRxn);
assert(tollens.silverMirror > 0.5, 'Expected silverMirror coating');

// 5. Potassium + Water explosion + VFX
const kBeaker = new ChemicalMixture(176.2, 500);
kBeaker.addReagent('H2O', 100, 22, onRxn);
kBeaker.addReagent('KMetal', 5, 22, onRxn);
assert(kBeaker.flashTimer > 1.5, 'Expected lilac fireball flash');
assert(kBeaker.pendingVfx.some((v) => v.kind === 'explosion' || v.kind === 'sparks'), 'Expected potassium explosion emitter');

// 6. Thermite Crucible Ignition
const thermite = new ChemicalMixture(42.5, 50);
thermite.addReagent('Fe2O3', 5, 22, onRxn);
thermite.addReagent('AlPowder', 5, 22, onRxn);
thermite.step(10.0, 750, 0, onRxn);
assert(thermite.flashTimer > 2.0, 'Expected Thermite flash');
assert(thermite.pendingVfx.some((v) => v.kind === 'thermite' || v.kind === 'shockwave'), 'Expected Thermite reaction emitter');

// 7. Chemical Chameleon & Blue Bottle
const cham = new ChemicalMixture(112.4, 250);
cham.addReagent('Glucose', 10, 22, onRxn);
cham.addReagent('NaOH', 10, 22, onRxn);
cham.addReagent('KMnO4', 10, 22, onRxn);
assert(cham.chameleonTimer > 5.0, 'Expected Chemical Chameleon timer');

// 8. Luminol Chemiluminescence
const lumBeaker = new ChemicalMixture(112.4, 250);
lumBeaker.addReagent('H2O2', 10, 22, onRxn);
lumBeaker.addReagent('Luminol', 10, 22, onRxn);
lumBeaker.addReagent('CuSO4', 5, 22, onRxn);
assert(lumBeaker.has('LuminolGlow', 1), 'Expected LuminolGlow complex');

// 9. Calcium + Water Effervescence
const caLogsBefore = logs.length;
const caBeaker = new ChemicalMixture(112.4, 250);
caBeaker.addReagent('H2O', 50, 22, onRxn);
caBeaker.addReagent('CaMetal', 5, 22, onRxn);
assert(logs.length > caLogsBefore && caBeaker.pH > 10.0, 'Expected Ca + H2O alkaline reaction');

// 10. Carbon Serpent (Sucrose + H2SO4)
const snakeLogsBefore = logs.length;
const snakeBeaker = new ChemicalMixture(112.4, 250);
snakeBeaker.addReagent('Sucrose', 15, 22, onRxn);
snakeBeaker.addReagent('H2SO4', 15, 22, onRxn);
snakeBeaker.step(3.0, 45, 0, onRxn);
assert(logs.length > snakeLogsBefore, 'Expected Carbon Serpent reaction');

// 11. Black Powder Deflagration on heating
const bpCrucible = new ChemicalMixture(42.5, 50);
bpCrucible.addReagent('KNO3Solid', 8, 22, onRxn);
bpCrucible.addReagent('Charcoal', 4, 22, onRxn);
bpCrucible.addReagent('Sulfur', 4, 22, onRxn);
bpCrucible.step(5.0, 750, 0, onRxn);
assert(bpCrucible.flashTimer > 0.5, 'Expected Black Powder flash');

// 12. Delayed Iodine Clock Reaction
const clkBeaker = new ChemicalMixture(112.4, 250);
clkBeaker.addReagent('H2SO4', 10, 22, onRxn);
clkBeaker.addReagent('KI', 10, 22, onRxn);
clkBeaker.addReagent('Na2S2O3', 5, 22, onRxn);
clkBeaker.addReagent('Starch', 2, 22, onRxn);
clkBeaker.addReagent('H2O2', 10, 22, onRxn);
assert(clkBeaker.iodineClockTimer > 1.0, 'Expected Iodine Clock countdown timer');
clkBeaker.step(3.5, 0, 0, onRxn);
assert(clkBeaker.has('Iodine', 2), 'Expected sudden Iodine Clock snap');

// 13. Copper + Silver Nitrate Displacement
const agBeaker = new ChemicalMixture(112.4, 250);
agBeaker.addReagent('AgNO3', 20, 22, onRxn);
agBeaker.addReagent('CuTurnings', 4, 22, onRxn);
assert(agBeaker.precipitates.some((p) => p.formula === 'Ag(s)'), 'Expected Silver Tree crystals');

// 14. Cryogenic Peltier Chiller Cooling
const cryoTube = new ChemicalMixture(112.4, 250);
cryoTube.addReagent('H2O', 30, 50, onRxn);
cryoTube.step(6.0, -460, 0, onRxn);
assert(cryoTube.temperature < 15.0, `Expected cooling below 15 C, got ${cryoTube.temperature}`);

// 15. Ghost Smoke Cloud (HCl + NH3)
const smokeFlask = new ChemicalMixture(112.4, 250);
smokeFlask.addReagent('HCl', 15, 22, onRxn);
smokeFlask.addReagent('NH3', 15, 22, onRxn);
assert(smokeFlask.precipitates.some((p) => p.formula === 'NH₄Cl'), 'Expected NH4Cl smoke precipitate');

// 16. Fake Blood Vanishing (FeSCN + Oxalic Acid)
const bloodTube = new ChemicalMixture(24.1, 25);
bloodTube.addReagent('FeCl3', 5, 22, onRxn);
bloodTube.addReagent('KSCN', 5, 22, onRxn);
assert(bloodTube.has('FeSCNComplex', 1), 'Expected FeSCNComplex');
bloodTube.addReagent('H2C2O4', 10, 22, onRxn);
assert(!bloodTube.has('FeSCNComplex', 0.5), 'Expected oxalate masking of FeSCNComplex');

// 17. Emerald Copper-Alcohol Fire Beaker
const fireBeaker = new ChemicalMixture(112.4, 250);
fireBeaker.addReagent('Ethanol', 25, 22, onRxn);
fireBeaker.addReagent('CuCl2', 5, 22, onRxn);
fireBeaker.step(8.0, 520, 0, onRxn);
assert(fireBeaker.flashTimer > 2.0, 'Expected Emerald Copper Fire flame');

// 18. Zinc + Sulfur Rocket Flash
const znCrucible = new ChemicalMixture(42.5, 50);
znCrucible.addReagent('ZnGranules', 5, 22, onRxn);
znCrucible.addReagent('Sulfur', 5, 22, onRxn);
znCrucible.step(5.0, 750, 0, onRxn);
assert(znCrucible.flashTimer > 2.0, 'Expected Zn + S emerald rocket flash');

// 19. Magnesium + Boiling Steam UV Ignition
const mgSteam = new ChemicalMixture(112.4, 250);
mgSteam.addReagent('H2O', 25, 22, onRxn);
mgSteam.addReagent('MgRibbon', 4, 22, onRxn);
mgSteam.step(12.0, 750, 0, onRxn);
assert(mgSteam.flashTimer > 1.5, 'Expected Mg + Steam blinding flash');

// 20. KMnO4 + FeSO4 Acidic Permanganometry
const redoxFlask = new ChemicalMixture(124.8, 250);
redoxFlask.addReagent('FeSO4', 20, 22, onRxn);
redoxFlask.addReagent('H2SO4', 10, 22, onRxn);
redoxFlask.addReagent('KMnO4', 10, 22, onRxn);
assert((redoxFlask.components.KMnO4 || 0) < 9.5, 'Expected KMnO4 reduction by Fe2+');

// 21. JEE Nitrate Brown Ring Test
const ringTube = new ChemicalMixture(24.1, 25);
ringTube.addReagent('PbNO3', 5, 22, onRxn);
ringTube.addReagent('FeSO4', 6, 22, onRxn);
ringTube.addReagent('H2SO4', 6, 22, onRxn);
assert(ringTube.has('BrownRingComplex', 1), 'Expected BrownRingComplex for NO3-');

console.log(`All checks passed! Reagents: ${Object.keys(REAGENTS).length}, Encyclopedia: ${REACTION_CATALOG.length}, Reactions triggered: ${logs.length}`);
