import * as fs from "node:fs";
import * as path from "node:path";
import { buildIndex, solve } from "./solver.js";
const letters = process.argv[2];
if (!letters) {
    console.error("Usage: npm run dev:cli -- <letters>  (example: npm run dev:cli -- resate)");
    process.exit(1);
}
const dictPath = process.env.DICT_PATH ?? path.join(process.cwd(), "data", "words.txt");
const rawWords = fs.readFileSync(dictPath, "utf8").split(/\r?\n/);
const index = buildIndex(rawWords);
const output = solve(letters, index);
console.log(`Input: ${letters}`);
console.log(`Found ${output.length} words:`);
console.log(output.join(", "));
//# sourceMappingURL=cli.js.map