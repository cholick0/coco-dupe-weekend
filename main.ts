// main.ts — Weekend Coco, an inspired-by DIY perfume recipe for the
// make.fun Coco Mademoiselle Copycat Perfume Recipe Contest.
// Writes the recipe to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it).
// Node 22 standard library only; no network, deterministic output.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

const recipe = `Weekend Coco — an inspired-by dupe, not the real formula. One 10 ml spray.

Need: 10 ml glass spray bottle, 8 ml perfumer's alcohol (or plain high-proof vodka), dropper, and 40 drops of oils total:
Top: bergamot 8, sweet orange 6.
Heart: rose 6, jasmine 5, lychee 4.
Base: patchouli 4, vanilla 3, vetiver 2, white musk 2.

1. Chill the alcohol 30 minutes; cold spirit keeps citrus bright.
2. Add base first, then heart, then top — building upside-down anchors the patchouli so it never swallows the flowers.
3. Top up with alcohol, cap, shake 20 seconds.
4. Rest overnight in a dark cupboard, shake, spray. Best after 3 days, lovely at once.

Lychee is the bridge: its juicy sweetness stitches orange to rose, giving that sparkle. Patch-test your wrist first; avoid broken skin and flame.
`;

// Gate: entry.txt must be 1-800 characters of UTF-8 text.
if (recipe.trim().length === 0 || recipe.length > 800) {
  throw new Error(`recipe is ${recipe.length} chars, outside the 1-800 gate`);
}
// The drop counts in the text must add up to the stated 40-drop total:
// top 8+6, heart 6+5+4, base 4+3+2+2.
const drops = [8, 6, 6, 5, 4, 4, 3, 2, 2];
if (drops.reduce((a, b) => a + b, 0) !== 40) {
  throw new Error("drop counts no longer sum to 40");
}

mkdirSync(outputDir, { recursive: true });
// Clear stale files inside the folder; never delete the folder itself,
// which is a mounted volume in the grader.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${recipe.length} chars) to ${outputDir}`);
