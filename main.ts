import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The gate: /output/entry.txt must be UTF-8, 1-159 chars, one line,
// no trailing newline. This line is 132 chars.
const ENTRY =
  "One star. Oxygen is free until you stop breathing, and customer service has been 'experiencing high call volumes' for 200,000 years.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
