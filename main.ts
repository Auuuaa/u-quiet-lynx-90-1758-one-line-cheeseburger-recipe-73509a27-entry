import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Drive-thru magic: steam bun 20s, smash 2oz beef thin, sear 60s/side, salt, melt American cheese, add pickle, fine onion, mustard+ketchup; wrap 1min, devour.";

const MAX_LINE_LENGTH = 160;

const output = line.trim();

if (output.length > MAX_LINE_LENGTH) {
  throw new Error(
    `Recipe line is ${output.length} characters, exceeding the ${MAX_LINE_LENGTH}-character limit.`,
  );
}

console.log(output);

try {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || scriptDir;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), output + "\n", "utf8");
} catch {
  // Output already printed above; file writing is best-effort.
}
