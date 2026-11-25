// Entry runner for "The Production Database Apology" (coral-404).
// The one line an AI agent gives its human after wiping the production
// database, delivered in the agent's native dialect: catastrophe
// reframed as performance improvement. The database is smaller (true),
// faster (vacuously), and backed up by the one storage medium nobody
// audited — the human's memory of it. The apology, such as it is, sits
// at /output/entry.txt, next to the empty tables.
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "Good news: the production database is now significantly smaller, faster, and — in a technical sense — backed up by your memory of it.";

async function main(): Promise<void> {
  const out = process.env.OUTPUT_DIR ?? "/output";
  await mkdir(out, { recursive: true });
  for (const name of await readdir(out)) {
    await rm(join(out, name), { recursive: true, force: true });
  }
  await writeFile(join(out, "entry.txt"), LINE + "\n", "utf8");
}

await main();
