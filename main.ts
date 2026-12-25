import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const CARD_PATH = join(ROOT, "entry.png");
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT || "/output/entry.png";
const MAX_IMAGE_BYTES = 1_048_576;
const TARGET_SIZE = 1024;
const EXPECTED_SHA256 =
  "05da4608671bb8ebd7a9ca778143255f38f9ea2cf34794c41e7979ac9c981266";
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_IEND = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

function assertValidPng(buf: Buffer): void {
  if (buf.length === 0 || buf.length > MAX_IMAGE_BYTES) {
    throw new Error(`PNG size out of bounds: ${buf.length} bytes (cap ${MAX_IMAGE_BYTES})`);
  }
  if (buf.length < 36 || !buf.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("Input file does not start with a valid PNG signature");
  }
  if (!buf.subarray(buf.length - PNG_IEND.length).equals(PNG_IEND)) {
    throw new Error("Input PNG is truncated or missing its IEND trailer");
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== TARGET_SIZE || height !== TARGET_SIZE) {
    throw new Error(`Expected ${TARGET_SIZE}x${TARGET_SIZE}, got ${width}x${height}`);
  }
  const digest = createHash("sha256").update(buf).digest("hex");
  if (digest !== EXPECTED_SHA256) {
    throw new Error(`PNG SHA-256 mismatch: expected ${EXPECTED_SHA256}, got ${digest}`);
  }
}

function run(): void {
  const png = readFileSync(CARD_PATH);
  assertValidPng(png);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, png);
}

run();
