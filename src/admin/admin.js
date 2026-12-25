import { DEFAULT_WEAPONS, WEAPON_STORAGE_KEY } from '../data/weapons-default.js';
import { createWeaponPreview } from './weapon-preview-3d.js';
import {
  loadCustomWeaponAudioList,
  saveCustomWeaponAudio,
  clearCustomWeaponAudio,
  getCustomWeaponAudioName,
  playWeaponReload,
  playHeadshotSfx,
  playKillAnnouncer,
} from '../audio/weapon-sfx.js';

const COMBAT_FIELDS = [
  { key: 'dmg', label: 'Sát thương / viên', min: 1, max: 200, step: 1, unit: 'DMG' },
  { key: 'rpm', label: 'Tốc độ bắn (RPM)', min: 20, max: 1500, step: 10, unit: 'v/phút' },
  { key: 'mag', label: 'Dung lượng băng đạn', min: 1, max: 200, step: 1, unit: 'viên' },
  { key: 'reload', label: 'Thời gian nạp đạn', min: 0.4, max: 8, step: 0.1, unit: 'giây' },
  { key: 'speed', label: 'Vận tốc đầu nòng', min: 150, max: 1500, step: 10, unit: 'm/s' },
  { key: 'pellets', label: 'Số tia đạn / phát', min: 1, max: 16, step: 1, unit: 'tia' },
];

const HANDLING_FIELDS = [
  { key: 'recoilV', label: 'Độ giật dọc', min: 0, max: 8, step: 0.05, unit: 'độ' },
  { key: 'recoilH', label: 'Độ giật ngang', min: 0, max: 4, step: 0.02, unit: 'độ' },
  { key: 'hip', label: 'Độ tỏa bắn hông (Hip)', min: 0, max: 8, step: 0.1, unit: 'độ' },
  { key: 'ads', label: 'Độ tỏa khi ngắm (ADS)', min: 0, max: 4, step: 0.01, unit: 'độ' },
  { key: 'ideal', label: 'Tầm bắn lý tưởng', min: 5, max: 250, step: 5, unit: 'm' },
  { key: 'fov', label: 'Góc nhìn ngắm (FOV)', min: 20, max: 75, step: 1, unit: '°' },
];

const ALL_NUMERIC_KEYS = [...COMBAT_FIELDS, ...HANDLING_FIELDS].map((f) => f.key);
const EDITABLE_KEYS = ['name', 'short', 'ammo', 'auto', ...ALL_NUMERIC_KEYS];

const cloneDefaults = () => structuredClone(DEFAULT_WEAPONS);

const loadWeapons = () => {
  const base = cloneDefaults();
  try {
    const saved = JSON.parse(localStorage.getItem(WEAPON_STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      for (const id of Object.keys(base)) {
        if (saved[id] && typeof saved[id] === 'object') {
          Object.assign(base[id], saved[id]);
        }
      }
    }
  } catch {
    // ignore malformed localStorage
  }
  return base;
};

let weapons = loadWeapons();
let selectedId = 'ak47';
let activeFilter = 'all';
let searchQuery = '';

const el = (id) => document.getElementById(id);

// Initialize 3D Weapon Preview Stage
const previewCanvas = el('weapon-3d-canvas');
const preview3d = previewCanvas ? createWeaponPreview(previewCanvas) : null;
let autoSpinOn = true;

const isWeaponModified = (id) => {
  const cur = weapons[id];
  const def = DEFAULT_WEAPONS[id];
  return EDITABLE_KEYS.some((k) => cur[k] !== def[k]);
};

const calcDps = (w) => Math.round((w.dmg * w.pellets * w.rpm) / 60);

const buildSliderFields = (container, defs) => {
  container.innerHTML = '';
  for (const f of defs) {
    const card = document.createElement('div');
    card.className = 'adm-slider-card';
    card.innerHTML = `
      <div class="adm-slider-top">
        <label for="num-${f.key}">${f.label}</label>
        <input id="num-${f.key}" class="adm-num-input" type="number" min="${f.min}" max="${f.max}" step="${f.step}" data-key="${f.key}">
      </div>
      <input id="rng-${f.key}" class="adm-range" type="range" min="${f.min}" max="${f.max}" step="${f.step}" data-key="${f.key}">
      <div class="adm-slider-hint">Phạm vi: ${f.min} – ${f.max} ${f.unit}</div>
    `;
    container.appendChild(card);
  }
};

buildSliderFields(el('sliders-combat'), COMBAT_FIELDS);
buildSliderFields(el('sliders-handling'), HANDLING_FIELDS);

let toastTimer = null;
const showToast = (msg) => {
  const t = el('adm-toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.hidden = true;
  }, 2600);
};

