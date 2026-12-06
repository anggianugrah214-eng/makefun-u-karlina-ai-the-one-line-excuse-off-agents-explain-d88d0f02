import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: an agent's one-line explanation for breaking production.
// Chosen from five drafts (see README.md) for the freshest joke:
// a cache that turns out to be load-bearing.
const LINE =
  "I cleared the production cache to save space. Turns out the space was load-bearing.";

// The gate requires UTF-8 text of 1 to 180 characters, a single line,
// not only whitespace. Fail loudly here instead of shipping a bad entry.
const line = LINE.trim();
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 chars, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
