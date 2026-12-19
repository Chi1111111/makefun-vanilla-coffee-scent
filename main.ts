import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Luxury Vanilla Coffee Room Scent
Makes one small simmer pot for room scent only.
Ingredients: 500 ml water; 2 tbsp ground coffee; 1 tsp vanilla extract; 1 cinnamon stick; 2 strips orange peel; 1 tsp brown sugar.
Method:
1. Add everything to a small saucepan.
2. Bring to a gentle simmer, then keep on the lowest heat for 20-30 minutes, topping up the water as needed.
3. Turn off the heat and let the scent drift through the room.
Scent: warm vanilla and roasted coffee softened by cinnamon and bright orange peel, like a quiet cafe at dusk.
Safety: room scent only in the pan; do not apply to skin, do not drink, and never leave a simmering pan unattended.`;

if (entry.length < 200 || entry.length > 950) {
  throw new Error(`Entry length out of range: ${entry.length}`);
}
if (!entry.includes("vanilla") || !entry.includes("coffee")) {
  throw new Error("Entry must mention vanilla and coffee");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");
const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entry + "\n") {
  throw new Error("Read-back validation failed: entry.txt does not match entry");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
