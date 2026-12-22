import * as THREE from 'three';
import type { HeroTheme } from './scene-config';

export function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(c: HTMLCanvasElement, srgb = true) {
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Low-frequency wear for the rubber floor: smoother, shinier traffic patches. */
export function wearTexture() {
  const size = 256, c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e0e0e0'; g.fillRect(0, 0, size, size);
  const r = rng(19);
  for (let i = 0; i < 90; i++) {
    const v = 150 + Math.floor(r() * 90);
    g.fillStyle = `rgba(${v},${v},${v},0.16)`;
    const x = r() * size, y = r() * size, w = 20 + r() * 90, h = 12 + r() * 60, a = r() * 3;
    // Drawn at every wrap offset so the map tiles without seams.
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
      g.beginPath(); g.ellipse(x + dx, y + dy, w, h, a, 0, Math.PI * 2); g.fill();
    }
  }
  const tex = canvasTexture(c, false);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Diamond knurl for the bar shaft (bump only). */
export function knurlTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff'; g.fillRect(0, 0, 32, 32);
  g.strokeStyle = '#000'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(32, 32); g.moveTo(32, 0); g.lineTo(0, 32); g.stroke();
  const tex = canvasTexture(c, false);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 70);
  return tex;
}

/** Bumper plate face: moulded weight lettering on the label band of the lathe profile (rows 2–3 of 13). */
export function plateTexture(label: string) {
  const W = 1024, rows = 13, rowH = 40, H = rows * rowH, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1c1d1d'; g.fillRect(0, 0, W, H);
  // Outer rim faces read as slightly worn rubber.
  g.fillStyle = '#232424'; g.fillRect(0, H - 7 * rowH, W, rowH * 2);
  const band = H - 3 * rowH;
  g.fillStyle = '#9a9a94';
  g.font = `700 ${rowH * 0.78}px "Segoe UI", Arial, sans-serif`;
  g.textBaseline = 'middle';
  for (const u of [0.04, 0.54]) {
    g.textAlign = 'left';
    g.fillText(label, u * W, band + rowH / 2);
  }
  g.fillStyle = '#6f706c';
  for (const u of [0.32, 0.82]) g.fillRect(u * W, band + rowH * 0.42, 70, rowH * 0.16);
  const tex = canvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/** Neutral treadmill console UI (no product branding: Aureon does not supply equipment). */
function drawConsole(g: CanvasRenderingContext2D, t: number) {
  g.fillStyle = '#04100d'; g.fillRect(0, 0, 256, 128);
  const dial = 1 - 0.15 * (1 - Math.cos(t * 0.35));
  g.strokeStyle = '#163f36'; g.lineWidth = 6;
  g.beginPath(); g.arc(70, 64, 34, Math.PI * 0.8, Math.PI * 2.2); g.stroke();
  g.strokeStyle = '#2f8f7a';
  g.beginPath(); g.arc(70, 64, 34, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * dial)); g.stroke();
  g.fillStyle = '#5fd0b4';
  for (let i = 0; i < 9; i++) {
    const h = Math.min(50, Math.max(6, 10 + ((i * 37) % 40) + 12 * (Math.sin(t * 1.6 + i * 0.8) - Math.sin(i * 0.8))));
    g.fillRect(130 + i * 12, 96 - h, 7, h);
  }
  g.fillRect(130, 26, 96, 6); g.fillStyle = '#2f8f7a'; g.fillRect(130, 38, 60, 4);
}

export function consoleTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  drawConsole(c.getContext('2d')!, 0);
  return canvasTexture(c);
}

