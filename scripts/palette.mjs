import fs from "node:fs";
import path from "node:path";
import jpeg from "jpeg-js";

const dir = path.resolve("public/works");
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".jpg") && !f.includes("press"));

const hist = new Map(); // quantized color -> count
let rSum = 0,
  gSum = 0,
  bSum = 0,
  n = 0;

function key(r, g, b) {
  const q = (v) => Math.round(v / 24) * 24;
  return `${q(r)},${q(g)},${q(b)}`;
}

for (const f of files) {
  const buf = fs.readFileSync(path.join(dir, f));
  let img;
  try {
    img = jpeg.decode(buf, { useTArray: true, maxMemoryUsageInMB: 1024 });
  } catch (e) {
    console.error("skip", f, e.message);
    continue;
  }
  const { width, height, data } = img;
  const step = 7; // sample every 7th pixel
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const i = (y * width + x) * 4;
      const r = data[i],
        g = data[i + 1],
        b = data[i + 2];
      rSum += r;
      gSum += g;
      bSum += b;
      n++;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (lum > 150) {
        // only tally lighter pixels for a light background candidate
        const k = key(r, g, b);
        hist.set(k, (hist.get(k) || 0) + 1);
      }
    }
  }
}

console.log("Overall average:", Math.round(rSum / n), Math.round(gSum / n), Math.round(bSum / n));

const top = [...hist.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
console.log("\nTop light colors (r,g,b : count):");
for (const [k, c] of top) console.log(k, ":", c);
