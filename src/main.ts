/* Imports */
import * as fs from "node:fs";
import * as path from "node:path";

/* Helper Functions */
function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z]/g, "");
}

function signature(s: string): string {
  return s.split("").sort().join("");
}

/* Index: signature -> words */
function buildIndex(words: string[]): Map<string, string[]> {
  const index = new Map<string, string[]>();

  for (const raw of words) {
    const w = normalize(raw);
    if (w.length < 2 || w.length > 6) continue;
    const sig = signature(w);
    const arr = index.get(sig);
    if (arr) arr.push(w);
    else index.set(sig, [w]);
  }

  // dedupe each bucket
  for (const [k, arr] of index.entries()) {
    index.set(k, Array.from(new Set(arr)));
  }

  return index;
}

/* Generate all unique subset signatures (length 2..maxLen) */
function generateSubsetSignatures(letters: string, minLen = 2, maxLen = 6): Set<string> {
  const chars = normalize(letters).split("").sort();
  const out = new Set<string>();

  function backtrack(start: number, cur: string[]) {
    const len = cur.length;
    if (len >= minLen && len <= maxLen) out.add(cur.join("")); // already sorted
    if (len === maxLen) return;

    for (let i = start; i < chars.length; i++) {
      if (i > start && chars[i] === chars[i - 1]) continue; // skip duplicates
      const ch = chars[i]!; // non-null because i is within bounds
      cur.push(ch);
      backtrack(i + 1, cur);
      cur.pop();
    }
  }

  backtrack(0, []);
  return out;
}

/* Solve */
function solve(letters: string, index: Map<string, string[]>): string[] {
  const clean = normalize(letters);
  if (clean.length === 0) return [];
  const sigs = generateSubsetSignatures(clean, 2, Math.min(6, clean.length));

  const results = new Set<string>();
  for (const sig of sigs) {
    const bucket = index.get(sig);
    if (bucket) for (const w of bucket) results.add(w);
  }

  const arr = Array.from(results);
  arr.sort((a, b) => (b.length - a.length) || a.localeCompare(b));
  return arr;
}

// ---- CLI ----
const letters = process.argv[2];
if (!letters) {
  console.error("Usage: npm run dev -- <6letters>  (example: npm run dev -- resate)");
  process.exit(1);
}

const dictPath = process.env.DICT_PATH ?? path.join(process.cwd(), "data", "words.txt");
const rawWords = fs.readFileSync(dictPath, "utf8").split(/\r?\n/);

const index = buildIndex(rawWords);
const out = solve(letters, index);

console.log(`Input: ${letters}`);
console.log(`Found ${out.length} words:`);
console.log(out.join(", "));