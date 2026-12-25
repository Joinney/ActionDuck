// Hybrid Realistic Gunshot Audio Engine:
// 1. Plays real recorded MP3/WAV samples if uploaded via /vdt/admin/ (IndexedDB)
//    or placed in public/assets/audio/weapons/<id>.mp3
// 2. Otherwise uses realistic N-wave shockwave + shaped blast noise + ConvolverNode outdoor reverb (no arcade oscillators)

const DB_NAME = 'actionduck_sfx_db';
const STORE_NAME = 'weapon_audio';

const PROFILES = {
  ak47: {
    // AK-47 7.62x39mm: heavy metallic Kalashnikov bark + deep chest thump + long outdoor echo
    punchGain: 1.28,
    crackFreq: 1850,
    crackDur: 0.052,
    blastFreq: 1220,
    blastEnd: 130,
    blastDur: 0.19,
    thumpFreq: 98,
    thumpDur: 0.115,
    reverbMix: 0.48,
    tailDur: 0.65,
    mech: 'piston',
    mechDelay: 0.036,
  },
  scar: {
    // FN SCAR-L 5.56: tight punchy shockwave + deep barrel blast
    punchGain: 1.15,
    crackFreq: 2100,
    crackDur: 0.045,
    blastFreq: 1450,
    blastEnd: 160,
    blastDur: 0.16,
    thumpFreq: 118,
    thumpDur: 0.095,
    reverbMix: 0.42,
    tailDur: 0.55,
    mech: 'piston',
    mechDelay: 0.032,
  },
  ar: {
    // KR-7 5.56: sharper high-velocity crack
    punchGain: 1.05,
    crackFreq: 2650,
    crackDur: 0.04,
    blastFreq: 1850,
    blastEnd: 210,
    blastDur: 0.14,
    thumpFreq: 138,
    thumpDur: 0.08,
    reverbMix: 0.36,
    tailDur: 0.45,
    mech: 'bolt_fast',
    mechDelay: 0.028,
  },
  smg: {
    // V-9 9mm: crisp short high-rate pop
    punchGain: 0.85,
    crackFreq: 3400,
    crackDur: 0.028,
    blastFreq: 2300,
    blastEnd: 340,
    blastDur: 0.075,
    thumpFreq: 175,
    thumpDur: 0.055,
    reverbMix: 0.22,
    tailDur: 0.24,
    mech: 'bolt_fast',
    mechDelay: 0.018,
  },
  lmg: {
    // RK-249: heavy booming sustained blast
    punchGain: 1.2,
    crackFreq: 1800,
    crackDur: 0.05,
    blastFreq: 1300,
    blastEnd: 140,
    blastDur: 0.18,
    thumpFreq: 108,
    thumpDur: 0.11,
    reverbMix: 0.46,
    tailDur: 0.6,
    mech: 'belt',
    mechDelay: 0.026,
  },
  dmr: {
    // SL-10 7.62: loud authoritative rifle crack + long tail
    punchGain: 1.25,
    crackFreq: 1950,
    crackDur: 0.055,
    blastFreq: 1350,
    blastEnd: 135,
    blastDur: 0.21,
    thumpFreq: 96,
    thumpDur: 0.125,
    reverbMix: 0.55,
    tailDur: 0.78,
    mech: 'piston',
    mechDelay: 0.036,
  },
  sr: {
    // M-98 Sniper: thunderous supersonic whip + deep cannon boom + bolt cycle
    punchGain: 1.45,
    crackFreq: 1650,
    crackDur: 0.068,
    blastFreq: 1100,
    blastEnd: 95,
    blastDur: 0.28,
    thumpFreq: 76,
    thumpDur: 0.18,
    reverbMix: 0.72,
    tailDur: 1.15,
    mech: 'bolt_action',
    mechDelay: 0.42,
  },
  awm: {
    // AWM .300 Magnum: even heavier deeper sniper thunder
    punchGain: 1.6,
    crackFreq: 1450,
    crackDur: 0.075,
    blastFreq: 980,
    blastEnd: 82,
    blastDur: 0.32,
    thumpFreq: 68,
    thumpDur: 0.21,
    reverbMix: 0.78,
    tailDur: 1.3,
    mech: 'bolt_action',
    mechDelay: 0.46,
  },
  sg: {
    // S-12 12-Gauge: huge wide low-end boom + pump-action rack
    punchGain: 1.4,
    crackFreq: 1150,
    crackDur: 0.075,
    blastFreq: 850,
    blastEnd: 75,
    blastDur: 0.26,
    thumpFreq: 68,
    thumpDur: 0.17,
    reverbMix: 0.58,
    tailDur: 0.85,
    mech: 'pump',
    mechDelay: 0.28,
  },
  pistol: {
    // P-17 9mm: snappy tight sidearm crack
    punchGain: 0.9,
    crackFreq: 3100,
    crackDur: 0.032,
    blastFreq: 2100,
    blastEnd: 310,
    blastDur: 0.09,
    thumpFreq: 165,
    thumpDur: 0.065,
    reverbMix: 0.28,
    tailDur: 0.32,
    mech: 'slide',
    mechDelay: 0.022,
  },
};