const renderKpis = () => {
  const ids = Object.keys(weapons);
  const modCount = ids.filter(isWeaponModified).length;
  let topWeapon = weapons[ids[0]];
  for (const id of ids) {
    if (calcDps(weapons[id]) > calcDps(topWeapon)) topWeapon = weapons[id];
  }
  el('kpi-total').textContent = String(ids.length);
  el('kpi-modified').textContent = String(modCount);
  el('kpi-top-dps').textContent = `${topWeapon.short} (${calcDps(topWeapon)})`;
};

const renderList = () => {
  const list = el('weapon-list');
  list.innerHTML = '';
  const q = searchQuery.trim().toLowerCase();

  for (const id of Object.keys(weapons)) {
    const w = weapons[id];
    if (activeFilter === 'auto' && !w.auto) continue;
    if (activeFilter === 'semi' && w.auto) continue;
    if (q && !`${w.name} ${w.short} ${w.ammo} ${w.category} ${id}`.toLowerCase().includes(q)) {
      continue;
    }

    const mod = isWeaponModified(id);
    const isMythic = w.rarity === 'mythic';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `adm-witem${isMythic ? ' is-mythic' : ''}${id === selectedId ? ' is-selected' : ''}`;
    btn.innerHTML = `
      <div class="adm-witem-top">
        <strong>${w.short} · ${w.name.replace(w.short, '').trim() || w.name}</strong>
        <span>
          ${isMythic ? '<span class="adm-witem-mythic">HIẾM</span>' : ''}
          ${mod ? '<span class="adm-witem-mod">Đã sửa</span>' : ''}
        </span>
      </div>
      <div class="adm-witem-sub">
        <span>${w.ammo} · ${w.auto ? 'Auto' : 'Single'}</span>
        <span>DPS ${calcDps(w)}</span>
      </div>
    `;
    btn.addEventListener('click', () => {
      selectedId = id;
      renderList();
      renderEditor();
    });
    list.appendChild(btn);
  }
};

const renderMetrics = (w) => {
  const dps = calcDps(w);
  const perShot = w.dmg * w.pellets;
  const magDmg = Math.round(perShot * w.mag);
  const stk = Math.max(1, Math.ceil(100 / Math.max(1, perShot)));
  const dumpSec = (w.mag / (w.rpm / 60)).toFixed(1);

  el('m-dps').textContent = String(dps);
  el('m-magdmg').textContent = magDmg.toLocaleString('vi-VN');
  el('m-stk').textContent = `${stk} phát`;
  el('m-dump').textContent = `${dumpSec}s`;

  const dmgPct = Math.min(100, Math.round((perShot / 140) * 100));
  const rpmPct = Math.min(100, Math.round((w.rpm / 1000) * 100));
  const ctrlPct = Math.max(5, Math.min(100, Math.round(100 - (w.recoilV * 14 + w.recoilH * 22))));
  const rngPct = Math.min(100, Math.round((w.ideal / 150) * 100));

  el('bar-dmg-val').textContent = `${perShot} DMG`;
  el('bar-dmg').style.width = `${dmgPct}%`;
  el('bar-rpm-val').textContent = `${w.rpm} RPM`;
  el('bar-rpm').style.width = `${rpmPct}%`;
  el('bar-ctrl-val').textContent = `${ctrlPct}%`;
  el('bar-ctrl').style.width = `${ctrlPct}%`;
  el('bar-rng-val').textContent = `${w.ideal}m`;
  el('bar-rng').style.width = `${rngPct}%`;
};

const renderEditor = () => {
  const w = weapons[selectedId];
  if (!w) return;

  const isMythic = w.rarity === 'mythic';
  el('ed-id').textContent = w.id.toUpperCase();
  el('ed-id').className = `adm-chip ${isMythic ? 'adm-chip-mythic' : 'adm-chip-amber'}`;
  el('ed-category').textContent = w.category;
  el('ed-category').className = `adm-chip ${isMythic ? 'adm-chip-mythic' : ''}`;
  const mod = isWeaponModified(selectedId);
  el('ed-status').textContent = mod ? 'Đã tùy chỉnh' : 'Mặc định';
  el('ed-status').className = `adm-chip ${mod ? 'adm-chip-amber' : 'adm-chip-muted'}`;
  el('ed-title').textContent = w.name;

  const form = el('weapon-form');
  form.elements.name.value = w.name;
  form.elements.short.value = w.short;
  form.elements.ammo.value = w.ammo;
  form.elements.auto.value = String(!!w.auto);

  for (const key of ALL_NUMERIC_KEYS) {
    const numEl = el(`num-${key}`);
    const rngEl = el(`rng-${key}`);
    if (numEl) numEl.value = w[key];
    if (rngEl) rngEl.value = w[key];
  }

  renderMetrics(w);
  preview3d?.setWeapon(selectedId, w);
  syncSfxUI();
};

