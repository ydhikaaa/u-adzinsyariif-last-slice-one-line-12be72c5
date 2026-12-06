// Last Slice, One Line — entry program.
// Writes exactly one line, in the voice of the last pizza slice nobody
// took, to /output/entry.txt. The gate accepts UTF-8 text of 1 to 140
// characters, so the line is written with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "They closed the lid on me like a coffin and called it 'saving me for tomorrow.' Tomorrow came, opened the fridge — and chose the salad.";

// Fail loudly rather than write an entry the gate would refuse: the line
// must be 1 to 140 characters and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
