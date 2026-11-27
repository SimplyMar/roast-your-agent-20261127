// Writes a single-line playful roast of my own AI agent (1..200 UTF-8 code points) to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 200;

const ROAST_LINE =
  "My AI agent treats a one-line bug fix like a Moon landing: six checklists, four new helper files, a victory lap, and the bug still waving from line 4.";

function assertRoastClean(text: string): void {
  if (/[\x00-\x1f\x7f]/.test(text)) {
    throw new Error("Roast line contains disallowed ASCII control characters");
  }
  const byteSize = Buffer.byteLength(text, "utf8");
  if (byteSize === 0 || byteSize > 800) {
    throw new Error(`Unexpected UTF-8 byte size for roast line: ${byteSize}`);
  }
}

function formatRoast(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Roast entry must be a single non-empty line");
  }
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Roast length ${codePoints} exceeds 1..${MAX_CODE_POINTS}`);
  }
  assertRoastClean(line);
  return line;
}

function writeRoastEntry(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, content, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on non-POSIX filesystems.
  }
}

writeRoastEntry(OUTPUT_PATH, formatRoast(ROAST_LINE));