const STATIC_TUNING = {
  ak47: { file: 'ak47.ogg', rate: 0.92, gain: 1.2 },
  scar: { file: 'scar.ogg', rate: 0.94, gain: 1.05 },
  ar: { file: 'ar.ogg', rate: 1.16, gain: 0.98 },
  smg: { file: 'smg.ogg', rate: 1.08, gain: 0.92 },
  lmg: { file: 'lmg.ogg', rate: 0.82, gain: 1.1 },
  dmr: { file: 'dmr.ogg', rate: 1.28, gain: 1.0 },
  sr: { file: 'sr.ogg', rate: 0.94, gain: 1.2 },
  awm: { file: 'sr.ogg', rate: 0.82, gain: 1.38 },
  sg: { file: 'sg.ogg', rate: 0.96, gain: 1.15 },
  pistol: { file: 'pistol.ogg', rate: 1.16, gain: 0.92 },
  silenced_rifle: { file: 'silenced_rifle.ogg', rate: 1.0, gain: 0.85 },
  silenced_smg: { file: 'silenced_smg.ogg', rate: 1.05, gain: 0.8 },
  reload_rifle: { file: 'reload_rifle.ogg', rate: 1.0, gain: 0.95 },
  reload_sniper: { file: 'reload_sniper.ogg', rate: 1.0, gain: 1.0 },
  reload_shotgun: { file: 'reload_shotgun.ogg', rate: 1.0, gain: 1.0 },
  reload_pistol: { file: 'reload_pistol.ogg', rate: 1.0, gain: 0.95 },
};

let sharedCtx = null;
const ctxCache = new WeakMap();
const customBuffers = new Map(); // user-uploaded IndexedDB overrides: weaponId -> { arrayBuffer, decodedMap, name }
const staticBuffers = new Map(); // built-in real OGG recordings: key -> { arrayBuffer, decodedMap }
let staticPreloadStarted = false;

function getStaticAudioBase() {
  return window.location.pathname.includes('/vdt/admin')
    ? '../../assets/audio/weapons/'
    : './assets/audio/weapons/';
}

export function preloadStaticWeaponAudio() {
  if (staticPreloadStarted || typeof fetch !== 'function') return;
  staticPreloadStarted = true;
  const base = getStaticAudioBase();
  for (const [key, cfg] of Object.entries(STATIC_TUNING)) {
    fetch(`${base}${cfg.file}`)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => {
        if (ab && ab.byteLength > 500) {
          staticBuffers.set(key, { arrayBuffer: ab, decodedMap: new WeakMap() });
        }
      })
      .catch(() => {});
  }
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return resolve(null);
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadCustomWeaponAudioList() {
  try {
    const db = await openDb();
    if (!db) return {};
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const map = {};
        for (const row of req.result || []) {
          if (row?.id && row?.data) {
            customBuffers.set(row.id, { arrayBuffer: row.data, decodedMap: new WeakMap(), name: row.name || `${row.id}.mp3` });
            map[row.id] = row.name || `${row.id}.mp3`;
          }
        }
        resolve(map);
      };
      req.onerror = () => resolve({});
    });
  } catch {
    return {};
  }
}

