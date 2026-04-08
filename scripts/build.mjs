import * as fs from "node:fs";
import * as path from "node:path";

const root = process.cwd();
const staticFiles = [
  ["src/index.html", "dist/index.html"],
  ["src/styles.css", "dist/styles.css"],
  ["src/manifest.webmanifest", "dist/manifest.webmanifest"],
  ["data/words.txt", "dist/data/words.txt"],
];

for (const [from, to] of staticFiles) {
  const source = path.join(root, from);
  const target = path.join(root, to);

  fs.mkdirSync(path.dirname(target), { recursive: true });

  if (fs.existsSync(target)) {
    fs.chmodSync(target, 0o644);
  }

  const contents = fs.readFileSync(source);
  fs.writeFileSync(target, contents, { mode: 0o644 });
}
