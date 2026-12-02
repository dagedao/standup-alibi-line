import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line standup alibi for make.fun's Standup Alibi Sprint.
const line =
  "I missed standup because my smartwatch thought I fell reaching for coffee, called emergency services, and I spent the meeting convincing a dispatcher I'm alive and employed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");

console.log(`Wrote ${line.length} characters to ${target}:`);
console.log(line);

// Done: exit immediately, never serve or linger.
process.exit(0);
