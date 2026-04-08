export function normalize(input) {
    return input.toLowerCase().replace(/[^a-z]/g, "");
}
export function signature(input) {
    return input.split("").sort().join("");
}
export function buildIndex(words) {
    const index = new Map();
    for (const raw of words) {
        const word = normalize(raw);
        if (word.length < 2 || word.length > 6)
            continue;
        const sig = signature(word);
        const bucket = index.get(sig);
        if (bucket) {
            bucket.push(word);
        }
        else {
            index.set(sig, [word]);
        }
    }
    for (const [sig, bucket] of index.entries()) {
        index.set(sig, Array.from(new Set(bucket)));
    }
    return index;
}
export function buildIndexFromText(contents) {
    return buildIndex(contents.split(/\r?\n/));
}
export function generateSubsetSignatures(letters, minLen = 2, maxLen = 6) {
    const chars = normalize(letters).split("").sort();
    const out = new Set();
    function backtrack(start, current) {
        const len = current.length;
        if (len >= minLen && len <= maxLen) {
            out.add(current.join(""));
        }
        if (len === maxLen)
            return;
        for (let i = start; i < chars.length; i++) {
            if (i > start && chars[i] === chars[i - 1])
                continue;
            const ch = chars[i];
            if (!ch)
                continue;
            current.push(ch);
            backtrack(i + 1, current);
            current.pop();
        }
    }
    backtrack(0, []);
    return out;
}
export function solve(letters, index) {
    const clean = normalize(letters);
    if (clean.length === 0)
        return [];
    const sigs = generateSubsetSignatures(clean, 2, Math.min(6, clean.length));
    const results = new Set();
    for (const sig of sigs) {
        const bucket = index.get(sig);
        if (!bucket)
            continue;
        for (const word of bucket) {
            results.add(word);
        }
    }
    return Array.from(results).sort((a, b) => b.length - a.length || a.localeCompare(b));
}
//# sourceMappingURL=solver.js.map