/** Exterior seen through the window band: layered street of buildings in atmospheric haze, dusk or daylight. */
export function exteriorTexture(theme: HeroTheme) {
  const W = 2048, H = 768, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const dark = theme === 'dark';
  const sky = g.createLinearGradient(0, 0, 0, H);
  if (dark) { sky.addColorStop(0, '#0b151d'); sky.addColorStop(0.5, '#172833'); sky.addColorStop(0.8, '#2f3b40'); sky.addColorStop(1, '#3b3631'); }
  else { sky.addColorStop(0, '#c4d3d8'); sky.addColorStop(0.55, '#dfe6e4'); sky.addColorStop(1, '#efede6'); }
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const r = rng(dark ? 3 : 4);
  const horizon = H * 0.84;
  const layers = dark
    ? [{ tone: '#1c2a32', win: 0.12, a: 0.2, blur: 1.6, hMin: 260, hVar: 220, wMin: 120 }, { tone: '#121c22', win: 0.17, a: 0.34, blur: 0.9, hMin: 150, hVar: 200, wMin: 90 }, { tone: '#0a1014', win: 0.22, a: 0.45, blur: 0.5, hMin: 70, hVar: 120, wMin: 140 }]
    : [{ tone: '#d6dcd9', win: 1, a: 0.06, blur: 2.2, hMin: 260, hVar: 220, wMin: 120 }, { tone: '#c9cfcb', win: 1, a: 0.1, blur: 1.2, hMin: 150, hVar: 200, wMin: 90 }, { tone: '#bcc2bd', win: 1, a: 0.12, blur: 0.6, hMin: 70, hVar: 120, wMin: 140 }];
  // Each depth layer is drawn on its own canvas and composited once with its blur (per-rect filters stall the CPU).
  const layer = document.createElement('canvas');
  layer.width = W; layer.height = H;
  const lg = layer.getContext('2d')!;
  for (const L of layers) {
    lg.clearRect(0, 0, W, H);
    let x = -30;
    while (x < W) {
      const w = L.wMin + r() * 160, h = L.hMin + r() * L.hVar, top = horizon - h;
      lg.fillStyle = L.tone; lg.fillRect(x, top, w, h + 6);
      const cw = 4, ch = 5, gx = 3, gy = 6;
      for (let wx = x + 8; wx < x + w - cw - 6; wx += cw + gx) for (let wy = top + 10; wy < horizon - ch - 6; wy += ch + gy) {
        if (r() > L.win) continue;
        if (dark) lg.fillStyle = `rgba(255,${196 + Math.floor(r() * 40)},${130 + Math.floor(r() * 60)},${L.a * (0.4 + r() * 0.6)})`;
        else lg.fillStyle = `rgba(60,76,82,${L.a * (0.6 + r() * 0.6)})`;
        lg.fillRect(wx, wy, cw, ch);
      }
      x += w + 4 + r() * 30;
    }
    g.filter = `blur(${L.blur}px)`; g.drawImage(layer, 0, 0); g.filter = 'none';
    // Atmospheric haze between depth layers.
    const haze = g.createLinearGradient(0, horizon - 420, 0, horizon);
    haze.addColorStop(0, dark ? 'rgba(47,59,64,0)' : 'rgba(233,236,231,0)');
    haze.addColorStop(1, dark ? 'rgba(47,59,64,0.32)' : 'rgba(233,236,231,0.5)');
    g.fillStyle = haze; g.fillRect(0, 0, W, horizon);
  }
  lg.clearRect(0, 0, W, H);
  lg.fillStyle = dark ? '#070b0a' : '#8e9a87';
  for (let x = 0; x < W; x += 14) { const h = 26 + Math.sin(x * 0.021) * 8 + r() * 10; lg.fillRect(x, horizon - h, 16, h + 30); }
  g.filter = 'blur(1.5px)'; g.drawImage(layer, 0, 0); g.filter = 'none';
  g.fillStyle = dark ? '#151816' : '#d3cfc4'; g.fillRect(0, horizon + 6, W, H);
  if (dark) for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,214,160,${0.35 + r() * 0.4})`; g.fillRect(r() * W, horizon - 40 - r() * 8, 2, 2); }
  return canvasTexture(c);
}
