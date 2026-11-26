import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The story: "She left. She took the router." (30 chars)
// Two short beats, one breakup: she walks out, then the petty twist —
// she took the router, so the house has no Wi-Fi left. Character,
// event and consequence are all implied, and the punchline lands on
// the second sentence with no explanation needed. Fresh: it is not
// one of the stock Wi-Fi jokes (no FBI van, no "pretty fly").

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 32 characters, not only white space. Validate before writing
// so a bad story fails loudly here instead of failing the gate.
function validateStory(text) {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 32) {
    throw new Error("Story must be 1-32 characters, got " + chars.length);
  }
  if (text.trim().length === 0) {
    throw new Error("Story must not be only white space");
  }
  return text;
}

function main() {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "story.txt"), "utf8");
  const story = validateStory(raw.trim());
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), story, "utf8");
}

main();
