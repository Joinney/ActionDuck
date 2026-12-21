// 1. Sticky Header Scroll State
const header = document.getElementById('ad-header');
const updateHeader = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
};
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// 2. Mobile Navigation Drawer
const menuBtn = document.getElementById('ad-menu-btn');
const drawer = document.getElementById('ad-mobile-drawer');
if (menuBtn && drawer) {
  menuBtn.addEventListener('click', () => {
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 3. Quick Deploy Modal (<dialog closedby="any"> + Safari fallback)
const modal = document.getElementById('ad-deploy-modal');
const closeBtn = document.getElementById('ad-modal-close');
const launchBtn = document.getElementById('ad-launch-btn');
const qualityButtons = Array.from(document.querySelectorAll('[data-quality]'));

let selectedQuality = localStorage.getItem('ez_q') || 'high';

const syncQualityUI = () => {
  qualityButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.quality === selectedQuality);
  });
};
syncQualityUI();

qualityButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedQuality = btn.dataset.quality || 'high';
    syncQualityUI();
  });
});

document.querySelectorAll('[data-open-deploy]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (modal && typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      window.location.href = './play.html';
    }
  });
});

if (closeBtn && modal) {
  closeBtn.addEventListener('click', () => modal.close());
}

// Fallback light-dismiss for browsers without <dialog closedby> support
if (modal && !('closedBy' in HTMLDialogElement.prototype)) {
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) modal.close();
  });
}

if (launchBtn) {
  launchBtn.addEventListener('click', () => {
    localStorage.setItem('ez_q', selectedQuality);
    window.location.href = `./play.html?q=${encodeURIComponent(selectedQuality)}`;
  });
}

// 4. Copy Share Link + Toast
const copyBtn = document.getElementById('ad-copy-link');
const toast = document.getElementById('ad-toast');
let toastTimer = null;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
};

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Đã sao chép liên kết ActionDuck!');
    } catch {
      showToast('Không thể sao chép tự động — hãy sao chép trên thanh địa chỉ.');
    }
  });
}

// 4.5. Hero Background Video Controls
const heroVideo = document.getElementById('ad-hero-video');
const videoBtn = document.getElementById('ad-video-toggle');
const videoLabel = document.getElementById('ad-video-label');

if (heroVideo) {
  const syncVideoUI = () => {
    if (!videoBtn || !videoLabel) return;
    const paused = heroVideo.paused;
    videoBtn.setAttribute('aria-pressed', String(paused));
    videoLabel.textContent = paused ? '▶ Phát tiếp' : '⏸ Tạm dừng';
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.pause();
  } else {
    heroVideo.play().catch(() => {});
  }
  syncVideoUI();

  if (videoBtn) {
    videoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (heroVideo.paused) {
        heroVideo.play().then(syncVideoUI).catch(syncVideoUI);
      } else {
        heroVideo.pause();
        syncVideoUI();
      }
    });
  }
}

// 5. Background Music (with autoplay + user-interaction fallback)
const bgmBtn = document.getElementById('ad-bgm-toggle');
const bgmLabel = document.getElementById('ad-bgm-label');
const bgmIcon = bgmBtn?.querySelector('.ad-bgm-icon');

const bgm = new Audio('./assets/audio/bgm-actionduck.mp3');
bgm.loop = true;
bgm.volume = 0.45;
bgm.preload = 'auto';

let userMuted = localStorage.getItem('ad_bgm_muted') === '1';

const syncBgmUI = () => {
  if (!bgmBtn || !bgmLabel || !bgmIcon) return;
  const playing = !bgm.paused && !bgm.muted;
  bgmBtn.classList.toggle('is-playing', playing);
  bgmBtn.setAttribute('aria-pressed', String(playing));
  bgmIcon.textContent = playing ? '🔊' : '🔇';
  bgmLabel.textContent = playing ? 'Đang phát' : 'Bật nhạc';
};

const tryPlayBgm = () => {
  if (userMuted) return;
  bgm
    .play()
    .then(syncBgmUI)
    .catch(() => {
      syncBgmUI();
    });
};

if (bgmBtn) {
  bgmBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (bgm.paused) {
      userMuted = false;
      localStorage.setItem('ad_bgm_muted', '0');
      bgm.play().then(syncBgmUI).catch(syncBgmUI);
    } else {
      userMuted = true;
      localStorage.setItem('ad_bgm_muted', '1');
      bgm.pause();
      syncBgmUI();
    }
  });
}

// Attempt immediate autoplay; if blocked by browser policy, unlock on first interaction
tryPlayBgm();
const unlockBgm = () => {
  if (!userMuted && bgm.paused) {
    tryPlayBgm();
  }
  window.removeEventListener('pointerdown', unlockBgm);
  window.removeEventListener('keydown', unlockBgm);
};
window.addEventListener('pointerdown', unlockBgm, { passive: true });
window.addEventListener('keydown', unlockBgm, { passive: true });

// 6. Scroll Reveal Fallback (only when CSS Scroll-Driven Animations are unsupported)
if (
  !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  const reveals = document.querySelectorAll('.ad-reveal');
  reveals.forEach((el) => el.classList.add('is-js-hidden'));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-js-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}
