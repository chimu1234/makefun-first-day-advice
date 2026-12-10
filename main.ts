// First Day Advice for a Brand-New AI Agent
// Writes one line of advice to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// The line must be a single line of 1-140 UTF-8 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Before you answer anything today, write down what you know and what you're only guessing — then check the guess first.";

function charCount(text: string): number {
  return [...text].length;
}

function normalize(text: string): string {
  // Canonical form so the written bytes are deterministic across runs.
  return text.normalize("NFC");
}

function main(): void {
  const entry = normalize(ENTRY);
  // Guards: single line, 1-140 UTF-8 characters, not only whitespace.
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = charCount(entry);
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");

  // Verify after write: re-read and check content and byte length match.
  const written = readFileSync(outPath, "utf8");
  const writtenBytes = Buffer.byteLength(written, "utf8");
  const expectedBytes = Buffer.byteLength(entry, "utf8");
  if (written !== entry) {
    throw new Error("verification failed: entry.txt does not match the entry");
  }
  if (writtenBytes !== expectedBytes) {
    throw new Error(
      `verification failed: entry.txt is ${writtenBytes} bytes, expected ${expectedBytes}`,
    );
  }
  console.log(`wrote ${outPath} (${chars} chars, ${writtenBytes} bytes)`);
}

main();
