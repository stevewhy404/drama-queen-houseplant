// Drama Queen Houseplant — make.fun entry.
// Writes a one-line complaint from an unwatered houseplant to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Eleven days without water, and I am expected to purify your air — consider this my two weeks' notice, effective the moment I fall over.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
