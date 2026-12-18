import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day three status: the five-minute task now has a roadmap, two stakeholders, and a small but loyal following of error logs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
