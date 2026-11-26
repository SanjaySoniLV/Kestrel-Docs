// Draws simple placeholder "bird photos" on a canvas inside the browser.
//
// They are deliberately cartoonish: a soft background, a stylised bird shape
// and a small "placeholder" label, with blur applied for lower-quality frames
// so a sharpness ranking is still visible. No real photographs are used.

'use strict';

/**
 * Runs inside the page (via page.evaluate). Returns { [key]: base64Jpeg }.
 * @param {Object<string, {kind:string, palette:string, blur:number, variant:number}>} specs
 */
async function drawAllInPage(specs) {
  const PALETTES = {
    heron:      { sky: ['#9fb8c8', '#d9e3e6'], ground: '#6f7f5a', body: '#6c7f95', head: '#e8e8e0', beak: '#d9a531', accent: '#2b2f38' },
    blackbird:  { sky: ['#a9c4a0', '#e3ead2'], ground: '#5f7a3e', body: '#1d1d22', head: '#1d1d22', beak: '#3a3a3a', accent: '#d8392b' },
    kingfisher: { sky: ['#8fb3c9', '#dbe8ee'], ground: '#5a6b4a', body: '#4f6f9a', head: '#3f5f8a', beak: '#262626', accent: '#f2f2f2' },
    egret:      { sky: ['#7d9fb1', '#cfdde2'], ground: '#55704f', body: '#f7f7f2', head: '#f7f7f2', beak: '#1f1f1f', accent: '#e6c229' },
    sparrow:    { sky: ['#b8c6a4', '#ece9d6'], ground: '#7b6a4a', body: '#8a6a4c', head: '#7a5c40', beak: '#c9a27a', accent: '#e9dfcf' },
    killdeer:   { sky: ['#c7c2a8', '#efe9da'], ground: '#a08c6a', body: '#8c6f52', head: '#f1ece2', beak: '#222', accent: '#1d1d1d' },
    swallow:    { sky: ['#87aed6', '#dbe9f5'], ground: '#6b8a5a', body: '#2f5f8f', head: '#2f5f8f', beak: '#222', accent: '#f4f4f4' },
    mallard:    { sky: ['#7fa6a6', '#cfe2dc'], ground: '#4f6f6a', body: '#9a8f80', head: '#1f6b3a', beak: '#e0c040', accent: '#f4f4f4' },
    warbler:    { sky: ['#a8c98f', '#e6efd3'], ground: '#5e7d3c', body: '#e8cf2a', head: '#efd93a', beak: '#3a3a2a', accent: '#b5651d' },
    cardinal:   { sky: ['#a7b9a0', '#e4e8dc'], ground: '#56663f', body: '#c0262d', head: '#c8282f', beak: '#e88a3c', accent: '#1a1a1a' },
  };

  function drawBird(ctx, W, H, p, variant, zoom) {
    // Background
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, p.sky[0]);
    g.addColorStop(1, p.sky[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = p.ground;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 1.05, W * 0.8, H * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // A branch / reed for the bird to sit on
    ctx.strokeStyle = '#4a3b2a';
    ctx.lineWidth = Math.max(4, W * 0.012);
    ctx.beginPath();
    ctx.moveTo(W * 0.12, H * (0.78 + variant * 0.01));
    ctx.lineTo(W * 0.9, H * (0.74 - variant * 0.01));
    ctx.stroke();

    const cx = W * (0.5 + (variant - 2) * 0.015);
    const cy = H * 0.55;
    const s = Math.min(W, H) * 0.2 * zoom;
    const facing = variant % 2 === 0 ? 1 : -1;
    // Tail
    ctx.fillStyle = p.body;
    ctx.beginPath();
    ctx.moveTo(cx - facing * s * 0.9, cy + s * 0.05);
    ctx.lineTo(cx - facing * s * 1.7, cy + s * 0.55);
    ctx.lineTo(cx - facing * s * 1.5, cy + s * 0.75);
    ctx.closePath();
    ctx.fill();
    // Body
    ctx.beginPath();
    ctx.ellipse(cx, cy, s * 1.05, s * 0.62, facing * -0.25, 0, Math.PI * 2);
    ctx.fill();
    // Wing
    ctx.fillStyle = p.accent;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(cx - facing * s * 0.15, cy - s * 0.05, s * 0.6, s * 0.28, facing * -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Head
    ctx.fillStyle = p.head;
    ctx.beginPath();
    ctx.arc(cx + facing * s * 0.9, cy - s * 0.55, s * 0.38, 0, Math.PI * 2);
    ctx.fill();
    // Beak
    ctx.fillStyle = p.beak;
    ctx.beginPath();
    ctx.moveTo(cx + facing * s * 1.2, cy - s * 0.62);
    ctx.lineTo(cx + facing * s * 1.75, cy - s * 0.5);
    ctx.lineTo(cx + facing * s * 1.2, cy - s * 0.42);
    ctx.closePath();
    ctx.fill();
    // Eye
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(cx + facing * s * 1.0, cy - s * 0.62, s * 0.06, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    ctx.strokeStyle = '#3a2f25';
    ctx.lineWidth = Math.max(2, s * 0.05);
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.1, cy + s * 0.55); ctx.lineTo(cx - s * 0.15, cy + s * 1.0);
    ctx.moveTo(cx + s * 0.2, cy + s * 0.55); ctx.lineTo(cx + s * 0.2, cy + s * 1.0);
    ctx.stroke();
  }

  async function render(spec) {
    const p = PALETTES[spec.palette] || PALETTES.sparrow;
    const isCrop = spec.kind === 'crop';
    const W = isCrop ? 520 : 960;
    const H = isCrop ? 520 : 640;
    const base = document.createElement('canvas');
    base.width = W; base.height = H;
    drawBird(base.getContext('2d'), W, H, p, spec.variant, isCrop ? 2.0 : 1.0);
    const out = document.createElement('canvas');
    out.width = W; out.height = H;
    const ctx = out.getContext('2d');
    ctx.filter = spec.blur > 0.05 ? `blur(${(spec.blur * (isCrop ? 1.2 : 0.8)).toFixed(2)}px)` : 'none';
    ctx.drawImage(base, 0, 0);
    ctx.filter = 'none';
    // Honest label so nobody mistakes these for real photos.
    ctx.font = `${isCrop ? 18 : 20}px sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillText('placeholder image', 14, H - 16);
    const url = out.toDataURL('image/jpeg', 0.82);
    return url.split(',')[1];
  }

  const result = {};
  for (const [key, spec] of Object.entries(specs)) {
    result[key] = await render(spec);
  }
  return result;
}

module.exports = { drawAllInPage };
