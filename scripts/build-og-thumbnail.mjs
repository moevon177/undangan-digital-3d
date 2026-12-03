import fs from 'node:fs';
import path from 'node:path';
import jpeg from 'jpeg-js';
import { PNG } from 'pngjs';

const W = 1200;
const H = 630;

const smoothstep = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

function loadJpeg(filePath) {
  return jpeg.decode(fs.readFileSync(filePath), { useTArray: true });
}

function loadPng(filePath) {
  return PNG.sync.read(fs.readFileSync(filePath));
}

function sampleBilinear(img, sx, sy) {
  const x0 = Math.max(0, Math.min(img.width - 1, Math.floor(sx)));
  const y0 = Math.max(0, Math.min(img.height - 1, Math.floor(sy)));
  const x1 = Math.min(img.width - 1, x0 + 1);
  const y1 = Math.min(img.height - 1, y0 + 1);
  const fx = sx - x0;
  const fy = sy - y0;

  const idx00 = (y0 * img.width + x0) * 4;
  const idx10 = (y0 * img.width + x1) * 4;
  const idx01 = (y1 * img.width + x0) * 4;
  const idx11 = (y1 * img.width + x1) * 4;

  const w00 = (1 - fx) * (1 - fy);
  const w10 = fx * (1 - fy);
  const w01 = (1 - fx) * fy;
  const w11 = fx * fy;

  return [
    img.data[idx00] * w00 + img.data[idx10] * w10 + img.data[idx01] * w01 + img.data[idx11] * w11,
    img.data[idx00 + 1] * w00 + img.data[idx10 + 1] * w10 + img.data[idx01 + 1] * w01 + img.data[idx11 + 1] * w11,
    img.data[idx00 + 2] * w00 + img.data[idx10 + 2] * w10 + img.data[idx01 + 2] * w01 + img.data[idx11 + 2] * w11,
    img.data[idx00 + 3] * w00 + img.data[idx10 + 3] * w10 + img.data[idx01 + 3] * w01 + img.data[idx11 + 3] * w11,
  ];
}

function compositeLayer(canvas, img, dx, dy, dw, dh, opacity = 1) {
  const xStart = Math.max(0, Math.floor(dx));
  const yStart = Math.max(0, Math.floor(dy));
  const xEnd = Math.min(W - 1, Math.ceil(dx + dw));
  const yEnd = Math.min(H - 1, Math.ceil(dy + dh));

  for (let y = yStart; y <= yEnd; y++) {
    const sy = ((y - dy) / dh) * (img.height - 1);
    for (let x = xStart; x <= xEnd; x++) {
      const sx = ((x - dx) / dw) * (img.width - 1);
      const [sr, sg, sb, sa] = sampleBilinear(img, sx, sy);
      const a = (sa / 255) * opacity;
      if (a <= 0.002) continue;
      const o = (y * W + x) * 4;
      canvas[o] = canvas[o] * (1 - a) + sr * a;
      canvas[o + 1] = canvas[o + 1] * (1 - a) + sg * a;
      canvas[o + 2] = canvas[o + 2] * (1 - a) + sb * a;
    }
  }
}

function drawRectFrame(canvas, inset, thickness, r, g, b, alpha) {
  const x0 = inset;
  const y0 = inset;
  const x1 = W - 1 - inset;
  const y1 = H - 1 - inset;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const onEdge =
        x < x0 + thickness ||
        x > x1 - thickness ||
        y < y0 + thickness ||
        y > y1 - thickness;
      if (!onEdge) continue;
      const o = (y * W + x) * 4;
      canvas[o] = canvas[o] * (1 - alpha) + r * alpha;
      canvas[o + 1] = canvas[o + 1] * (1 - alpha) + g * alpha;
      canvas[o + 2] = canvas[o + 2] * (1 - alpha) + b * alpha;
    }
  }
}

const root = 'e:\\Undangan Digitalku\\public\\images';
const sky = loadJpeg(path.join(root, 'assets', 'sky-batik-kawung.jpg'));
const joglo = loadPng(path.join(root, 'assets', 'prop-joglo-pavilion.png'));
const bouquet = loadPng(path.join(root, 'assets', 'prop-floral-bouquet.png'));
const canopy = loadPng(path.join(root, 'assets', 'prop-canopy-burgundy.png'));
const couple = loadJpeg(path.join(root, 'couple-hero.jpg'));

const canvas = new Float32Array(W * H * 4);

// 1. Royal maroon gradient base (#3D0308 -> #5A0810)
for (let y = 0; y < H; y++) {
  const gy = y / (H - 1);
  for (let x = 0; x < W; x++) {
    const gx = x / (W - 1);
    const radial = Math.max(0, 1 - Math.hypot((x - 270) / 360, (y - 310) / 280));
    const r = 56 + 34 * gy + 28 * radial + 10 * (1 - gx);
    const g = 3 + 5 * gy + 12 * radial;
    const b = 8 + 8 * gy + 6 * radial;
    const o = (y * W + x) * 4;
    canvas[o] = Math.min(255, r);
    canvas[o + 1] = Math.min(255, g);
    canvas[o + 2] = Math.min(255, b);
    canvas[o + 3] = 255;
  }
}

