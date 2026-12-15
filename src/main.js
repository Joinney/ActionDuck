import './styles/base.css';
import './styles/menu.css';
import './styles/hud.css';
import './styles/touch.css';

// Khởi chạy game engine 3D (Three.js + gameplay)
import('./game/engine.js').catch((err) => {
  console.error('Failed to load game engine:', err);
  const txt = document.getElementById('loadtxt');
  if (txt) {
    txt.textContent = 'Tải game thất bại: ' + err.message;
  }
});
