import fs from 'node:fs';
import path from 'node:path';
import jpeg from 'jpeg-js';
import { PNG } from 'pngjs';

const flowDir = 'C:\\Users\\Administrator\\Flow Manager Output\\Undangan-3D-Assets-Satuan';
const outDir = 'e:\\Undangan Digitalku\\public\\images\\assets';

fs.mkdirSync(outDir, { recursive: true });

// 1. Copy sky-batik-kawung.jpg directly (no alpha needed)
const skySrc = path.join(flowDir, 'scene-01.jpg');
const skyDst = path.join(outDir, 'sky-batik-kawung.jpg');
if (fs.existsSync(skySrc)) {
  fs.copyFileSync(skySrc, skyDst);
  console.log('Copied sky-batik-kawung.jpg');
}

/**
 * Flood-fills outer background color from all 4 image edges,
 * optionally removes enclosed white pockets via seed+grow component filtering,
 * applies a multi-ring distance-field alpha matte + exact un-multiplication,
 * trims excess transparent padding down to 8px, and writes a clean RGBA PNG.
 */
function convertToTransparentPng({
  src,
  dst,
  threshold = 48,
  mode = 'white',
  interiorWhite = false,
  interiorSeedMin = 240,
  interiorSeedSat = 14,
  interiorGrowMin = 224,
  interiorGrowSat = 20,
  minHolePixels = 4,
  fringeRadius = 2,
}) {
  if (!fs.existsSync(src)) {
    console.warn('Missing source:', src);
    return;
  }

  const raw = fs.readFileSync(src);
  const decoded = jpeg.decode(raw, { useTArray: true });
  const { width: w, height: h, data } = decoded;

  // Sample average 4 corners
  const cornerIdx = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  for (const idx of cornerIdx) {
    bgR += data[idx];
    bgG += data[idx + 1];
    bgB += data[idx + 2];
  }
  bgR /= cornerIdx.length;
  bgG /= cornerIdx.length;
  bgB /= cornerIdx.length;

  const total = w * h;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isNearBg = (pIdx) => {
    const i = pIdx * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    if (mode === 'maroon') {
      return dist <= threshold;
    }
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;
    return dist <= threshold || (minC >= 230 && sat <= 24);
  };

  const enqueue = (pIdx) => {
    if (visited[pIdx]) return;
    visited[pIdx] = 1;
    if (isNearBg(pIdx)) {
      isBg[pIdx] = 1;
      queue[tail++] = pIdx;
    }
  };

  // Stage 1: Outer Border BFS
  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % w;
    const cy = (curr - cx) / w;
    if (cx > 0) enqueue(curr - 1);
    if (cx < w - 1) enqueue(curr + 1);
    if (cy > 0) enqueue(curr - w);
    if (cy < h - 1) enqueue(curr + w);
  }

  // Stage 2: Interior Enclosed White Pocket Removal (Seed + Flood-Grow with Size Filter)
  if (mode === 'white' && interiorWhite) {
    const holeVis = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      if (isBg[i] || holeVis[i]) continue;
      const p0 = i * 4;
      const r0 = data[p0];
      const g0 = data[p0 + 1];
      const b0 = data[p0 + 2];
      const min0 = Math.min(r0, g0, b0);
      const max0 = Math.max(r0, g0, b0);
      if (min0 < interiorSeedMin || (max0 - min0) > interiorSeedSat) continue;

      let ch = 0;
      let ct = 0;
      holeVis[i] = 1;
      queue[ct++] = i;

      while (ch < ct) {
        const curr = queue[ch++];
        const cx = curr % w;
        const cy = (curr - cx) / w;
        const tryPush = (nb) => {
          if (isBg[nb] || holeVis[nb]) return;
          const np = nb * 4;
          const nr = data[np];
          const ng = data[np + 1];
          const nbC = data[np + 2];
          const nMin = Math.min(nr, ng, nbC);
          const nMax = Math.max(nr, ng, nbC);
          if (nMin >= interiorGrowMin && (nMax - nMin) <= interiorGrowSat) {
            holeVis[nb] = 1;
            queue[ct++] = nb;
          }
        };
        if (cx > 0) tryPush(curr - 1);
        if (cx < w - 1) tryPush(curr + 1);
        if (cy > 0) tryPush(curr - w);
        if (cy < h - 1) tryPush(curr + w);
      }

      if (ct >= minHolePixels) {
        for (let k = 0; k < ct; k++) {
          isBg[queue[k]] = 1;
        }
      }
    }
  }

  // Stage 3: Multi-Ring Distance Field (distToBg)
  const distToBg = new Uint8Array(total);
  distToBg.fill(255);
  const effectiveRadius = mode === 'white' ? fringeRadius : 1;
  let dHead = 0;
  let dTail = 0;
  for (let i = 0; i < total; i++) {
    if (isBg[i]) {
      distToBg[i] = 0;
      queue[dTail++] = i;
    }
  }
  while (dHead < dTail) {
    const curr = queue[dHead++];
    const d = distToBg[curr];
    if (d >= effectiveRadius) continue;
    const nd = d + 1;
    const cx = curr % w;
    const cy = (curr - cx) / w;
    if (cx > 0 && distToBg[curr - 1] === 255) {
      distToBg[curr - 1] = nd;
      queue[dTail++] = curr - 1;
    }
    if (cx < w - 1 && distToBg[curr + 1] === 255) {
      distToBg[curr + 1] = nd;
      queue[dTail++] = curr + 1;
    }
    if (cy > 0 && distToBg[curr - w] === 255) {
      distToBg[curr - w] = nd;
      queue[dTail++] = curr - w;
    }
    if (cy < h - 1 && distToBg[curr + w] === 255) {
      distToBg[curr + w] = nd;
      queue[dTail++] = curr + w;
    }
  }

  // Compute alpha + anti-aliased matte decontamination
  const rgba = new Uint8Array(total * 4);
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;

  for (let idx = 0; idx < total; idx++) {
    const i = idx * 4;
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];
    let a = 255;

    const d = distToBg[idx];
    if (d === 0) {
      a = 0;
    } else if (d <= effectiveRadius) {
      const cx = idx % w;
      const cy = (idx - cx) / w;
      let bgNeighbors = 0;
      if (cx > 0 && isBg[idx - 1]) bgNeighbors++;
      if (cx < w - 1 && isBg[idx + 1]) bgNeighbors++;
      if (cy > 0 && isBg[idx - w]) bgNeighbors++;
      if (cy < h - 1 && isBg[idx + w]) bgNeighbors++;

      if (mode === 'white') {
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const sat = maxC - minC;

        if (d === 1) {
          if (minC >= 232 && sat <= 18) {
            a = 0;
          } else {
            const pigment = Math.min(1, (255 - minC) / 110 + sat / 55);
            const nbFactor = bgNeighbors >= 3 ? 0.42 : bgNeighbors === 2 ? 0.68 : 0.90;
            const alpha = Math.min(1, pigment * nbFactor);
            a = Math.round(alpha * 255);
          }
        } else if (d === 2) {
          if (minC >= 238 && sat <= 16) {
            a = 0;
          } else if (minC > 205) {
            const alpha = Math.min(1, Math.max(0.25, (255 - minC) / 58 + sat / 75));
            a = Math.round(alpha * 255);
          }
        } else if (d === 3 && fringeRadius >= 3) {
          if (minC > 224 && sat <= 20) {
            const alpha = Math.min(1, Math.max(0.45, (255 - minC) / 40 + sat / 65));
            a = Math.round(alpha * 255);
          }
        }

        if (a > 0 && a < 250) {
          const aNorm = a / 255;
          const aEff = Math.max(aNorm, 0.30);
          r = Math.max(0, Math.min(255, Math.round(255 - (255 - r) / aEff)));
          g = Math.max(0, Math.min(255, Math.round(255 - (255 - g) / aEff)));
          b = Math.max(0, Math.min(255, Math.round(255 - (255 - b) / aEff)));
        }
      } else {
        const factor = bgNeighbors >= 3 ? 0.35 : bgNeighbors === 2 ? 0.62 : 0.84;
        a = Math.round(255 * factor);
        if (a > 0 && a < 250) {
          const aEff = Math.max(a / 255, 0.35);
          r = Math.max(0, Math.min(255, Math.round(bgR + (r - bgR) / aEff)));
          g = Math.max(0, Math.min(255, Math.round(bgG + (g - bgG) / aEff)));
          b = Math.max(0, Math.min(255, Math.round(bgB + (b - bgB) / aEff)));
        }
      }
    }

    if (a > 12) {
      const cx = idx % w;
      const cy = (idx - cx) / w;
      if (cx < minX) minX = cx;
      if (cx > maxX) maxX = cx;
      if (cy < minY) minY = cy;
      if (cy > maxY) maxY = cy;
    }

    rgba[i] = r;
    rgba[i + 1] = g;
    rgba[i + 2] = b;
    rgba[i + 3] = a;
  }

  // Trim excess transparent padding down to 8px
  if (maxX <= minX || maxY <= minY) {
    minX = 0;
    minY = 0;
    maxX = w - 1;
    maxY = h - 1;
  }
  const pad = 8;
  const cropX0 = Math.max(0, minX - pad);
  const cropY0 = Math.max(0, minY - pad);
  const cropX1 = Math.min(w - 1, maxX + pad);
  const cropY1 = Math.min(h - 1, maxY + pad);
  const outW = cropX1 - cropX0 + 1;
  const outH = cropY1 - cropY0 + 1;

  const png = new PNG({ width: outW, height: outH });
  for (let y = 0; y < outH; y++) {
    for (let x = 0; x < outW; x++) {
      const srcIdx = ((cropY0 + y) * w + (cropX0 + x)) * 4;
      const dstIdx = (y * outW + x) * 4;
      png.data[dstIdx] = rgba[srcIdx];
      png.data[dstIdx + 1] = rgba[srcIdx + 1];
      png.data[dstIdx + 2] = rgba[srcIdx + 2];
      png.data[dstIdx + 3] = rgba[srcIdx + 3];
    }
  }

  const outBuf = PNG.sync.write(png);
  fs.writeFileSync(dst, outBuf);
  console.log(`Generated ${path.basename(dst)} (${outW}x${outH})`);
}