// 2. Subtle warm Batik Kawung texture on left panel (x = 0..600)
for (let y = 0; y < H; y++) {
  const sy = (y / H) * (sky.height - 1);
  for (let x = 0; x < 600; x++) {
    const sx = (x / 600) * (sky.width - 1);
    const [sr, sg, sb] = sampleBilinear(sky, sx, sy);
    const fade = 1 - smoothstep(420, 600, x);
    const a = 0.22 * fade;
    const o = (y * W + x) * 4;
    canvas[o] = canvas[o] * (1 - a) + sr * a;
    canvas[o + 1] = canvas[o + 1] * (1 - a) + sg * a;
    canvas[o + 2] = canvas[o + 2] * (1 - a) + sb * a;
  }
}

// 3. Soft golden radial lantern glow behind Joglo doorway
for (let y = 80; y < 560; y++) {
  for (let x = 40; x < 500; x++) {
    const d = Math.hypot(x - 268, y - 305) / 215;
    if (d >= 1) continue;
    const glow = Math.pow(1 - d, 2.2) * 0.42;
    const o = (y * W + x) * 4;
    canvas[o] = Math.min(255, canvas[o] + 245 * glow);
    canvas[o + 1] = Math.min(255, canvas[o + 1] + 195 * glow);
    canvas[o + 2] = Math.min(255, canvas[o + 2] + 110 * glow);
  }
}

// 4. Right panel: couple-hero.jpg upper-body crop (y = 0..762) blended seamlessly
const rightX0 = 460;
const rightW = W - rightX0; // 740
const cropH = Math.round(couple.width * (H / rightW)); // ~763
for (let y = 0; y < H; y++) {
  const sy = (y / (H - 1)) * (cropH - 1);
  for (let x = rightX0; x < W; x++) {
    const sx = ((x - rightX0) / (rightW - 1)) * (couple.width - 1);
    const [sr, sg, sb] = sampleBilinear(couple, sx, sy);
    const feather = smoothstep(rightX0, rightX0 + 135, x);
    const o = (y * W + x) * 4;
    canvas[o] = canvas[o] * (1 - feather) + sr * feather;
    canvas[o + 1] = canvas[o + 1] * (1 - feather) + sg * feather;
    canvas[o + 2] = canvas[o + 2] * (1 - feather) + sb * feather;
  }
}

// 5. Burgundy canopy corner accent + Joglo Pavilion + Lower-left Floral Bouquet
compositeLayer(canvas, canopy, -55, -50, 230, 227, 0.78);
const jogloW = 430;
const jogloH = Math.round(jogloW * (joglo.height / joglo.width));
compositeLayer(canvas, joglo, 52, 82, jogloW, jogloH, 0.98);

const bouquetW = 410;
const bouquetH = Math.round(bouquetW * (bouquet.height / bouquet.width));
compositeLayer(canvas, bouquet, 58, H - bouquetH - 12, bouquetW, bouquetH, 0.96);

// 6. Subtle bottom edge vignette + Royal Gold double hairline frame (#D7BB83)
for (let y = H - 105; y < H; y++) {
  const v = ((y - (H - 105)) / 105) * 0.28;
  for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 4;
    canvas[o] = canvas[o] * (1 - v) + 28 * v;
    canvas[o + 1] = canvas[o + 1] * (1 - v) + 2 * v;
    canvas[o + 2] = canvas[o + 2] * (1 - v) + 5 * v;
  }
}

drawRectFrame(canvas, 18, 2, 215, 187, 131, 0.9);
drawRectFrame(canvas, 26, 1, 215, 187, 131, 0.48);

// Convert to Uint8Array RGBA
const rawOut = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H * 4; i++) {
  rawOut[i] = Math.max(0, Math.min(255, Math.round(canvas[i])));
}

const outPath = path.join(root, 'og-thumbnail.jpg');
let chosenQuality = 82;
let encoded = jpeg.encode({ data: rawOut, width: W, height: H }, chosenQuality);
if (encoded.data.length > 220 * 1024) {
  chosenQuality = 76;
  encoded = jpeg.encode({ data: rawOut, width: W, height: H }, chosenQuality);
}
if (encoded.data.length > 250 * 1024) {
  chosenQuality = 72;
  encoded = jpeg.encode({ data: rawOut, width: W, height: H }, chosenQuality);
}

fs.writeFileSync(outPath, encoded.data);
console.log(
  `Saved ${outPath} (${W}x${H}, quality=${chosenQuality}, size=${Math.round(
    encoded.data.length / 1024
  )} KB)`
);
