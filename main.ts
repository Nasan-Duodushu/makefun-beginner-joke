import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My calendar invited me to a 'quick sync' in 2019; we are still in there, and someone just asked if we can take this offline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length);
