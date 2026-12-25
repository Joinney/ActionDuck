import * as THREE from 'three';
import { buildWeaponGroup } from '../admin/weapon-preview-3d.js';

const iconCache = new Map();
let offRenderer = null;
let offScene = null;
let offCamera = null;

function ensureRenderer() {
  if (offRenderer) return true;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 84;
    offRenderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    offRenderer.setPixelRatio(1);
    offRenderer.setSize(240, 84, false);
    offRenderer.setClearColor(0x000000, 0);
    offRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    offRenderer.toneMappingExposure = 1.55;

    offScene = new THREE.Scene();
    offCamera = new THREE.PerspectiveCamera(22, 260 / 88, 0.05, 30);
    offCamera.position.set(1.88, 0.08, 0.06);
    offCamera.lookAt(0, 0, 0);

    offScene.add(new THREE.AmbientLight(0xf0f4ff, 1.15));
    const key = new THREE.DirectionalLight(0xfff4de, 2.4);
    key.position.set(3, 3.5, 2.2);
    offScene.add(key);

    const rim = new THREE.DirectionalLight(0xf2b441, 1.4);
    rim.position.set(-2.5, 2.2, -2.5);
    offScene.add(rim);

    const fill = new THREE.DirectionalLight(0x88b8ff, 0.9);
    fill.position.set(1.5, -2.0, -1.5);
    offScene.add(fill);
    return true;
  } catch {
    return false;
  }
}

/**
 * Render a crisp transparent-background side-profile cut-out PNG data URL
 * directly from the weapon's 3D model, cached per weapon ID.
 */
export function getWeaponIconUrl(id) {
  if (!id) return '';
  if (iconCache.has(id)) return iconCache.get(id);
  if (!ensureRenderer()) return '';

  const { wrapper } = buildWeaponGroup(id);
  // Orient side-profile pointing right (+Z -> left, -Z muzzle -> right)
  wrapper.rotation.set(0, Math.PI, 0);
  // Slightly scale pistol so it looks proportional in the slot
  const s = id === 'pistol' ? 0.85 : 1.18;
  wrapper.scale.multiplyScalar(s);

  offScene.add(wrapper);
  offRenderer.render(offScene, offCamera);
  const url = offRenderer.domElement.toDataURL('image/png');
  offScene.remove(wrapper);
  wrapper.traverse((obj) => {
    if (obj.isMesh && obj.geometry) obj.geometry.dispose();
  });

  iconCache.set(id, url);
  return url;
}
