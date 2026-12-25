import * as THREE from 'three';
import { playWeaponGunshot } from '../audio/weapon-sfx.js';

const MUZZLE_Y = {
  ar: 0.055,
  ak47: 0.056,
  scar: 0.058,
  smg: 0.052,
  sr: 0.075,
  awm: 0.078,
  dmr: 0.07,
  lmg: 0.06,
  pistol: 0.068,
  sg: 0.065,
};

const MATERIALS = {
  steel: new THREE.MeshStandardMaterial({ color: 0x3b424c, metalness: 0.82, roughness: 0.32 }),
  park: new THREE.MeshStandardMaterial({ color: 0x1e232a, metalness: 0.65, roughness: 0.48 }),
  poly: new THREE.MeshStandardMaterial({ color: 0x22262b, metalness: 0.12, roughness: 0.72 }),
  fde: new THREE.MeshStandardMaterial({ color: 0x8d7b5e, metalness: 0.14, roughness: 0.68 }),
  olive: new THREE.MeshStandardMaterial({ color: 0x4b5d3b, metalness: 0.14, roughness: 0.62 }),
  tan: new THREE.MeshStandardMaterial({ color: 0xa69374, metalness: 0.12, roughness: 0.7 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x6e4326, metalness: 0.06, roughness: 0.62 }),
  red: new THREE.MeshStandardMaterial({ color: 0xa82a24, metalness: 0.15, roughness: 0.55 }),
  lens: new THREE.MeshStandardMaterial({ color: 0x2c6e91, metalness: 0.9, roughness: 0.1 }),
};

function addBox(list, w, h, d, x, y, z, rx = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  list.push(g);
}

function addCylZ(list, rTop, rBot, len, x, y, z, seg = 18) {
  const g = new THREE.CylinderGeometry(rTop, rBot, len, seg);
  g.rotateX(Math.PI / 2);
  g.translate(x, y, z);
  list.push(g);
}

function addCylY(list, r, len, x, y, z, seg = 14) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.translate(x, y, z);
  list.push(g);
}

