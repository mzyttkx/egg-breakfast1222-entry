import * as fs from "node:fs";
import * as path from "node:path";

// One egg, one smart upgrade: chilli crisp does the frying and the topping.
const LINE =
  "Fry one egg in chilli crisp till the edges lace, spoon the crunchy red oil over the jammy yolk, and eat it from the pan with toast to mop up every drop.";

const outDir = process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
