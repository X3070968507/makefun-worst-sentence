import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I approved your 4,000-line pull request from my phone's lock screen, but don't worry — I reacted with a thumbs-up.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
