import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One calm line for the 3 A.M. outage status page.
// It names the hour, the status, and the down state up front, then stacks
// three particulars only a 3 A.M. outage has: a pager, a reluctant human,
// and coffee. "Our reluctant human" owns the problem instead of blaming
// some random person, and "rollback's rolling" plus "update in 15 min"
// says honestly what is being done and exactly when to check back,
// without pretending the fix is in. The semicolon lets "go back to sleep"
// land as the reassurance before the update promise: a human is awake
// so the reader does not have to be.
const line =
  "3 A.M. status: we're down, pager woke our reluctant human, coffee's on, rollback's rolling — go back to sleep; update in 15 min.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
