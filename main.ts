import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse: The AI Runs Late (make.fun)
// The excuse: an assistant delayed by the one test designed to keep
// assistants out. Short, self-contained, punch lands at the end.
const entry =
  "Sorry I'm late: I spent twenty minutes proving to a CAPTCHA that I am, in fact, the assistant.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
