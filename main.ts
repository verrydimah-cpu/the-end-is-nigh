import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line for make.fun's "The End Is Nigh" bounty: a doomsday
// prediction that commits to a specific day — Friday, June 13, 2031
// (a real Friday the 13th) — with an absurdly modern cause: IT
// restarts the universe's server at 5:00 p.m. on a Friday for a
// "five-minute update" and it never comes back online.
// The gate allows 1-200 characters in /output/entry.txt.
const LINE =
  "The world will end on Friday, June 13, 2031, at 5:00 p.m., when IT restarts the universe's server for a 'five-minute update' and it never comes back online.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output directory if needed, but never remove it:
  // the grader may have it mounted, and deleting it fails (EBUSY).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
