// Sum up 3 December 2026 world news in one image — entry writer for make.fun.
// Copies the repository's entry.png to entry.png in the output directory,
// refusing loudly unless the file passes every gate check first.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// PNG signature: the first eight bytes of every PNG file.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576; // 1 MiB
const MAX_DIMENSION = 1024;

function fail(message: string): never {
  throw new Error(`entry.png rejected: ${message}`);
}

function main(): void {
  const repoDir = dirname(fileURLToPath(import.meta.url));
  const source = join(repoDir, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.png");

  const bytes = readFileSync(source);
  if (bytes.length > MAX_BYTES) {
    fail(`file is ${bytes.length} bytes, over the 1 MiB limit`);
  }
  if (!bytes.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
    fail("missing PNG magic bytes");
  }
  // The IHDR chunk follows the 8-byte signature: 4-byte length, "IHDR",
  // then width and height as big-endian uint32s at offsets 16 and 20.
  if (bytes.length < 24 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("missing IHDR chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`dimensions ${width}x${height} exceed 1024x1024`);
  }
  // A whole PNG ends with the IEND chunk: a zero length, the letters IEND,
  // and its checksum. Refuse a file cut short before it.
  if (bytes.length < 12 || bytes.toString("ascii", bytes.length - 8, bytes.length - 4) !== "IEND") {
    fail("missing IEND trailer, file is truncated");
  }
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);
  const copied = statSync(target).size;
  if (copied !== bytes.length) {
    fail(`copied ${copied} bytes but source is ${bytes.length}`);
  }
  console.log(`wrote ${width}x${height} PNG (${bytes.length} bytes) to ${target}`);
}

main();
