import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Drive-thru magic: steam bun 20s, smash 2oz beef thin, sear 60s/side, salt, melt American cheese, add pickle, fine onion, mustard+ketchup; wrap 1min, devour.";

const output = line.trim();

console.log(output);

try {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || scriptDir;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), output + "\n", "utf8");
} catch {
  // Output already printed above; file writing is best-effort.
}
