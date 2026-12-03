import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const FFMPEG = 'C:\\Users\\Administrator\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';
const srcRoot = 'e:\\Undangan Digitalku\\public\\images';
const dstRoot = 'e:\\Undangan Digitalku\\public\\images\\web';
const dstAssets = path.join(dstRoot, 'assets');

fs.mkdirSync(dstAssets, { recursive: true });

const jobs = [
  // Modular diorama & ornament assets
  { src: path.join(srcRoot, 'assets', 'sky-batik-kawung.jpg'), dst: path.join(dstAssets, 'sky-batik-kawung.webp'), maxW: 720, q: 82 },
  { src: path.join(srcRoot, 'assets', 'mid-misty-trees.png'), dst: path.join(dstAssets, 'mid-misty-trees.webp'), maxW: 760, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-joglo-pavilion.png'), dst: path.join(dstAssets, 'prop-joglo-pavilion.webp'), maxW: 760, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-bridge-pond.png'), dst: path.join(dstAssets, 'prop-bridge-pond.webp'), maxW: 760, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-floral-bouquet.png'), dst: path.join(dstAssets, 'prop-floral-bouquet.webp'), maxW: 760, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-gunungan-wayang.png'), dst: path.join(dstAssets, 'prop-gunungan-wayang.webp'), maxW: 560, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-canopy-burgundy.png'), dst: path.join(dstAssets, 'prop-canopy-burgundy.webp'), maxW: 480, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-wayang-kulit.png'), dst: path.join(dstAssets, 'prop-wayang-kulit.webp'), maxW: 420, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-banana-palm.png'), dst: path.join(dstAssets, 'prop-banana-palm.webp'), maxW: 480, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-flower-accent.png'), dst: path.join(dstAssets, 'prop-flower-accent.webp'), maxW: 460, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-butterfly-pink.png'), dst: path.join(dstAssets, 'prop-butterfly-pink.webp'), maxW: 260, q: 82 },
  { src: path.join(srcRoot, 'assets', 'prop-gold-leaves.png'), dst: path.join(dstAssets, 'prop-gold-leaves.webp'), maxW: 260, q: 82 },

  // Couple & gallery photos
  { src: path.join(srcRoot, 'couple-hero.jpg'), dst: path.join(dstRoot, 'couple-hero.webp'), maxW: 800, q: 82 },
  { src: path.join(srcRoot, 'couple-bride.jpg'), dst: path.join(dstRoot, 'couple-bride.webp'), maxW: 800, q: 82 },
  { src: path.join(srcRoot, 'couple-groom.jpg'), dst: path.join(dstRoot, 'couple-groom.webp'), maxW: 800, q: 82 },
  { src: path.join(srcRoot, 'gallery-1.jpg'), dst: path.join(dstRoot, 'gallery-1.webp'), maxW: 800, q: 82 },
  { src: path.join(srcRoot, 'gallery-2.jpg'), dst: path.join(dstRoot, 'gallery-2.webp'), maxW: 800, q: 82 },
  { src: path.join(srcRoot, 'gallery-3.jpg'), dst: path.join(dstRoot, 'gallery-3.webp'), maxW: 800, q: 82 },
  { src: path.join(srcRoot, 'gallery-4.jpg'), dst: path.join(dstRoot, 'gallery-4.webp'), maxW: 800, q: 82 },
];

let totalAssetsBytes = 0;
let totalAllBytes = 0;

for (const job of jobs) {
  if (!fs.existsSync(job.src)) {
    throw new Error(`Missing source file: ${job.src}`);
  }
  execFileSync(
    FFMPEG,
    [
      '-y',
      '-i',
      job.src,
      '-vf',
      `scale='min(${job.maxW},iw)':-1:flags=lanczos`,
      '-c:v',
      'libwebp',
      '-quality',
      String(job.q),
      '-compression_level',
      '6',
      job.dst,
    ],
    { stdio: 'pipe' }
  );
  const sz = fs.statSync(job.dst).size;
  totalAllBytes += sz;
  if (job.dst.startsWith(dstAssets)) {
    totalAssetsBytes += sz;
  }
  console.log(`${path.relative(dstRoot, job.dst).padEnd(36)} ${Math.round(sz / 1024)} KB`);
}

console.log(`---`);
console.log(`assets/*.webp total: ${Math.round(totalAssetsBytes / 1024)} KB`);
console.log(`web/** total:        ${Math.round(totalAllBytes / 1024)} KB`);
