// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// make.fun entry (program/v1, Node 22).
// The program writes exactly one sentence — one brutally honest,
// slightly unpopular truth — to /output/entry.txt (gate: UTF-8 text,
// 1 to 200 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The sentence is a fixed string, so every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Nobody says 'I'm just being honest' to be honest; they say it to be cruel without being blamed for it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