export async function saveCustomWeaponAudio(weaponId, file) {
  const arrayBuffer = await file.arrayBuffer();
  const db = await openDb();
  if (db) {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({ id: weaponId, name: file.name, data: arrayBuffer });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
  customBuffers.set(weaponId, { arrayBuffer, decodedMap: new WeakMap(), name: file.name });
  return file.name;
}

export async function clearCustomWeaponAudio(weaponId) {
  customBuffers.delete(weaponId);
  const db = await openDb();
  if (db) {
    await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(weaponId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }
}

export function getCustomWeaponAudioName(weaponId) {
  return customBuffers.get(weaponId)?.name || null;
}

// Preload saved custom audio + built-in real OGG gunshot samples immediately on import
loadCustomWeaponAudioList();
preloadStaticWeaponAudio();

function getAudioContext(externalCtx) {
  if (externalCtx) return externalCtx;
  if (!sharedCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    sharedCtx = new AC();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function getCtxResources(ctx) {
  let res = ctxCache.get(ctx);
  if (res) return res;

  const sr = ctx.sampleRate;

  // 1. High-density white noise buffer (2s)
  const whiteBuf = ctx.createBuffer(1, sr * 2, sr);
  const wd = whiteBuf.getChannelData(0);
  for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;

  // 2. Shaped brown/pink blast buffer (more realistic gunfire spectrum than raw white noise)
  const blastBuf = ctx.createBuffer(1, sr * 2, sr);
  const bd = blastBuf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bd.length; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.08 * w) / 1.08;
    bd[i] = Math.max(-1, Math.min(1, last * 4.5 + w * 0.35));
  }

  // 3. Real N-wave supersonic shockwave impulse (12ms)
  const shockLen = Math.floor(sr * 0.014);
  const shockBuf = ctx.createBuffer(1, shockLen, sr);
  const sd = shockBuf.getChannelData(0);
  for (let i = 0; i < shockLen; i++) {
    const u = i / shockLen;
    // Sharp asymmetric compression spike -> rarefaction dip -> fast decay
    const env = Math.exp(-u * 6.5);
    const nWave = u < 0.14 ? (1 - u / 0.14) : -(1 - (u - 0.14) / 0.86) * 0.65;
    sd[i] = (nWave * 0.85 + (Math.random() * 2 - 1) * 0.35) * env;
  }

  // 4. Outdoor battlefield stereo impulse response (1.1s with early ground/building reflections)
  const irLen = Math.floor(sr * 1.1);
  const irBuf = ctx.createBuffer(2, irLen, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = irBuf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < irLen; i++) {
      const t = i / sr;
      // Early slapback echoes around 45ms, 110ms, 190ms + smooth outdoor decay
      let env = Math.exp(-t * 4.6) * 0.55;
      if (Math.abs(t - (0.042 + ch * 0.006)) < 0.004) env += 0.45;
      if (Math.abs(t - (0.115 + ch * 0.011)) < 0.006) env += 0.28;
      if (Math.abs(t - (0.21 + ch * 0.015)) < 0.008) env += 0.16;
      const n = (Math.random() * 2 - 1) * env;
      lp += (n - lp) * (0.28 - Math.min(0.22, t * 0.2));
      d[i] = lp;
    }
  }

  const convolver = ctx.createConvolver();
  convolver.buffer = irBuf;

  // Soft-clip saturation curve (analog gunpowder compression)
  const curve = new Float32Array(512);
  for (let i = 0; i < 512; i++) {
    const x = (i * 2) / 511 - 1;
    curve[i] = Math.tanh(x * 3.2);
  }

  res = { whiteBuf, blastBuf, shockBuf, convolver, curve };
  ctxCache.set(ctx, res);
  return res;
}

async function decodeEntry(ctx, entry) {
  if (!entry) return null;
  const cached = entry.decodedMap.get(ctx);
  if (cached) return cached;
  try {
    const decoded = await ctx.decodeAudioData(entry.arrayBuffer.slice(0));
    entry.decodedMap.set(ctx, decoded);
    return decoded;
  } catch {
    return null;
  }
}

function playSampleBuffer(ctx, dest, audioBuf, t0, volume, suppressed, baseRate = 1.0, applySupFilter = false) {
  const src = ctx.createBufferSource();
  src.buffer = audioBuf;
  src.playbackRate.value = baseRate * (0.96 + Math.random() * 0.08);

  const gain = ctx.createGain();
  gain.gain.value = applySupFilter && suppressed ? volume * 0.45 : volume;

  if (applySupFilter && suppressed) {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1400;
    src.connect(lp);
    lp.connect(gain);
  } else {
    src.connect(gain);
  }
  gain.connect(dest);
  src.start(t0);
}

function playFilteredNoise(ctx, dest, buf, t0, { type, f, fEnd, q = 0.7, dur, gain, attack = 0.001, curve = null }) {
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const flt = ctx.createBiquadFilter();
  flt.type = type;
  flt.frequency.setValueAtTime(Math.max(40, f), t0);
  if (fEnd) flt.frequency.exponentialRampToValueAtTime(Math.max(30, fEnd), t0 + dur);
  flt.Q.value = q;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  src.connect(flt);
  if (curve) {
    const ws = ctx.createWaveShaper();
    ws.curve = curve;
    flt.connect(ws);
    ws.connect(g);
  } else {
    flt.connect(g);
  }
  g.connect(dest);

  src.start(t0, Math.random() * 0.7);
  src.stop(t0 + dur + 0.04);
}

export function playWeaponGunshot(
  weaponId,
  {
    ctx: externalCtx = null,
    dest: externalDest = null,
    volume = 0.9,
    suppressed = false,
    pan = 0,
    delay = 0,
    isPlayer = true,
  } = {}
) {
  const ctx = getAudioContext(externalCtx);
  if (!ctx) return;

  const t0 = ctx.currentTime + delay;
  const master = ctx.createGain();
  master.gain.value = Math.max(0, Math.min(1.5, volume));

  const finalDest = externalDest || ctx.destination;
  if (!externalDest && typeof ctx.createStereoPanner === 'function' && pan !== 0) {
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    master.connect(panner);
    panner.connect(finalDest);
  } else {
    master.connect(finalDest);
  }

  // 1. Priority 1: User-uploaded custom audio file from /vdt/admin/ (IndexedDB)
  const customEntry = customBuffers.get(weaponId);
  if (customEntry) {
    const cached = customEntry.decodedMap.get(ctx);
    if (cached) {
      playSampleBuffer(ctx, master, cached, t0, 1.0, suppressed, 1.0, true);
      return;
    }
    decodeEntry(ctx, customEntry).then((decoded) => {
      if (decoded) playSampleBuffer(ctx, master, decoded, ctx.currentTime, 1.0, suppressed, 1.0, true);
    });
    return;
  }

  // 2. Priority 2: Built-in real recorded OGG firearm sample from public/assets/audio/weapons/
  const sampleKey = suppressed
    ? weaponId === 'smg' || weaponId === 'pistol'
      ? 'silenced_smg'
      : 'silenced_rifle'
    : STATIC_TUNING[weaponId]
      ? weaponId
      : 'ar';
  const staticEntry = staticBuffers.get(sampleKey);
  if (staticEntry) {
    const cfg = STATIC_TUNING[sampleKey] || { rate: 1.0, gain: 1.0 };
    const cached = staticEntry.decodedMap.get(ctx);
    const playBoltAfter = () => {
      if (!isPlayer || (weaponId !== 'awm' && weaponId !== 'sr')) return;
      // Distinct 3-step metallic bolt-action cycle ("cạch - roẹt - cạch") after each sniper shot
      const { whiteBuf, blastBuf } = getCtxResources(ctx);
      const bt = ctx.currentTime + delay + 0.38;
      playFilteredNoise(ctx, master, whiteBuf, bt, { type: 'bandpass', f: 2700, q: 4.2, dur: 0.055, gain: 0.34 });
      playFilteredNoise(ctx, master, blastBuf, bt + 0.13, { type: 'bandpass', f: 2100, q: 2.8, dur: 0.085, gain: 0.32 });
      playFilteredNoise(ctx, master, whiteBuf, bt + 0.27, { type: 'bandpass', f: 3100, q: 4.5, dur: 0.06, gain: 0.38 });
    };
    if (cached) {
      playSampleBuffer(ctx, master, cached, t0, cfg.gain, suppressed, cfg.rate, false);
      playBoltAfter();
      return;
    }
    decodeEntry(ctx, staticEntry).then((decoded) => {
      if (decoded) {
        playSampleBuffer(ctx, master, decoded, ctx.currentTime, cfg.gain, suppressed, cfg.rate, false);
        playBoltAfter();
      }
    });
    return;
  }

  // 2. High-realism shockwave + shaped gunpowder blast + outdoor ConvolverNode reverb
  const p = PROFILES[weaponId] || PROFILES.ar;
  const { whiteBuf, blastBuf, shockBuf, convolver, curve } = getCtxResources(ctx);
  const jitter = 0.94 + Math.random() * 0.12;

  if (suppressed) {
    // Tight realistic suppressed "pffft-clack"
    playFilteredNoise(ctx, master, blastBuf, t0, {
      type: 'lowpass',
      f: 1200 * jitter,
      fEnd: 180,
      dur: 0.085,
      gain: 0.45,
      curve,
    });
    playFilteredNoise(ctx, master, whiteBuf, t0, {
      type: 'bandpass',
      f: 3600 * jitter,
      q: 2.2,
      dur: 0.024,
      gain: 0.22,
    });
    if (isPlayer) {
      playFilteredNoise(ctx, master, whiteBuf, t0 + 0.02, {
        type: 'bandpass',
        f: 4400 * jitter,
        q: 4.5,
        dur: 0.022,
        gain: 0.18,
      });
    }
    return;
  }

  // Dry + Convolver outdoor reverb split
  const dryBus = ctx.createGain();
  dryBus.gain.value = 1.0;
  dryBus.connect(master);

  const wetSend = ctx.createGain();
  wetSend.gain.value = p.reverbMix;
  const revNode = ctx.createConvolver();
  revNode.buffer = convolver.buffer;
  wetSend.connect(revNode);
  revNode.connect(master);

  // Layer A: Supersonic N-wave shockwave spike (the unmistakable real-gun "SNAP!")
  const shockSrc = ctx.createBufferSource();
  shockSrc.buffer = shockBuf;
  shockSrc.playbackRate.value = (p.crackFreq / 2100) * jitter;
  const shockGain = ctx.createGain();
  shockGain.gain.value = p.punchGain * 0.95;
  shockSrc.connect(shockGain);
  shockGain.connect(dryBus);
  shockGain.connect(wetSend);
  shockSrc.start(t0);

  // Layer B: High-pressure muzzle crack (bandpass-shaped white burst with analog soft-clip)
  playFilteredNoise(ctx, dryBus, whiteBuf, t0, {
    type: 'bandpass',
    f: p.crackFreq * jitter,
    fEnd: p.crackFreq * 0.35,
    q: 0.65,
    dur: p.crackDur,
    gain: p.punchGain * 0.78,
    attack: 0.0008,
    curve,
  });

  // Layer C: Gunpowder expansion blast wave (brown/pink noise swept downward into outdoor reverb)
  playFilteredNoise(ctx, dryBus, blastBuf, t0 + 0.002, {
    type: 'lowpass',
    f: p.blastFreq * jitter,
    fEnd: p.blastEnd,
    q: 0.55,
    dur: p.blastDur,
    gain: p.punchGain * 0.88,
    attack: 0.0015,
    curve,
  });
  playFilteredNoise(ctx, wetSend, blastBuf, t0 + 0.004, {
    type: 'bandpass',
    f: p.blastFreq * 0.75 * jitter,
    fEnd: 220,
    q: 0.6,
    dur: p.blastDur * 1.15,
    gain: p.punchGain * 0.65,
    attack: 0.004,
  });

  // Layer D: Low-end pressure thump (filtered sub-blast noise, NOT a beepy oscillator!)
  playFilteredNoise(ctx, dryBus, blastBuf, t0, {
    type: 'lowpass',
    f: p.thumpFreq * 2.2 * jitter,
    fEnd: 42,
    q: 1.4,
    dur: p.thumpDur,
    gain: p.punchGain * 1.05,
    attack: 0.001,
    curve,
  });

  // Layer E: Mechanical action foley (close / player only)
  if (isPlayer) {
    const mt = t0 + p.mechDelay;
    if (p.mech === 'bolt_action') {
      // M-98 bolt lift, pull back, push forward
      playFilteredNoise(ctx, dryBus, whiteBuf, mt, { type: 'bandpass', f: 2600, q: 4.5, dur: 0.045, gain: 0.16 });
      playFilteredNoise(ctx, dryBus, whiteBuf, mt + 0.11, { type: 'bandpass', f: 3400, q: 5, dur: 0.055, gain: 0.19 });
      playFilteredNoise(ctx, dryBus, whiteBuf, mt + 0.23, { type: 'bandpass', f: 2200, q: 4, dur: 0.045, gain: 0.21 });
    } else if (p.mech === 'pump') {
      // S-12 shotgun pump rack: "chk-CHK"
      playFilteredNoise(ctx, dryBus, blastBuf, mt, { type: 'bandpass', f: 1700, q: 2.2, dur: 0.065, gain: 0.24 });
      playFilteredNoise(ctx, dryBus, whiteBuf, mt + 0.11, { type: 'bandpass', f: 2500, q: 3.0, dur: 0.07, gain: 0.28 });
    } else if (p.mech === 'belt') {
      playFilteredNoise(ctx, dryBus, whiteBuf, mt, { type: 'bandpass', f: 3600 * jitter, q: 5.5, dur: 0.025, gain: 0.14 });
    } else {
      playFilteredNoise(ctx, dryBus, whiteBuf, mt, { type: 'bandpass', f: 4100 * jitter, q: 4.2, dur: 0.022, gain: 0.12 });
    }
  }
}

export function playWeaponReload(
  weaponId,
  { ctx: externalCtx = null, dest: externalDest = null, volume = 0.95 } = {}
) {
  const ctx = getAudioContext(externalCtx);
  if (!ctx) return;

  const key =
    weaponId === 'sr' || weaponId === 'awm'
      ? 'reload_sniper'
      : weaponId === 'sg'
        ? 'reload_shotgun'
        : weaponId === 'pistol'
          ? 'reload_pistol'
          : 'reload_rifle';

  const entry = staticBuffers.get(key);
  const target = externalDest || ctx.destination;
  const master = ctx.createGain();
  master.gain.value = Math.max(0, Math.min(1.5, volume));
  master.connect(target);

  const playBuf = (buf) => {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = weaponId === 'smg' ? 1.15 : weaponId === 'lmg' ? 0.88 : 1.0;
    src.connect(master);
    src.start(ctx.currentTime);
  };

  if (entry) {
    const cached = entry.decodedMap.get(ctx);
    if (cached) {
      playBuf(cached);
      return;
    }
    decodeEntry(ctx, entry).then((decoded) => {
      if (decoded) playBuf(decoded);
    });
  }
}

// ==================== Headshot Crunch + Real Booming FPS Announcer ====================
const ANNOUNCER_FILES = {
  crunch: 'headshot_crunch.wav',
  headshot: 'headshot.mp3',
  firstblood: 'firstblood.mp3',
  2: 'doublekill.mp3',
  3: 'triplekill.mp3',
  4: 'ultrakill.mp3',
  5: 'monsterkill.mp3',
  6: 'rampage.mp3',
  7: 'godlike.mp3',
};

const announcerBuffers = new Map();
let announcerPreloadStarted = false;
let activeAnnouncerSource = null;

function getAnnouncerBase() {
  return window.location.pathname.includes('/vdt/admin')
    ? '../../assets/audio/announcer/'
    : './assets/audio/announcer/';
}

export function preloadAnnouncerAudio() {
  if (announcerPreloadStarted || typeof fetch !== 'function') return;
  announcerPreloadStarted = true;
  const base = getAnnouncerBase();
  for (const [key, file] of Object.entries(ANNOUNCER_FILES)) {
    fetch(`${base}${file}`)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => {
        if (ab && ab.byteLength > 500) {
          announcerBuffers.set(String(key), { arrayBuffer: ab, decodedMap: new WeakMap() });
        }
      })
      .catch(() => {});
  }
}