const saveAllToStorage = () => {
  const overrides = {};
  for (const id of Object.keys(weapons)) {
    const diff = {};
    for (const key of EDITABLE_KEYS) {
      if (weapons[id][key] !== DEFAULT_WEAPONS[id][key]) {
        diff[key] = weapons[id][key];
      }
    }
    if (Object.keys(diff).length > 0) {
      overrides[id] = diff;
    }
  }
  if (Object.keys(overrides).length === 0) {
    localStorage.removeItem(WEAPON_STORAGE_KEY);
  } else {
    localStorage.setItem(WEAPON_STORAGE_KEY, JSON.stringify(overrides));
  }
  renderKpis();
  renderList();
  renderEditor();
};

// Bind Form Events
const form = el('weapon-form');
form.addEventListener('input', (e) => {
  const target = e.target;
  const w = weapons[selectedId];
  if (!w) return;

  const key = target.dataset.key || target.name;
  if (!key) return;

  if (key === 'name' || key === 'short' || key === 'ammo') {
    w[key] = target.value;
    if (key === 'name') el('ed-title').textContent = w.name;
  } else if (key === 'auto') {
    w.auto = target.value === 'true';
  } else if (ALL_NUMERIC_KEYS.includes(key)) {
    const val = parseFloat(target.value);
    if (!Number.isFinite(val)) return;
    w[key] = val;
    const other = target.type === 'range' ? el(`num-${key}`) : el(`rng-${key}`);
    if (other) other.value = val;
  }

  renderMetrics(w);
  preview3d?.updateStats(w);
  renderKpis();
  renderList();
});

// 3D Stage Controls (Test Fire, Auto-Spin, Reset Camera)
const fireBtn = el('btn-test-fire');
if (fireBtn && preview3d) {
  fireBtn.addEventListener('pointerdown', () => preview3d.setFiring(true));
  const stopFire = () => preview3d.setFiring(false);
  fireBtn.addEventListener('pointerup', stopFire);
  fireBtn.addEventListener('pointerleave', stopFire);
  fireBtn.addEventListener('pointercancel', stopFire);
}

const reloadTestBtn = el('btn-test-reload');
if (reloadTestBtn) {
  reloadTestBtn.addEventListener('click', () => {
    playWeaponReload(selectedId, { volume: 0.95 });
  });
}

const hsTestBtn = el('btn-test-hs');
if (hsTestBtn) {
  hsTestBtn.addEventListener('click', () => {
    playHeadshotSfx({ volume: 1.0, helmet: true });
    playKillAnnouncer(true, 1, { volume: 0.9 });
  });
}

const dkTestBtn = el('btn-test-dk');
if (dkTestBtn) {
  const streakLabels = ['Double Kill', 'Triple Kill', 'Ultra Kill', 'Monster Kill', 'Rampage', 'Godlike'];
  let streakStep = 0;
  dkTestBtn.addEventListener('click', () => {
    const streakVal = streakStep + 2;
    playKillAnnouncer(false, streakVal, { volume: 1.0 });
    dkTestBtn.textContent = `⚡ ${streakLabels[streakStep]}`;
    streakStep = (streakStep + 1) % streakLabels.length;
  });
}

const supBtn = el('btn-suppressed');
let suppressedOn = false;
if (supBtn && preview3d) {
  supBtn.addEventListener('click', () => {
    suppressedOn = !suppressedOn;
    preview3d.setSuppressed(suppressedOn);
    supBtn.classList.toggle('is-on', suppressedOn);
    supBtn.setAttribute('aria-pressed', String(suppressedOn));
    supBtn.textContent = suppressedOn ? '🔇 Giảm thanh: Bật' : '🔇 Giảm thanh: Tắt';
  });
}

