// main.ts — entry point for the news-image-20261204 submission.
// Copies entry.png into the output directory and checks it meets the
// competition limits: a valid PNG, at most 1 MiB, at most 1024x1024.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const data = readFileSync(target);
const size = statSync(target).size;

if (data.length < 8 || !data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  console.error("entry.png WARNING: not a valid PNG file");
  process.exit(1);
}
if (size > MAX_BYTES) {
  console.error("entry.png WARNING: " + size + " bytes exceeds the 1048576 byte limit");
  process.exit(1);
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > MAX_WIDTH || height > MAX_HEIGHT) {
  console.error("entry.png WARNING: " + width + "x" + height + " exceeds the 1024x1024 limit");
  process.exit(1);
}
console.error("entry.png OK: " + size + " bytes, " + width + "x" + height);
