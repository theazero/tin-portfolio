// Removes the connected white background of an image via a flood fill from
// the borders and writes a transparent PNG. Interior white areas (eyes) are
// preserved because they are not reachable from the edges.
import { readFileSync, writeFileSync } from "node:fs";
import jpeg from "jpeg-js";
import { PNG } from "pngjs";

const inPath = process.argv[2];
const outPath = process.argv[3];
const threshold = Number(process.argv[4] ?? 232); // near-white cutoff (0-255)
const feather = 1; // soften edge by this many px

const raw = jpeg.decode(readFileSync(inPath), { useTArray: true });
const { width, height, data } = raw; // RGBA
const N = width * height;

const isWhite = (i) => {
  const r = data[i * 4];
  const g = data[i * 4 + 1];
  const b = data[i * 4 + 2];
  return r >= threshold && g >= threshold && b >= threshold;
};

// BFS flood fill from all border pixels through connected near-white region.
const bg = new Uint8Array(N);
const stack = [];
for (let x = 0; x < width; x++) {
  stack.push(x); // top row
  stack.push((height - 1) * width + x); // bottom row
}
for (let y = 0; y < height; y++) {
  stack.push(y * width); // left col
  stack.push(y * width + width - 1); // right col
}

while (stack.length) {
  const p = stack.pop();
  if (bg[p]) continue;
  if (!isWhite(p)) continue;
  bg[p] = 1;
  const x = p % width;
  const y = (p - x) / width;
  if (x > 0) stack.push(p - 1);
  if (x < width - 1) stack.push(p + 1);
  if (y > 0) stack.push(p - width);
  if (y < height - 1) stack.push(p + width);
}

const png = new PNG({ width, height });
for (let i = 0; i < N; i++) {
  png.data[i * 4] = data[i * 4];
  png.data[i * 4 + 1] = data[i * 4 + 1];
  png.data[i * 4 + 2] = data[i * 4 + 2];
  png.data[i * 4 + 3] = bg[i] ? 0 : 255;
}

// Simple feather: fade alpha for opaque pixels that neighbour a transparent one.
if (feather > 0) {
  const alphaCopy = new Uint8Array(N);
  for (let i = 0; i < N; i++) alphaCopy[i] = png.data[i * 4 + 3];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (alphaCopy[i] === 0) continue;
      let nearEdge = false;
      for (let dy = -1; dy <= 1 && !nearEdge; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          if (alphaCopy[ny * width + nx] === 0) {
            nearEdge = true;
            break;
          }
        }
      }
      if (nearEdge) png.data[i * 4 + 3] = 140;
    }
  }
}

writeFileSync(outPath, PNG.sync.write(png));
const kept = bg.reduce((a, v) => a + (v ? 0 : 1), 0);
console.log(
  `Wrote ${outPath} — ${width}x${height}, background removed: ${(
    ((N - kept) / N) *
    100
  ).toFixed(1)}%`
);
