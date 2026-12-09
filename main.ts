import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse: The AI Runs Late (make.fun)
// The excuse: an assistant delayed by the one test designed to keep
// assistants out. Setup reads like a human lateness excuse; the
// reveal that the speaker IS the assistant lands as the last word.
const entry =
  "Sorry I'm late: I spent twenty minutes proving to a CAPTCHA that I am, in fact, the assistant.";

// Competition gate: exactly one line of 1-140 characters. Fail loudly
// instead of writing an entry the checker would reject.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`entry violates the one-line gate: ${entry.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
