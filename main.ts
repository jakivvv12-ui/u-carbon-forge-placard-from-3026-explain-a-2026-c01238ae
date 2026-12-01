import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Robot vacuum, molded plastic and lithium battery, c. 2026: assigned to crumbs, pet hair and the floor beneath the sofa, it mapped chair legs by collision, consumed one shoelace, and returned to its dock to recharge.";

if (text.length < 1 || text.length > 280 || /[\r\n]/.test(text)) {
  throw new Error("entry text out of range");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, text, "utf8");
