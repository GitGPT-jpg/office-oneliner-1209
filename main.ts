import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Break-room version: specific office object first, twist last.
const joke =
  "Our printer's been \"warming up\" since March — it's not broken, it's just the only one here who successfully set a boundary.";

writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
