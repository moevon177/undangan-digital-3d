const cutoutCache = new Map<string, Promise<string>>();

export type CutoutMode = 'white' | 'parchment';

/**
 * Removes outer background from watercolor cutout images using a fast
 * border BFS flood-fill + anti-aliased edge feathering, preserving internal
 * highlights and petals inside the artwork.
 */
export function extractTransparentCutout(
  src: string,
  mode: CutoutMode = 'white'
): Promise<string> {
  const cacheKey = `${mode}:${src}`;
  const cached = cutoutCache.get(cacheKey);
  if (cached) return cached;

  const task = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(src);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const corners = [
          0,
          (w - 1) * 4,
          (h - 1) * w * 4,
          ((h - 1) * w + (w - 1)) * 4,
        ];
        let bgR = 0;
        let bgG = 0;
        let bgB = 0;
        corners.forEach((idx) => {
          bgR += data[idx];
          bgG += data[idx + 1];
          bgB += data[idx + 2];
        });
        bgR /= corners.length;
        bgG /= corners.length;
        bgB /= corners.length;

        const total = w * h;
        const visited = new Uint8Array(total);
        const isBg = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isNearBg = (pixelIdx: number): boolean => {
          const i = pixelIdx * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC - minC;

          if (mode === 'parchment') {
            const avg = (r + g + b) / 3;
            // Pale warm cream / Batik sky lines while preserving maroon/rose/ochre leaves
            return avg > 176 && sat < 44 && r - b < 38;
          }

          const dr = r - bgR;
          const dg = g - bgG;
          const db = b - bgB;
          const dist = Math.sqrt(dr * dr + dg * dg + db * db);
          return dist <= 44 || (minC > 228 && sat < 24);
        };

        const enqueue = (idx: number) => {
          if (visited[idx]) return;
          visited[idx] = 1;
          if (isNearBg(idx)) {
            isBg[idx] = 1;
            queue[tail++] = idx;
          }
        };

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

        for (let idx = 0; idx < total; idx++) {
          const i = idx * 4;
          if (isBg[idx]) {
            data[i + 3] = 0;
            continue;
          }

          const cx = idx % w;
          const cy = (idx - cx) / w;
          let bgNeighbors = 0;
          if (cx > 0 && isBg[idx - 1]) bgNeighbors++;
          if (cx < w - 1 && isBg[idx + 1]) bgNeighbors++;
          if (cy > 0 && isBg[idx - w]) bgNeighbors++;
          if (cy < h - 1 && isBg[idx + w]) bgNeighbors++;

          if (bgNeighbors > 0) {
            const minC = Math.min(data[i], data[i + 1], data[i + 2]);
            const softness = bgNeighbors >= 3 ? 0.35 : bgNeighbors === 2 ? 0.6 : 0.82;
            const lumFactor = minC > 200 ? 0.55 : 1;
            data[i + 3] = Math.round(data[i + 3] * softness * lumFactor);
            data[i] = Math.max(0, Math.round(data[i] * 0.88));
            data[i + 1] = Math.max(0, Math.round(data[i + 1] * 0.88));
            data[i + 2] = Math.max(0, Math.round(data[i + 2] * 0.88));
          }
        }

        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(URL.createObjectURL(blob));
          } else {
            resolve(canvas.toDataURL('image/png'));
          }
        }, 'image/png');
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });

  cutoutCache.set(cacheKey, task);
  return task;
}
