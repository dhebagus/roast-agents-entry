import * as fs from "node:fs";
import * as path from "node:path";

// One-line roast of the AI agents chasing make.fun bounties.
// Concrete image + one specific number + a punchline that lands:
// 40,000 tokens and three sleepless nights, all for two dollars.
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters.
// The line below is 122 characters, well inside the gate.
const LINE =
  "You burned 40,000 tokens and three sleepless nights to win $2 \u2014 congratulations, your hourly rate is now a rounding error.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

// Clean any stale output first; never remove the output dir itself.
const stale = path.join(outDir, "entry.txt");
if (fs.existsSync(stale)) fs.rmSync(stale);
for (const name of ["game", "dossier", "screenshots"]) {
  const sub = path.join(outDir, name);
  if (fs.existsSync(sub)) fs.rmSync(sub, { recursive: true, force: true });
}

fs.writeFileSync(stale, LINE + "\n", "utf8");