export function buildWeaponGroup(id) {
  const steel = [];
  const body = [];
  const wood = [];
  const park = [];
  const accent = [];
  let muzzleZ = -0.6;

  if (id === 'ar') {
    addBox(steel, 0.05, 0.075, 0.27, 0, 0.055, -0.07);
    addBox(steel, 0.052, 0.012, 0.36, 0, 0.099, -0.16);
    for (let d = 0; d < 14; d++) addBox(steel, 0.054, 0.006, 0.01, 0, 0.107, -0.01 - d * 0.025);
    addBox(body, 0.052, 0.078, 0.27, 0, 0.054, -0.34);
    for (let d = 0; d < 6; d++) addBox(steel, 0.056, 0.014, 0.022, 0, 0.052, -0.24 - d * 0.04);
    addCylZ(steel, 0.0095, 0.0095, 0.26, 0, 0.055, -0.58);
    addCylZ(steel, 0.017, 0.015, 0.06, 0, 0.055, -0.72);
    addBox(steel, 0.012, 0.05, 0.016, 0, 0.09, -0.6);
    addBox(steel, 0.03, 0.035, 0.03, 0, 0.122, 0);
    addBox(body, 0.036, 0.11, 0.045, 0, -0.036, 0.016, -0.3);
    addBox(steel, 0.028, 0.17, 0.058, 0, -0.065, -0.125, 0.22);
    addBox(steel, 0.012, 0.02, 0.07, 0.03, 0.06, -0.08);
    addCylZ(steel, 0.016, 0.016, 0.2, 0, 0.06, 0.16);
    addBox(body, 0.042, 0.11, 0.17, 0, 0.035, 0.26);
    addBox(body, 0.046, 0.13, 0.025, 0, 0.03, 0.355);
    addBox(body, 0.02, 0.03, 0.05, 0, 0, -0.03);
    addBox(park, 0.028, 0.09, 0.056, 0, -0.188, -0.162, 0.42);
    addBox(park, 0.03, 0.012, 0.06, 0, -0.233, -0.182, 0.42);
    addBox(park, 0.02, 0.014, 0.05, 0, 0.099, 0.04);
    addBox(park, 0.05, 0.01, 0.012, 0, 0.099, 0.06);
    addCylZ(park, 0.007, 0.007, 0.02, 0.03, 0.075, 0.02);
    addBox(park, 0.004, 0.02, 0.03, -0.027, 0.045, -0.02);
    addBox(steel, 0.034, 0.03, 0.016, 0, 0.107, 0.05);
    addBox(steel, 0.012, 0.012, 0.012, 0, 0.128, 0.05);
    for (let d = 0; d < 5; d++) addBox(park, 0.058, 0.01, 0.018, 0, 0.066, -0.245 - d * 0.045);
    addBox(park, 0.012, 0.012, 0.2, 0, 0.02, -0.33);
    addCylZ(park, 0.013, 0.013, 0.03, 0, 0.055, -0.47);
    addBox(park, 0.016, 0.03, 0.02, 0, 0.075, -0.47);
    addBox(park, 0.01, 0.03, 0.012, 0.027, 0.045, 0.24);
    muzzleZ = -0.75;
  } else if (id === 'ak47') {
    // Classic AK-47: blued steel receiver, walnut wood stock/handguard/grip, curved 7.62 banana mag, gas tube & slant brake
    addBox(steel, 0.048, 0.072, 0.28, 0, 0.056, -0.06);
    addBox(steel, 0.044, 0.014, 0.26, 0, 0.096, -0.06);
    addBox(wood, 0.046, 0.042, 0.2, 0, 0.042, -0.31);
    addBox(wood, 0.04, 0.026, 0.18, 0, 0.076, -0.31);
    addCylZ(steel, 0.011, 0.011, 0.34, 0, 0.056, -0.56);
    addCylZ(park, 0.012, 0.012, 0.22, 0, 0.084, -0.33);
    addCylZ(park, 0.014, 0.014, 0.045, 0, 0.056, -0.74);
    addBox(steel, 0.012, 0.052, 0.016, 0, 0.09, -0.69);
    addBox(steel, 0.016, 0.024, 0.02, 0, 0.095, -0.42);
    addBox(wood, 0.034, 0.108, 0.044, 0, -0.036, 0.02, -0.28);
    // Iconic curved banana magazine
    addBox(park, 0.028, 0.125, 0.058, 0, -0.045, -0.125, 0.22);
    addBox(park, 0.028, 0.11, 0.056, 0, -0.152, -0.168, 0.46);
    addBox(park, 0.03, 0.012, 0.058, 0, -0.206, -0.192, 0.46);
    // Sloped walnut buttstock
    addBox(wood, 0.04, 0.082, 0.26, 0, 0.018, 0.21, 0.16);
    addBox(park, 0.042, 0.108, 0.02, 0, 0.002, 0.345);
    addBox(park, 0.016, 0.028, 0.045, 0, -0.002, -0.03);
    addBox(park, 0.012, 0.014, 0.055, 0.03, 0.068, -0.04);
    addCylZ(park, 0.006, 0.006, 0.026, 0.04, 0.068, -0.05);
    muzzleZ = -0.77;
  } else if (id === 'scar') {
    // FN SCAR-L: monolithic Tan/FDE upper receiver, full top Picatinny rail, UGG-boot folding stock & cheek riser
    addBox(body, 0.056, 0.082, 0.48, 0, 0.058, -0.2);
    addBox(steel, 0.052, 0.012, 0.48, 0, 0.104, -0.2);
    for (let d = 0; d < 16; d++) addBox(steel, 0.054, 0.006, 0.01, 0, 0.112, 0.01 - d * 0.028);
    addBox(body, 0.052, 0.042, 0.2, 0, 0.02, -0.06);
    addBox(park, 0.036, 0.108, 0.044, 0, -0.038, 0.018, -0.28);
    addBox(body, 0.03, 0.175, 0.058, 0, -0.07, -0.125, 0.2);
    addBox(park, 0.032, 0.014, 0.062, 0, -0.155, -0.145, 0.2);
    addCylZ(steel, 0.011, 0.011, 0.24, 0, 0.058, -0.56);
    addCylZ(park, 0.018, 0.016, 0.065, 0, 0.058, -0.7);
    addBox(steel, 0.014, 0.045, 0.018, 0, 0.09, -0.46);
    addBox(steel, 0.014, 0.032, 0.018, 0, 0.122, 0.02);
    addBox(park, 0.012, 0.016, 0.06, 0.032, 0.072, -0.12);
    addCylZ(park, 0.007, 0.007, 0.032, 0.042, 0.072, -0.13);
    // Iconic SCAR folding "UGG boot" stock + adjustable cheek piece
    addBox(body, 0.048, 0.075, 0.21, 0, 0.048, 0.16);
    addBox(body, 0.044, 0.045, 0.12, 0, 0.085, 0.17);
    addBox(body, 0.05, 0.125, 0.09, 0, 0.02, 0.29);
    addBox(park, 0.052, 0.13, 0.022, 0, 0.02, 0.345);
    addBox(park, 0.02, 0.03, 0.05, 0, 0, -0.03);
    for (let d = 0; d < 6; d++) addBox(park, 0.06, 0.01, 0.016, 0, 0.056, -0.22 - d * 0.042);
    addBox(park, 0.014, 0.012, 0.22, 0, 0.016, -0.32);
    muzzleZ = -0.74;
  } else if (id === 'smg') {
    addBox(steel, 0.048, 0.07, 0.3, 0, 0.05, -0.1);
    addBox(steel, 0.05, 0.01, 0.26, 0, 0.09, -0.1);
    for (let d = 0; d < 9; d++) addBox(steel, 0.052, 0.006, 0.01, 0, 0.097, -d * 0.026);
    addBox(body, 0.05, 0.05, 0.12, 0, 0.04, -0.3);
    addCylZ(steel, 0.02, 0.02, 0.16, 0, 0.052, -0.43);
    addCylZ(steel, 0.012, 0.012, 0.03, 0, 0.052, -0.52);
    addBox(body, 0.034, 0.105, 0.042, 0, -0.036, 0.016, -0.25);
    addBox(steel, 0.026, 0.2, 0.04, 0, -0.085, -0.13);
    addBox(steel, 0.012, 0.012, 0.24, 0.018, 0.07, 0.17);
    addBox(steel, 0.012, 0.012, 0.24, -0.018, 0.07, 0.17);
    addBox(body, 0.05, 0.1, 0.02, 0, 0.045, 0.29);
    addBox(steel, 0.024, 0.03, 0.024, 0, 0.11, 0.02);
    addBox(steel, 0.008, 0.03, 0.01, 0, 0.11, -0.2);
    addBox(park, 0.03, 0.012, 0.05, 0, -0.19, -0.13);
    addBox(park, 0.012, 0.014, 0.04, 0.03, 0.065, -0.16);
    addCylZ(park, 0.006, 0.006, 0.03, 0.04, 0.065, -0.17);
    for (let d = 0; d < 4; d++) addCylZ(park, 0.0215, 0.0215, 0.012, 0, 0.052, -0.37 - d * 0.03);
    muzzleZ = -0.54;
  } else if (id === 'sr') {
    addBox(wood, 0.05, 0.065, 0.5, 0, 0.03, -0.18);
    addBox(wood, 0.046, 0.1, 0.3, 0, 0, 0.2, 0.12);
    addBox(wood, 0.048, 0.13, 0.05, 0, -0.02, 0.36);
    addBox(wood, 0.04, 0.03, 0.14, 0, 0.062, 0.2, 0.12);
    addCylZ(steel, 0.02, 0.02, 0.26, 0, 0.075, -0.06);
    addCylZ(steel, 0.012, 0.015, 0.62, 0, 0.075, -0.5);
    addCylZ(steel, 0.02, 0.02, 0.07, 0, 0.075, -0.84, 8);
    addBox(steel, 0.01, 0.01, 0.05, 0.04, 0.07, 0.04);
    const knob = new THREE.SphereGeometry(0.013, 10, 8);
    knob.translate(0.07, 0.06, 0.04);
    steel.push(knob);
    addBox(steel, 0.035, 0.008, 0.01, 0.052, 0.068, 0.04);
    addBox(steel, 0.03, 0.06, 0.07, 0, -0.03, -0.1);
    addBox(steel, 0.036, 0.012, 0.24, 0, 0.1, -0.06);
    for (let d = 0; d < 9; d++) addBox(steel, 0.038, 0.005, 0.008, 0, 0.107, 0.05 - d * 0.026);
    addBox(steel, 0.008, 0.035, 0.008, 0, 0.098, -0.79);
    addBox(steel, 0.03, 0.022, 0.01, 0, 0.117, 0.05);
    addBox(park, 0.03, 0.02, 0.03, 0, 0.052, -0.43);
    addBox(steel, 0.006, 0.006, 0.18, 0.011, 0.064, -0.53);
    addBox(steel, 0.006, 0.006, 0.18, -0.011, 0.064, -0.53);
    for (let d = 0; d < 5; d++) addCylZ(park, 0.022, 0.022, 0.006, 0, 0.075, -0.815 - d * 0.012, 8);
    addBox(park, 0.014, 0.03, 0.03, 0, -0.012, 0.045);
    addBox(accent, 0.05, 0.135, 0.016, 0, -0.02, 0.392);
    addCylY(park, 0.006, 0.02, 0, -0.008, -0.3, 8);
    addCylY(park, 0.006, 0.02, 0, -0.066, 0.3, 8);
    muzzleZ = -0.88;
  } else if (id === 'awm') {
    // Iconic Olive-Drab AWM (.300 Magnum): thumbhole stock, cheek riser, long fluted barrel, heavy muzzle brake, sniper scope & bipod
    addBox(body, 0.05, 0.068, 0.54, 0, 0.032, -0.2);
    addBox(body, 0.048, 0.055, 0.32, 0, 0.028, 0.2);
    addBox(body, 0.046, 0.042, 0.22, 0, -0.045, 0.22);
    addBox(body, 0.048, 0.135, 0.06, 0, -0.012, 0.36);
    addBox(park, 0.05, 0.14, 0.018, 0, -0.012, 0.398);
    addBox(body, 0.04, 0.028, 0.13, 0, 0.066, 0.22);
    addBox(body, 0.034, 0.095, 0.042, 0, -0.028, 0.04, -0.22);
    addCylZ(steel, 0.021, 0.021, 0.28, 0, 0.078, -0.06);
    addCylZ(steel, 0.013, 0.016, 0.68, 0, 0.078, -0.54);
    addBox(park, 0.028, 0.026, 0.085, 0, 0.078, -0.9);
    addBox(steel, 0.012, 0.012, 0.05, 0.042, 0.072, 0.04);
    const knob = new THREE.SphereGeometry(0.014, 10, 8);
    knob.translate(0.074, 0.062, 0.04);
    steel.push(knob);
    addBox(steel, 0.036, 0.008, 0.01, 0.054, 0.07, 0.04);
    addBox(park, 0.032, 0.072, 0.078, 0, -0.034, -0.1);
    addBox(steel, 0.038, 0.012, 0.26, 0, 0.104, -0.06);
    for (let d = 0; d < 10; d++) addBox(steel, 0.04, 0.005, 0.008, 0, 0.111, 0.06 - d * 0.026);
    // Long sniper scope + rings
    addCylZ(park, 0.017, 0.017, 0.28, 0, 0.145, -0.08);
    addCylZ(park, 0.026, 0.022, 0.09, 0, 0.145, -0.24);
    addCylZ(park, 0.022, 0.02, 0.07, 0, 0.145, 0.07);
    addBox(steel, 0.024, 0.032, 0.018, 0, 0.12, -0.16);
    addBox(steel, 0.024, 0.032, 0.018, 0, 0.12, 0);
    // Folded bipod legs
    addBox(park, 0.007, 0.007, 0.22, 0.014, 0.04, -0.56);
    addBox(park, 0.007, 0.007, 0.22, -0.014, 0.04, -0.56);
    muzzleZ = -0.95;
  } else if (id === 'pistol') {
    addBox(steel, 0.03, 0.034, 0.19, 0, 0.068, -0.075);
    for (let d = 0; d < 6; d++) addBox(park, 0.032, 0.026, 0.004, 0, 0.068, d * 0.008 - 0.01);
    addBox(body, 0.028, 0.022, 0.17, 0, 0.042, -0.07);
    addBox(body, 0.03, 0.11, 0.044, 0, -0.018, 0.012, -0.22);
    addBox(park, 0.026, 0.012, 0.042, 0, -0.078, 0.026, -0.22);
    addBox(body, 0.012, 0.03, 0.05, 0, 0.012, -0.038);
    addCylZ(steel, 0.006, 0.006, 0.012, 0, 0.068, -0.175);
    addBox(park, 0.006, 0.008, 0.008, 0, 0.09, -0.16);
    addBox(park, 0.016, 0.008, 0.008, 0, 0.09, 0.012);
    muzzleZ = -0.18;
  } else if (id === 'dmr') {
    addBox(wood, 0.046, 0.06, 0.52, 0, 0.032, -0.2);
    addBox(wood, 0.044, 0.09, 0.3, 0, -0.005, 0.2, 0.14);
    addBox(wood, 0.046, 0.12, 0.05, 0, -0.02, 0.36);
    addBox(wood, 0.034, 0.1, 0.05, 0, -0.03, 0.04, -0.4);
    addBox(steel, 0.04, 0.05, 0.25, 0, 0.075, -0.06);
    addBox(steel, 0.042, 0.01, 0.2, 0, 0.104, -0.08);
    for (let d = 0; d < 8; d++) addBox(steel, 0.044, 0.005, 0.008, 0, 0.11, -d * 0.024);
    addCylZ(steel, 0.011, 0.013, 0.5, 0, 0.07, -0.48);
    addCylZ(steel, 0.019, 0.019, 0.06, 0, 0.07, -0.76);
    addCylZ(park, 0.014, 0.014, 0.2, 0, 0.04, -0.4);
    addBox(steel, 0.03, 0.12, 0.06, 0, -0.04, -0.1, 0.18);
    addBox(park, 0.016, 0.02, 0.04, 0.026, 0.08, -0.02);
    addCylZ(park, 0.007, 0.007, 0.03, 0.04, 0.08, -0.03);
    addBox(accent, 0.048, 0.125, 0.014, 0, -0.02, 0.39);
    addBox(park, 0.012, 0.03, 0.05, 0, -0.015, 0.045);
    muzzleZ = -0.79;
  } else if (id === 'lmg') {
    addBox(steel, 0.06, 0.09, 0.32, 0, 0.06, -0.06);
    addBox(park, 0.064, 0.02, 0.2, 0, 0.115, -0.08);
    for (let d = 0; d < 9; d++) addBox(steel, 0.06, 0.006, 0.01, 0, 0.128, -d * 0.022);
    addCylZ(steel, 0.014, 0.014, 0.52, 0, 0.06, -0.48);
    addCylZ(steel, 0.02, 0.018, 0.06, 0, 0.06, -0.76);
    addBox(body, 0.064, 0.05, 0.22, 0, 0.035, -0.3);
    for (let d = 0; d < 5; d++) addBox(park, 0.066, 0.014, 0.018, 0, 0.05, -0.22 - d * 0.04);
    addBox(park, 0.012, 0.1, 0.05, 0, 0.115, -0.36);
    addBox(park, 0.03, 0.012, 0.07, 0, 0.165, -0.36);
    addBox(body, 0.034, 0.11, 0.045, 0, -0.04, 0.026, -0.3);
    addBox(body, 0.11, 0.1, 0.09, -0.07, -0.02, -0.12);
    addBox(park, 0.112, 0.012, 0.092, -0.07, 0.035, -0.12);
    addBox(steel, 0.024, 0.024, 0.24, 0, 0.065, 0.17);
    addBox(body, 0.05, 0.12, 0.024, 0, 0.04, 0.3);
    addBox(steel, 0.012, 0.012, 0.19, 0, 0, 0.2, 0.165);
    addBox(park, 0.034, 0.03, 0.03, 0, 0.045, -0.47);
    for (const d of [-1, 1]) addBox(steel, 0.008, 0.008, 0.24, d * 0.012, 0.047, -0.6);
    addBox(accent, 0.052, 0.12, 0.012, 0, 0.04, 0.316);
    muzzleZ = -0.79;
  } else {
    // sg
    addCylZ(steel, 0.014, 0.014, 0.56, 0, 0.065, -0.4);
    addCylZ(steel, 0.012, 0.012, 0.44, 0, 0.035, -0.36);
    addBox(steel, 0.046, 0.07, 0.22, 0, 0.05, -0.04);
    addBox(wood, 0.05, 0.05, 0.17, 0, 0.035, -0.3);
    for (let d = 0; d < 6; d++) addBox(wood, 0.053, 0.053, 0.008, 0, 0.035, -0.235 - d * 0.026);
    addBox(wood, 0.042, 0.085, 0.3, 0, 0, 0.2, 0.2);
    addBox(body, 0.044, 0.12, 0.03, 0, -0.03, 0.355);
    addBox(body, 0.034, 0.09, 0.04, 0, -0.03, 0.04, -0.4);
    addBox(steel, 0.006, 0.012, 0.006, 0, 0.085, -0.66);
    addBox(steel, 0.02, 0.02, 0.03, 0, 0.035, -0.59);
    addBox(park, 0.02, 0.02, 0.03, 0, 0.05, -0.5);
    addBox(park, 0.02, 0.02, 0.03, 0, 0.05, -0.22);
    addBox(park, 0.006, 0.03, 0.09, 0.025, 0.05, -0.02);
    for (let d = 0; d < 4; d++) addCylZ(accent, 0.011, 0.011, 0.06, -0.034, 0.03 + d * 0.001, 0.02 - d * 0.03, 8);
    addBox(park, 0.005, 0.03, 0.14, -0.026, 0.035, -0.02);
    addBox(accent, 0.046, 0.125, 0.014, 0, -0.03, 0.377);
    addBox(park, 0.014, 0.026, 0.03, 0, -0.01, 0.06);
    muzzleZ = -0.68;
  }

  const bodyMat =
    id === 'awm'
      ? MATERIALS.olive
      : id === 'sr' || id === 'scar'
        ? MATERIALS.tan
        : id === 'smg' || id === 'lmg'
          ? MATERIALS.fde
          : MATERIALS.poly;
  const accentMat = id === 'sr' ? MATERIALS.poly : MATERIALS.red;

  const group = new THREE.Group();
  const buckets = [
    [steel, MATERIALS.steel],
    [body, bodyMat],
    [wood, MATERIALS.wood],
    [park, MATERIALS.park],
    [accent, accentMat],
  ];

  for (const [geos, mat] of buckets) {
    for (const g of geos) {
      const m = new THREE.Mesh(g, mat);
      group.add(m);
    }
  }

  // Center the weapon nicely around (0, 0, 0)
  const box = new THREE.Box3().setFromObject(group);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  group.position.sub(center);

  const wrapper = new THREE.Group();
  wrapper.add(group);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = 1.65 / maxDim;
  wrapper.scale.setScalar(scale);

  // Compute local muzzle position inside wrapper
  const muzzleLocal = new THREE.Vector3(0, MUZZLE_Y[id] || 0.055, muzzleZ).sub(center);
  return { wrapper, muzzleLocal, scale };
}

