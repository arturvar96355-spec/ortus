// Находит все [заглушки] в строках файлов /src/content и печатает список.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = new URL("../src/content/", import.meta.url).pathname;
const found = new Map();
for (const f of readdirSync(dir).filter((n) => n.endsWith(".ts"))) {
  const src = readFileSync(join(dir, f), "utf8");
  for (const lit of src.matchAll(/(["'`])((?:\\.|(?!\1)[^\\])*)\1/g)) {
    for (const m of lit[2].matchAll(/\[[^\]\[]{2,}\]/g)) {
      const k = m[0];
      if (!found.has(k)) found.set(k, new Set());
      found.get(k).add(f);
    }
  }
}
const rows = [...found.entries()].sort((a, b) => a[0].localeCompare(b[0], "ru"));
for (const [k, files] of rows) console.log(`${k.padEnd(60)} ${[...files].join(", ")}`);
console.log(`\nВсего уникальных заглушек: ${rows.length}`);
