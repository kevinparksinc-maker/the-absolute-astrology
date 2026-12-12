import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const source = dirname(fileURLToPath(import.meta.url));
const target = resolve(process.argv[2] || ".");
const manifest = JSON.parse(
  readFileSync(resolve(source, "manifest.json"), "utf8"),
);
const digest = (data) =>
  data === null ? null : createHash("sha256").update(data).digest("hex");
const writes = [];
const conflicts = [];
for (const [name, entry] of Object.entries(manifest)) {
  if (!/^client\/(src|public)\//.test(name) || name.includes(".."))
    throw Error("Unexpected path");
  const path = resolve(target, name);
  const current = existsSync(path) ? readFileSync(path) : null;
  if (digest(current) === entry.after) continue;
  if (digest(current) !== entry.before) {
    conflicts.push(name);
    continue;
  }
  const data = entry.changes
    ? Buffer.from(
        entry.changes.reduce(
          (text, [before, after]) => text.replace(before, () => after),
          current.toString("utf8"),
        ),
      )
    : readFileSync(resolve(source, name));
  if (digest(data) !== entry.after)
    throw Error("Package verification failed for " + name);
  writes.push({ path, data });
}
if (conflicts.length) {
  console.error(
    "No changes made. These files differ from the December 12 upload. Merge their UI changes manually.\n" +
      conflicts.join("\n"),
  );
  process.exit(1);
}
if (process.argv.includes("--apply")) {
  for (const { path, data } of writes) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data);
  }
  console.log("Applied and verified " + writes.length + " UI files.");
} else
  console.log(
    writes.length + " UI files ready. Run again with --apply to install.",
  );
