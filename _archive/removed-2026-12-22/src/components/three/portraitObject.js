/**
 * Interim "3D portrait object".
 *
 * Built from a single photograph, so it does NOT reconstruct the person in
 * 3D. It is an honest physical object: the original photograph mounted on
 * the front of a lacquered block (aspect ratio preserved, no generated
 * detail), an engraved name plate on the back, standing on a stone plinth.
 * It has real geometry, PBR materials and casts real shadows.
 *
 * Replace per person with a scanned GLB via `model` in people.js.
 */
import {
  CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const PHOTO_HEIGHT = 1.62;
const FRAME = 0.055;
const DEPTH = 0.11;
const PLINTH_H = 0.46;

const PALETTE = {
  dark: { lacquer: 0x141a28, stone: 0x1a2030, brass: 0xbd6320 },
  light: { lacquer: 0x1e2535, stone: 0xb9b3a8, brass: 0xbd6320 },
};

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

/**
 * Downscales to the GPU budget, applies the display inset (if any) by
 * cropping the source rectangle. Pixel values are left untouched so the
 * photograph is shown exactly as supplied.
 */
function preparePhoto(img, portrait, maxSize) {
  const inset = portrait.inset || 1;
  const [ox, oy] = (portrait.origin || '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
  const sw = img.naturalWidth / inset;
  const sh = img.naturalHeight / inset;
  const sx = (img.naturalWidth - sw) * ox;
  const sy = (img.naturalHeight - sh) * oy;
  const scale = Math.min(1, maxSize / Math.max(sw, sh));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(sw * scale);
  canvas.height = Math.round(sh * scale);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function fitText(ctx, text, maxWidth, size, weight, family) {
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${family}`;
    s -= 4;
  } while (ctx.measureText(text).width > maxWidth && s > 24);
}

/** Engraved plate (back face, or front when no photograph exists). */
function drawPlate(canvas, { initials, name, number, caption, siteName }) {
  const ctx = canvas.getContext('2d');
  const { width: w, height: h } = canvas;
  const serif = '"Cormorant Garamond", Georgia, serif';
  const sans = 'Manrope, system-ui, sans-serif';
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#0d1220';
  ctx.fillRect(0, 0, w, h);

  // subtle brushed texture
  ctx.globalAlpha = 0.05;
  for (let y = 0; y < h; y += 3) { ctx.fillStyle = y % 6 ? '#000' : '#fff'; ctx.fillRect(0, y, w, 1); }
  ctx.globalAlpha = 1;

  const inset = w * 0.06;
  ctx.strokeStyle = 'rgba(216,120,48,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '6px';
  ctx.fillStyle = 'rgba(216,120,48,0.85)';
  ctx.font = `600 ${Math.round(w * 0.028)}px ${sans}`;
  ctx.fillText(siteName, w / 2, inset + h * 0.07);

  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.fillStyle = 'rgba(216,120,48,0.9)';
  ctx.font = `300 ${Math.round(w * 0.3)}px ${serif}`;
  ctx.fillText(initials, w / 2, h * 0.4);

  ctx.fillStyle = '#e4e0d8';
  fitText(ctx, name, w - inset * 3, Math.round(w * 0.1), 400, serif);
  ctx.fillText(name, w / 2, h * 0.62);

  if ('letterSpacing' in ctx) ctx.letterSpacing = '5px';
  ctx.fillStyle = '#8a909c';
  ctx.font = `600 ${Math.round(w * 0.024)}px ${sans}`;
  ctx.fillText(number.toUpperCase(), w / 2, h * 0.7);
  ctx.fillStyle = 'rgba(216,120,48,0.7)';
  ctx.fillText(caption.toUpperCase(), w / 2, h - inset - h * 0.06);
}

/**
 * @param {object} opts
 * @param {object} opts.person   directory person (name, initials, number, portrait)
 * @param {object} opts.labels   { number, pending, siteName, portraitPending }
 * @param {number} opts.maxTextureSize
 * @param {number} opts.anisotropy
 */
export async function buildPortraitObject({ person, labels, maxTextureSize = 2048, anisotropy = 4 }) {
  if (document.fonts?.load) {
    await Promise.allSettled([
      document.fonts.load('300 120px "Cormorant Garamond"'),
      document.fonts.load('400 120px "Cormorant Garamond"'),
      document.fonts.load('600 24px Manrope'),
    ]);
  }

  const p = person.portrait;
  const aspect = p ? p.width / p.height : 0.8;
  const photoW = PHOTO_HEIGHT * aspect;
  const blockW = photoW + FRAME * 2;
  const blockH = PHOTO_HEIGHT + FRAME * 2;

  const group = new Group();
  group.name = `portrait-object:${person.id}`;
  const disposables = [];

  /* Materials */
  const lacquer = new MeshStandardMaterial({ roughness: 0.7, metalness: 0 });
  const stone = new MeshStandardMaterial({ roughness: 0.82, metalness: 0 });
  const brass = new MeshStandardMaterial({ metalness: 0.6, roughness: 0.55 });

  /* Plinth */
  const plinthW = Math.max(blockW + 0.34, 1.3);
  const plinth = new Mesh(new RoundedBoxGeometry(plinthW, PLINTH_H, 0.66, 4, 0.03), stone);
  plinth.position.y = PLINTH_H / 2;
  group.add(plinth);

  const inlay = new Mesh(new RoundedBoxGeometry(plinthW * 0.995, 0.018, 0.665, 2, 0.006), brass);
  inlay.position.y = PLINTH_H - 0.05;
  group.add(inlay);

  /* Block */
  const block = new Mesh(new RoundedBoxGeometry(blockW, blockH, DEPTH, 5, 0.018), lacquer);
  block.position.y = PLINTH_H + blockH / 2;
  group.add(block);

  /* Front: the original photograph (or a monogram plate when none exists) */
  let frontMap;
  if (p) {
    const img = await loadImage(p.src);
    frontMap = new CanvasTexture(preparePhoto(img, p, maxTextureSize));
  } else {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = Math.round(1024 / aspect);
    drawPlate(c, { initials: person.initials, name: person.name, number: labels.number, caption: labels.portraitPending, siteName: labels.siteName });
    frontMap = new CanvasTexture(c);
  }
  frontMap.colorSpace = SRGBColorSpace;
  frontMap.anisotropy = anisotropy;
  disposables.push(frontMap);

  const photoMat = new MeshBasicMaterial({
    // Unlit and not tone-mapped: the photograph is displayed at its original
    // pixel values, with no added glow, gloss or exposure change.
    map: frontMap, toneMapped: false, fog: false,
  });
  const photo = new Mesh(new PlaneGeometry(photoW, PHOTO_HEIGHT), photoMat);
  photo.position.set(0, block.position.y, DEPTH / 2 + 0.0015);
  photo.castShadow = false;
  group.add(photo);

  /* Back: engraved plate (language-aware, redrawn on change) */
  const plateCanvas = document.createElement('canvas');
  plateCanvas.width = 1024;
  plateCanvas.height = Math.round(1024 / aspect);
  const plateMap = new CanvasTexture(plateCanvas);
  plateMap.colorSpace = SRGBColorSpace;
  plateMap.anisotropy = anisotropy;
  const plateMat = new MeshStandardMaterial({ map: plateMap, roughness: 0.8, metalness: 0 });
  const plate = new Mesh(new PlaneGeometry(photoW, PHOTO_HEIGHT), plateMat);
  plate.position.set(0, block.position.y, -DEPTH / 2 - 0.0015);
  plate.rotation.y = Math.PI;
  plate.castShadow = false;
  group.add(plate);

  function setLabels(next) {
    drawPlate(plateCanvas, { initials: person.initials, name: person.name, number: next.number, caption: next.pending, siteName: next.siteName });
    plateMap.needsUpdate = true;
  }
  setLabels(labels);

  group.userData.kind = 'portrait-object';
  group.userData.setLabels = setLabels;
  group.userData.setTheme = (theme) => {
    const c = PALETTE[theme] || PALETTE.dark;
    lacquer.color.set(c.lacquer);
    stone.color.set(c.stone);
    brass.color.set(c.brass);
  };
  return group;
}
