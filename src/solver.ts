export function normalize(input: string): string {
  return input.toLowerCase().replace(/[^a-z]/g, "");
}

export function signature(input: string): string {
  return input.split("").sort().join("");
}

export function buildIndex(words: string[]): Map<string, string[]> {
  const index = new Map<string, string[]>();

  for (const raw of words) {
    const word = normalize(raw);
    if (word.length < 2 || word.length > 6) continue;

    const sig = signature(word);
    const bucket = index.get(sig);

    if (bucket) {
      bucket.push(word);
    } else {
      index.set(sig, [word]);
    }
  }

  for (const [sig, bucket] of index.entries()) {
    index.set(sig, Array.from(new Set(bucket)));
  }

  return index;
}

export function buildIndexFromText(contents: string): Map<string, string[]> {
  return buildIndex(contents.split(/\r?\n/));
}

export function generateSubsetSignatures(
  letters: string,
  minLen = 2,
  maxLen = 6,
): Set<string> {
  const chars = normalize(letters).split("").sort();
  const out = new Set<string>();

  function backtrack(start: number, current: string[]) {
    const len = current.length;
    if (len >= minLen && len <= maxLen) {
      out.add(current.join(""));
    }
    if (len === maxLen) return;

    for (let i = start; i < chars.length; i++) {
      if (i > start && chars[i] === chars[i - 1]) continue;

      const ch = chars[i];
      if (!ch) continue;

      current.push(ch);
      backtrack(i + 1, current);
      current.pop();
    }
  }

  backtrack(0, []);
  return out;
}

export function solve(letters: string, index: Map<string, string[]>): string[] {
  const clean = normalize(letters);
  if (clean.length === 0) return [];

  const sigs = generateSubsetSignatures(clean, 2, Math.min(6, clean.length));
  const results = new Set<string>();

  for (const sig of sigs) {
    const bucket = index.get(sig);
    if (!bucket) continue;

    for (const word of bucket) {
      results.add(word);
    }
  }

  return Array.from(results).sort(
    (a, b) => b.length - a.length || a.localeCompare(b),
  );
}
