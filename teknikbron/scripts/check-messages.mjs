// Verifies that every locale file in /messages has exactly the same keys as sv.json.
// Usage: npm run check:i18n
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), "messages");
const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
const load = (file) => new Set(flatten(JSON.parse(readFileSync(join(dir, file), "utf8"))));

const base = load("sv.json");
let failed = false;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "sv.json")) {
  const keys = load(file);
  const missing = [...base].filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !base.has(k));
  if (missing.length || extra.length) {
    failed = true;
    console.error(`✗ ${file}\n  missing: ${missing.join(", ") || "–"}\n  extra: ${extra.join(", ") || "–"}`);
  } else {
    console.log(`✓ ${file} matches sv.json (${keys.size} keys)`);
  }
}
process.exit(failed ? 1 : 0);
