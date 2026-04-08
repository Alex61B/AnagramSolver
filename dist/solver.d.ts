export declare function normalize(input: string): string;
export declare function signature(input: string): string;
export declare function buildIndex(words: string[]): Map<string, string[]>;
export declare function buildIndexFromText(contents: string): Map<string, string[]>;
export declare function generateSubsetSignatures(letters: string, minLen?: number, maxLen?: number): Set<string>;
export declare function solve(letters: string, index: Map<string, string[]>): string[];
//# sourceMappingURL=solver.d.ts.map