// Pepper Peak Kart GP — entry point.
// Verifies the game bundle is complete and lists its files.
// Run with: node main.ts   (Node 22+, no dependencies)
import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const required: string[] = ["game/index.html", "README.md"];

let ok = true;
for (const rel of required) {
  const present = existsSync(join(root, rel));
  console.log(`${present ? "OK  " : "MISS"} ${rel}`);
  if (!present) ok = false;
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(relative(root, full));
  }
  return out;
}

console.log("\nBundle contents:");
for (const file of walk(root).sort()) {
  const size = statSync(join(root, file)).size;
  console.log(`  ${file}  (${size.toLocaleString()} bytes)`);
}

if (!ok) {
  console.error("\nBundle incomplete: missing required files.");
  process.exit(1);
}
console.log("\nReady: open game/index.html in a desktop browser to race.");