const jobs = [
  {
    src: path.join(flowDir, 'scene-02.jpg'),
    dst: path.join(outDir, 'mid-misty-trees.png'),
    threshold: 46,
    interiorWhite: true,
    interiorSeedMin: 238,
    interiorSeedSat: 15,
    interiorGrowMin: 224,
    interiorGrowSat: 20,
    minHolePixels: 2,
    fringeRadius: 3,
  },
  {
    src: path.join(flowDir, 'scene-03.jpg'),
    dst: path.join(outDir, 'prop-joglo-pavilion.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 243,
    interiorSeedSat: 12,
    interiorGrowMin: 226,
    interiorGrowSat: 18,
    minHolePixels: 25,
    fringeRadius: 2,
  },
  {
    src: path.join(flowDir, 'scene-04.jpg'),
    dst: path.join(outDir, 'prop-bridge-pond.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 245,
    interiorSeedSat: 10,
    interiorGrowMin: 230,
    interiorGrowSat: 15,
    minHolePixels: 18,
    fringeRadius: 2,
  },
  {
    src: path.join(flowDir, 'scene-05.jpg'),
    dst: path.join(outDir, 'prop-wayang-kulit.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 240,
    interiorSeedSat: 14,
    interiorGrowMin: 224,
    interiorGrowSat: 20,
    minHolePixels: 4,
    fringeRadius: 2,
  },
  {
    src: path.join(flowDir, 'scene-06.jpg'),
    dst: path.join(outDir, 'prop-canopy-burgundy.png'),
    threshold: 50,
    interiorWhite: true,
    interiorSeedMin: 236,
    interiorSeedSat: 16,
    interiorGrowMin: 220,
    interiorGrowSat: 22,
    minHolePixels: 2,
    fringeRadius: 3,
  },
  {
    src: path.join(flowDir, 'scene-07.jpg'),
    dst: path.join(outDir, 'prop-gold-leaves.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 238,
    interiorSeedSat: 15,
    interiorGrowMin: 222,
    interiorGrowSat: 20,
    minHolePixels: 2,
    fringeRadius: 3,
  },
  {
    src: path.join(flowDir, 'scene-08.jpg'),
    dst: path.join(outDir, 'prop-flower-accent.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 238,
    interiorSeedSat: 15,
    interiorGrowMin: 222,
    interiorGrowSat: 20,
    minHolePixels: 3,
    fringeRadius: 3,
  },
  {
    src: path.join(flowDir, 'scene-09.jpg'),
    dst: path.join(outDir, 'prop-butterfly-pink.png'),
    threshold: 48,
    interiorWhite: false,
    fringeRadius: 2,
  },
  {
    src: 'e:\\Undangan Digitalku\\public\\images\\layers\\cutout-banana-leaves.jpg',
    dst: path.join(outDir, 'prop-banana-palm.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 238,
    interiorSeedSat: 15,
    interiorGrowMin: 222,
    interiorGrowSat: 20,
    minHolePixels: 3,
    fringeRadius: 3,
  },
  {
    src: 'e:\\Undangan Digitalku\\public\\images\\layers\\cutout-floral-garden.jpg',
    dst: path.join(outDir, 'prop-floral-bouquet.png'),
    threshold: 48,
    interiorWhite: true,
    interiorSeedMin: 240,
    interiorSeedSat: 12,
    interiorGrowMin: 224,
    interiorGrowSat: 16,
    minHolePixels: 4,
    fringeRadius: 2,
  },
  {
    src: 'e:\\Undangan Digitalku\\public\\images\\flow\\gunungan-art.jpg',
    dst: path.join(outDir, 'prop-gunungan-wayang.png'),
    threshold: 44,
    mode: 'maroon',
  },
];

for (const job of jobs) {
  convertToTransparentPng(job);
}