preloadAnnouncerAudio();

function playAnnouncerClip(ctx, dest, key, volume = 1.0, { interrupt = true, delay = 0 } = {}) {
  const entry = announcerBuffers.get(String(key));
  if (!entry) return false;

  const startBuf = (buf) => {
    if (interrupt && activeAnnouncerSource) {
      try {
        activeAnnouncerSource.stop();
      } catch {}
      activeAnnouncerSource = null;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.value = Math.max(0, Math.min(1.6, volume));
    src.connect(g);
    g.connect(dest);
    if (interrupt) {
      activeAnnouncerSource = src;
      src.onended = () => {
        if (activeAnnouncerSource === src) activeAnnouncerSource = null;
      };
    }
    src.start(ctx.currentTime + delay);
  };

  const cached = entry.decodedMap.get(ctx);
  if (cached) {
    startBuf(cached);
    return true;
  }
  decodeEntry(ctx, entry).then((decoded) => {
    if (decoded) startBuf(decoded);
  });
  return true;
}

export function playHeadshotSfx({ ctx: externalCtx = null, dest: externalDest = null, volume = 1.0, helmet = true } = {}) {
  const ctx = getAudioContext(externalCtx);
  if (!ctx) return;
  const target = externalDest || ctx.destination;

  // Play real crisp Rust-style headshot crunch WAV!
  if (playAnnouncerClip(ctx, target, 'crunch', volume * 1.15, { interrupt: false })) {
    return;
  }

  // Fallback if crunch hasn't decoded yet
  const { whiteBuf, blastBuf, curve } = getCtxResources(ctx);
  const t0 = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = Math.max(0, Math.min(1.5, volume));
  master.connect(target);
  playFilteredNoise(ctx, master, whiteBuf, t0, {
    type: 'bandpass',
    f: helmet ? 3800 : 2400,
    fEnd: 1200,
    q: 2.2,
    dur: 0.055,
    gain: 0.9,
    attack: 0.0006,
    curve,
  });
  playFilteredNoise(ctx, master, blastBuf, t0, {
    type: 'lowpass',
    f: 950,
    fEnd: 140,
    q: 1.0,
    dur: 0.09,
    gain: 0.85,
    attack: 0.001,
    curve,
  });
}

export function playKillAnnouncer(
  isHeadshot,
  streak = 1,
  { ctx: externalCtx = null, dest: externalDest = null, volume = 1.0 } = {}
) {
  const ctx = getAudioContext(externalCtx);
  if (!ctx) return;
  const target = externalDest || ctx.destination;

  // Dramatic escalating sub-bass drop on kill / multi-kill
  const { blastBuf, curve } = getCtxResources(ctx);
  const t0 = ctx.currentTime;
  const impactGain = ctx.createGain();
  impactGain.gain.value = Math.max(0, Math.min(1.5, volume * (streak >= 2 ? 0.9 : 0.6)));
  impactGain.connect(target);

  playFilteredNoise(ctx, impactGain, blastBuf, t0, {
    type: 'lowpass',
    f: 260 + Math.min(5, streak) * 40,
    fEnd: 45,
    q: 1.6,
    dur: 0.32,
    gain: 0.85,
    attack: 0.002,
    curve,
  });

  // Escalating real booming arena announcer callouts!
  const s = Math.max(1, streak | 0);
  if (s >= 7) {
    playAnnouncerClip(ctx, target, '7', volume * 1.2, { interrupt: true, delay: 0.04 });
  } else if (s >= 2) {
    playAnnouncerClip(ctx, target, String(s), volume * 1.2, { interrupt: true, delay: 0.04 });
  } else if (isHeadshot) {
    playAnnouncerClip(ctx, target, 'headshot', volume * 1.2, { interrupt: true, delay: 0.05 });
  }
}
