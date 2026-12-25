import { playWeaponGunshot, playWeaponReload, playHeadshotSfx, playKillAnnouncer } from './audio/weapon-sfx.js';
import { getWeaponIconUrl } from './ui/weapon-icons.js';
import { getItemIconSvg } from './ui/item-icons.js';

// Đăng ký bộ tiếng súng, nạp đạn, headshot, multi-kill & icon vũ khí/vật phẩm cho HUD & Túi đồ
globalThis.__playWeaponSfx = playWeaponGunshot;
globalThis.__playWeaponReload = playWeaponReload;
globalThis.__playHeadshotSfx = playHeadshotSfx;
globalThis.__playKillAnnouncer = playKillAnnouncer;
globalThis.__getWeaponIcon = getWeaponIconUrl;
globalThis.__getItemIcon = getItemIconSvg;

// 1. Nhạc nền sảnh chờ 3D (tự động tắt khi vào trận để nghe rõ tiếng súng/bước chân)
const initLobbyBgm = () => {
  const menu = document.getElementById('menu');
  const btn = document.getElementById('bgm-btn');
  const miniBtn = document.getElementById('l-bgm-mini');
  const volInput = document.getElementById('volume');
  if (!menu) return;

  const audio = new Audio('./assets/audio/bgm-actionduck.mp3');
  audio.loop = true;

  const getTargetVolume = () => {
    const v = volInput ? parseFloat(volInput.value) : 0.8;
    return Math.max(0, Math.min(1, (Number.isFinite(v) ? v : 0.8) * 0.5));
  };
  audio.volume = getTargetVolume();

  let muted = localStorage.getItem('ad_bgm_muted') === '1';

  const syncBtn = () => {
    const playing = !audio.paused && !muted;
    if (btn) {
      btn.style.borderColor = playing ? 'var(--amber)' : '';
      btn.style.color = playing ? 'var(--amber)' : '';
      btn.title = playing ? 'Đang phát nhạc nền (nhấn để tắt)' : 'Nhạc nền đang tắt (nhấn để bật)';
    }
    if (miniBtn) {
      miniBtn.textContent = playing ? '🔊' : '🔇';
    }
  };

  const isMenuVisible = () => !menu.classList.contains('hidden');

  const syncPlayback = () => {
    if (!muted && isMenuVisible()) {
      audio.volume = getTargetVolume();
      audio.play().then(syncBtn).catch(syncBtn);
    } else {
      audio.pause();
      syncBtn();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    muted = !muted;
    localStorage.setItem('ad_bgm_muted', muted ? '1' : '0');
    syncPlayback();
  };

  if (btn) btn.addEventListener('click', toggleMute);
  if (miniBtn) miniBtn.addEventListener('click', toggleMute);

  if (volInput) {
    volInput.addEventListener('input', () => {
      audio.volume = getTargetVolume();
    });
  }

  const observer = new MutationObserver(syncPlayback);
  observer.observe(menu, { attributes: true, attributeFilter: ['class'] });

  syncPlayback();
  const unlock = () => {
    if (!muted && isMenuVisible() && audio.paused) {
      syncPlayback();
    }
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
};

// 2. Điều khiển các ngăn kéo & thẻ chọn Map của sảnh chờ PUBG-style
const initLobbyUI = () => {
  const wardrobe = document.getElementById('l-panel-wardrobe');
  const mapPanel = document.getElementById('l-panel-map');
  const toast = document.getElementById('l-toast');
  const mapSummary = document.getElementById('l-map-summary');
  const mapThumb = document.getElementById('l-map-thumb');

  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2800);
  };

  const closeAllPanels = () => {
    wardrobe?.classList.add('hidden');
    mapPanel?.classList.add('hidden');
  };

  document.querySelectorAll('[data-toggle-panel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-toggle-panel');
      if (target === 'wardrobe' && wardrobe) {
        const wasHidden = wardrobe.classList.contains('hidden');
        closeAllPanels();
        if (wasHidden) wardrobe.classList.remove('hidden');
      } else if (target === 'map' && mapPanel) {
        const wasHidden = mapPanel.classList.contains('hidden');
        closeAllPanels();
        if (wasHidden) mapPanel.classList.remove('hidden');
      }
    });
  });

  document.querySelectorAll('[data-close-panels]').forEach((btn) => {
    btn.addEventListener('click', closeAllPanels);
  });

  if (mapPanel) {
    mapPanel.addEventListener('click', (e) => {
      if (e.target === mapPanel) closeAllPanels();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllPanels();
  });

  document.querySelectorAll('[data-lobby-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(btn.getAttribute('data-lobby-toast') || '');
    });
  });

  // Đồng bộ thẻ "chọn map" góc dưới phải theo trạng thái thực của engine
  const MAP_NAMES = { normal: 'Cổ điển (1.6 km)', large: 'Viễn chinh (2.4 km)' };
  const WX_NAMES = {
    random: 'Ngẫu nhiên',
    clear: 'Trời quang',
    dawn: 'Bình minh',
    dusk: 'Hoàng hôn',
    overcast: 'Nhiều mây',
    fog: 'Sương mù',
    rain: 'Mưa nhỏ',
  };

  const syncMapCard = () => {
    const mapVal = document.querySelector('[data-group="mapsize"] .on')?.getAttribute('data-v') || 'normal';
    const playersVal = document.querySelector('[data-group="players"] .on')?.getAttribute('data-v') || '30';
    const wxVal = document.querySelector('[data-group="weather"] .on')?.getAttribute('data-v') || 'random';
    if (mapSummary) {
      mapSummary.textContent = `${MAP_NAMES[mapVal] || 'Cổ điển'} · ${playersVal} người · ${WX_NAMES[wxVal] || 'Ngẫu nhiên'}`;
    }
    if (mapThumb) {
      mapThumb.src = mapVal === 'large' ? './assets/landing/card-expedition.jpg' : './assets/landing/preview-classic.png';
    }
  };

  document.querySelectorAll('[data-group] button').forEach((btn) => {
    btn.addEventListener('click', () => setTimeout(syncMapCard, 20));
  });
  setTimeout(syncMapCard, 400);
  setTimeout(syncMapCard, 1500);
};

// 3. Phím tắt Ctrl + P để ẩn / hiện toàn bộ UI (chế độ quay phim / chụp ảnh sạch)
const initUiToggleShortcut = () => {
  const hint = document.createElement('div');
  hint.id = 'ui-toggle-hint';
  document.body.appendChild(hint);
  let timer = null;

  const flashHint = (text) => {
    hint.textContent = text;
    hint.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => hint.classList.remove('show'), 1400);
  };

  window.addEventListener(
    'keydown',
    (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        e.stopPropagation();
        const hidden = document.documentElement.classList.toggle('ui-hidden');
        flashHint(hidden ? 'Đã ẩn UI · Nhấn Ctrl + P để hiện lại' : 'Đã hiện lại UI');
      }
    },
    true
  );
};

initLobbyBgm();
initLobbyUI();
initUiToggleShortcut();

// 4. Khởi chạy game engine 3D (Three.js + gameplay)
import('./game/engine.js').catch((err) => {
  console.error('Failed to load game engine:', err);
  const txt = document.getElementById('loadtxt');
  if (txt) {
    txt.textContent = 'Tải game thất bại: ' + err.message;
  }
});
