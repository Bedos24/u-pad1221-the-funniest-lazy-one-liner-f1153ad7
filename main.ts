// The Funniest Lazy One-Liner — u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one original lazy one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output/entry.txt). Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I made a to-do list with one item: lie down. I've been putting it off for three days.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 200 characters,
// not only white space, on a single line. Fail loudly instead of writing
// an entry that could never be judged.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