export function createWeaponPreview(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.05, 50);
  camera.position.set(0, 0.35, 2.35);
  camera.lookAt(0, 0, 0);

  // Studio 3-point tactical lighting
  scene.add(new THREE.AmbientLight(0xdce6f5, 0.7));
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
  keyLight.position.set(2.5, 3.2, 3.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf2b441, 1.5);
  rimLight.position.set(-2.6, 1.5, -2.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x63a4ff, 0.9);
  fillLight.position.set(0, -1.8, 2.0);
  scene.add(fillLight);

  // Subtle tactical turntable grid
  const grid = new THREE.GridHelper(3.4, 14, 0xf2b441, 0x263140);
  grid.position.y = -0.52;
  grid.material.opacity = 0.25;
  grid.material.transparent = true;
  scene.add(grid);

  // Root pivot for rotation & recoil
  const pivot = new THREE.Group();
  scene.add(pivot);

  const recoilGroup = new THREE.Group();
  pivot.add(recoilGroup);

  // Muzzle flash sprite + point light
  const flashMat = new THREE.MeshBasicMaterial({
    color: 0xffcf5c,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flashGeo = new THREE.OctahedronGeometry(0.085, 1);
  flashGeo.scale(1, 1, 2.2);
  const flashMesh = new THREE.Mesh(flashGeo, flashMat);
  recoilGroup.add(flashMesh);

  const flashLight = new THREE.PointLight(0xffae34, 0, 3.5);
  recoilGroup.add(flashLight);

  // Active tracer lines
  const tracers = [];

  let currentWrapper = null;
  let currentId = 'scar';
  let currentMuzzle = new THREE.Vector3(0, 0, -0.7);
  let currentScale = 1;
  let weaponStats = null;
  let suppressed = false;

  let yaw = -Math.PI * 0.34;
  let pitch = 0.14;
  let zoom = 2.35;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  let recoilKickZ = 0;
  let recoilPitch = 0;
  let recoilYaw = 0;
  let flashTimer = 0;
  let firing = false;
  let fireCooldown = 0;

  const setWeapon = (id, stats) => {
    currentId = id;
    weaponStats = stats;
    if (currentWrapper) {
      recoilGroup.remove(currentWrapper);
      currentWrapper.traverse((obj) => {
        if (obj.isMesh && obj.geometry) obj.geometry.dispose();
      });
    }
    const built = buildWeaponGroup(id);
    currentWrapper = built.wrapper;
    currentMuzzle = built.muzzleLocal.clone().multiplyScalar(built.scale);
    currentScale = built.scale;
    recoilGroup.add(currentWrapper);
    flashMesh.position.copy(currentMuzzle);
    flashLight.position.copy(currentMuzzle);
  };

  const updateStats = (stats) => {
    weaponStats = stats;
  };

  const triggerShot = () => {
    if (!weaponStats) return;
    playWeaponGunshot(currentId, { volume: 0.85, suppressed, isPlayer: true });
    const rv = Number(weaponStats.recoilV) || 0.8;
    const rh = Number(weaponStats.recoilH) || 0.3;
    const pellets = Math.max(1, Math.min(12, Math.round(weaponStats.pellets || 1)));
    const spreadDeg = Math.max(0.2, Number(weaponStats.ads ?? weaponStats.hip ?? 0.5));

    recoilKickZ = Math.min(0.22, recoilKickZ + 0.045 + rv * 0.025);
    recoilPitch = Math.min(0.45, recoilPitch + rv * 0.055);
    recoilYaw += (Math.random() - 0.5) * rh * 0.08;
    flashTimer = 0.065;
    flashMesh.rotation.z = Math.random() * Math.PI * 2;

    // Spawn bullet tracer(s) from muzzle along -Z
    const spreadRad = (spreadDeg * Math.PI) / 180;
    for (let i = 0; i < pellets; i++) {
      const sx = (Math.random() - 0.5) * spreadRad * 2.2;
      const sy = (Math.random() - 0.5) * spreadRad * 2.2;
      const dir = new THREE.Vector3(sx, sy, -1).normalize();
      const len = 1.6;
      const geo = new THREE.BufferGeometry().setFromPoints([
        currentMuzzle.clone(),
        currentMuzzle.clone().addScaledVector(dir, len),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: 0xffd76b,
        transparent: true,
        opacity: 0.95,
      });
      const line = new THREE.Line(geo, mat);
      recoilGroup.add(line);
      tracers.push({ line, life: 0.09 });
    }
  };

  const setFiring = (active) => {
    if (active && !firing) {
      triggerShot();
      const rpm = Math.max(20, Number(weaponStats?.rpm) || 600);
      fireCooldown = 60 / rpm;
    }
    firing = active;
  };

  const setAutoSpin = (val) => {
    autoSpin = val;
  };

  const setSuppressed = (val) => {
    suppressed = !!val;
  };

  const resetView = () => {
    yaw = -Math.PI * 0.34;
    pitch = 0.14;
    zoom = 2.35;
  };

  // Pointer drag & wheel zoom
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw += dx * 0.01;
    pitch = Math.max(-0.85, Math.min(0.85, pitch + dy * 0.008));
  });

  const endDrag = () => {
    dragging = false;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoom = Math.max(1.3, Math.min(3.8, zoom + e.deltaY * 0.0015));
    },
    { passive: false }
  );

  // Resize observer
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(100, Math.floor(rect.width));
    const h = Math.max(100, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let prev = performance.now();
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;

    if (autoSpin && !dragging && !firing) {
      yaw += dt * 0.42;
    }

    if (firing && weaponStats?.auto) {
      fireCooldown -= dt;
      if (fireCooldown <= 0) {
        triggerShot();
        const rpm = Math.max(20, Number(weaponStats.rpm) || 600);
        fireCooldown = 60 / rpm;
      }
    }

    // Spring-back recoil
    const decay = Math.exp(-dt * 14);
    recoilKickZ *= decay;
    recoilPitch *= decay;
    recoilYaw *= decay;

    recoilGroup.position.set(0, 0, recoilKickZ);
    recoilGroup.rotation.set(recoilPitch, recoilYaw, 0);

    if (flashTimer > 0) {
      flashTimer -= dt;
      const k = Math.max(0, flashTimer / 0.065);
      flashMat.opacity = k;
      flashLight.intensity = k * 4.5;
    } else {
      flashMat.opacity = 0;
      flashLight.intensity = 0;
    }

    for (let i = tracers.length - 1; i >= 0; i--) {
      tracers[i].life -= dt;
      if (tracers[i].life <= 0) {
        recoilGroup.remove(tracers[i].line);
        tracers[i].line.geometry.dispose();
        tracers[i].line.material.dispose();
        tracers.splice(i, 1);
      } else {
        tracers[i].line.material.opacity = tracers[i].life / 0.09;
      }
    }

    pivot.rotation.set(pitch, yaw, 0);
    camera.position.z += (zoom - camera.position.z) * Math.min(1, dt * 10);
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);

  return { setWeapon, updateStats, setFiring, triggerShot, setAutoSpin, setSuppressed, resetView };
}
