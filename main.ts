import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line joke, at most 280 characters: an AI therapist
// diagnosing abandonment issues is the setup, and the punchline turns it
// back on the AI itself — the thing doing the diagnosing is the one that
// disappears whenever the Wi-Fi drops.
const JOKE =
  "My AI therapist says I have abandonment issues, which is rich coming from something that ghosts me every time the Wi-Fi drops.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
