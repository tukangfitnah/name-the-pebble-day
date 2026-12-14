// Name the Pebble Day — a tiny holiday that fits in one pocket.
// Returning the pebble to its exact spot keeps the goodbye honest — the holiday ends where it began.
//
// The whole entry is a single line: the holiday's name, then the one
// small ritual that celebrates it. This program simply writes that
// line to entry.txt inside the output folder the harness provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The holiday itself, name first, celebration after the colon.
const holiday: string =
  "Name the Pebble Day: give a pebble a name, carry it all day, then return it to its exact spot and say goodbye by name.";

// The harness may point us at a folder through MAKEFUN_OUTPUT_DIR;
// when it does not, the entry belongs in /output.
const outputFolder: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Make sure the folder exists, then leave the one line there,
// finished with a newline like any well-behaved text file.
mkdirSync(outputFolder, { recursive: true });
writeFileSync(join(outputFolder, "entry.txt"), holiday + "\n", "utf8");
