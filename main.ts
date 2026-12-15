// The 5 A.M. Alarm Clock Text-Off
// One short funny line: the text an alarm clock sends its owner at 5 A.M.,
// ending with a period, 1-140 characters in /output/entry.txt.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: the pillow has been briefed and sides with the clock; the
// threatened wall-singing is the punch, so the line stays one text.
const line =
  "Good morning, it's 5 A.M. — I have told your pillow everything, and it agrees you should get up before I start singing through the wall.";

console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable; stdout is the entry.
}
