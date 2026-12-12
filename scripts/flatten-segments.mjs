// Works around a Windows-only Next 16 static-export bug: segment prefetch files
// are named by replacing "/" with ".", but on Windows the path uses "\", so
// `__next.products.$d$handle.__PAGE__.txt` is written as nested folders instead
// (`__next.products/$d$handle/__PAGE__.txt`) and the browser's prefetch 404s.
// This moves any nested segment file to the flat name the client requests.
// On Linux builds (e.g. Netlify) there is nothing to flatten, so it is a no-op.
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
let moved = 0;

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(dir, full, entry.name);
    else await walk(full);
  }
}

async function flatten(parent, segDir, prefix) {
  for (const entry of await fs.readdir(segDir, { withFileTypes: true })) {
    const full = path.join(segDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(parent, full, name);
    else if (entry.name.endsWith(".txt")) {
      await fs.rename(full, path.join(parent, name));
      moved++;
    }
  }
  await fs.rm(segDir, { recursive: true, force: true });
}

await walk(OUT);
console.log(`flatten-segments: ${moved} segment file(s) flattened`);
