// news-image-20261203
// Writes the finished image for Thursday 3 December 2026 to /output/entry.png.
// The picture was built in-session (draw.py composes an AI-generated
// triptych with crisp drawn text) and is shipped as entry.png; this program
// only copies it, so two runs write byte-identical output. No network,
// no dependencies. It refuses to write a file that fails the gate.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

// Gate limits from competition.yaml: PNG or JPEG, at most 1 MiB and
// 1024x1024 px, written to /output/entry.png (or $MAKEFUN_OUTPUT_DIR).
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const buf = readFileSync(src);
if (buf.length === 0 || buf.length > MAX_BYTES) {
  throw new Error(`entry.png is ${buf.length} bytes; gate allows at most ${MAX_BYTES}`);
}
if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG (bad magic bytes)");
}
if (buf.length < 33 || buf.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no PNG IHDR chunk");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`entry.png is ${width}x${height}; gate allows at most ${MAX_DIM}x${MAX_DIM}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
const written = statSync(dst).size;
if (written !== buf.length) {
  throw new Error(`wrote ${written} bytes, expected ${buf.length}`);
}
console.log(`wrote ${dst} (${width}x${height}, ${written} bytes)`);