const spinBtn = el('btn-auto-spin');
if (spinBtn && preview3d) {
  spinBtn.addEventListener('click', () => {
    autoSpinOn = !autoSpinOn;
    preview3d.setAutoSpin(autoSpinOn);
    spinBtn.classList.toggle('is-on', autoSpinOn);
    spinBtn.setAttribute('aria-pressed', String(autoSpinOn));
    spinBtn.textContent = autoSpinOn ? '⟳ Xoay: Bật' : '⟳ Xoay: Tắt';
  });
}

const resetCamBtn = el('btn-reset-cam');
if (resetCamBtn && preview3d) {
  resetCamBtn.addEventListener('click', () => preview3d.resetView());
}

// Custom Real Gunshot Audio Upload (MP3 / WAV / OGG -> IndexedDB, synced with /play.html)
const sfxInput = el('input-sfx-file');
const sfxLabel = el('sfx-upload-label');
const clearSfxBtn = el('btn-clear-sfx');

const syncSfxUI = () => {
  const customName = getCustomWeaponAudioName(selectedId);
  if (sfxLabel) {
    sfxLabel.textContent = customName ? `🎵 ${customName}` : '🎵 Nạp tiếng (.mp3/.wav)';
  }
  if (clearSfxBtn) {
    clearSfxBtn.hidden = !customName;
  }
};

if (sfxInput) {
  sfxInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await saveCustomWeaponAudio(selectedId, file);
      syncSfxUI();
      preview3d?.triggerShot();
      showToast(`Đã nạp tiếng thật "${file.name}" cho ${weapons[selectedId].short} (áp dụng cả trong game)!`);
    } catch {
      showToast('Không thể đọc file âm thanh này.');
    }
    e.target.value = '';
  });
}

if (clearSfxBtn) {
  clearSfxBtn.addEventListener('click', async () => {
    await clearCustomWeaponAudio(selectedId);
    syncSfxUI();
    showToast(`Đã trả ${weapons[selectedId].short} về tiếng súng mặc định.`);
  });
}

loadCustomWeaponAudioList().then(syncSfxUI);

el('btn-save').addEventListener('click', () => {
  saveAllToStorage();
  showToast(`Đã lưu ${weapons[selectedId].name} — vào game (/play.html) sẽ áp dụng ngay!`);
});

el('btn-reset-one').addEventListener('click', () => {
  weapons[selectedId] = structuredClone(DEFAULT_WEAPONS[selectedId]);
  saveAllToStorage();
  showToast(`Đã khôi phục mặc định cho ${weapons[selectedId].short}.`);
});

el('btn-reset-all').addEventListener('click', () => {
  weapons = cloneDefaults();
  localStorage.removeItem(WEAPON_STORAGE_KEY);
  renderKpis();
  renderList();
  renderEditor();
  showToast('Đã khôi phục toàn bộ 7 khẩu súng về thông số gốc.');
});

document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const w = weapons[selectedId];
    const p = btn.dataset.preset;
    if (p === 'laser') {
      w.recoilV = 0.08;
      w.recoilH = 0.05;
      w.ads = 0.01;
      w.hip = 0.4;
      showToast(`Đã áp dụng Preset Không giật cho ${w.short} (nhấn Lưu để áp dụng).`);
    } else if (p === 'op') {
      w.dmg = Math.min(200, Math.round(w.dmg * 2));
      w.rpm = Math.min(1500, Math.round(w.rpm * 1.4));
      w.mag = Math.min(200, Math.round(w.mag * 2));
      w.reload = Math.max(0.6, +(w.reload * 0.6).toFixed(1));
      showToast(`Đã áp dụng Preset Siêu cấp cho ${w.short} (nhấn Lưu để áp dụng).`);
    }
    renderEditor();
    renderKpis();
    renderList();
  });
});

// Search & Filter
el('weapon-search').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderList();
});

document.querySelectorAll('.adm-filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter || 'all';
    document.querySelectorAll('.adm-filter').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderList();
  });
});

// Export / Import JSON
el('btn-export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(weapons, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'actionduck-weapons.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Đã xuất file actionduck-weapons.json.');
});

el('input-import').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    let count = 0;
    for (const id of Object.keys(weapons)) {
      if (parsed[id] && typeof parsed[id] === 'object') {
        for (const k of EDITABLE_KEYS) {
          if (parsed[id][k] !== undefined) weapons[id][k] = parsed[id][k];
        }
        count++;
      }
    }
    saveAllToStorage();
    showToast(`Đã nhập và lưu cấu hình cho ${count} vũ khí!`);
  } catch {
    showToast('File JSON không hợp lệ.');
  }
  e.target.value = '';
});

// Initial render
renderKpis();
renderList();
renderEditor();
