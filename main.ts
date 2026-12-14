import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "FORMULA: Studio e-commerce photo of [PRODUCT] in [COLOR/MATERIAL], centered hero shot filling 80% of frame, [ANGLE: 45° three-quarter], on [BACKGROUND: seamless matte white], [LIGHTING: large softbox left, fill right, rim light behind], shot on [LENS: 85mm, f/8], [STYLE: clean premium catalog], sharp label/text, true colors, soft natural shadow, no hands, props, clutter, reflections, or distortion.",
  "EXAMPLE: Studio e-commerce photo of a matte-black 750ml insulated steel bottle, centered hero shot filling 80% of frame, 45° three-quarter, on seamless warm-gray, large softbox left, fill right, rim light behind, shot on 85mm, f/8, clean premium catalog, sharp label/text, true colors, soft natural shadow, no hands, props, clutter, reflections, or distortion.",
].join("\n");

const characters = [...entry].length;
const words = entry.split(/\s+/).filter(Boolean).length;
if (characters > 780) throw new Error(`entry exceeds 780 characters: ${characters}`);
if (words >= 120) throw new Error(`entry must stay under 120 words: ${words}`);
for (const slot of ["[PRODUCT]", "[COLOR/MATERIAL]", "[ANGLE:", "[BACKGROUND:", "[LIGHTING:", "[LENS:", "[STYLE:"]) {
  if (!entry.includes(slot)) throw new Error(`missing slot ${slot}`);
}
if (!entry.startsWith("FORMULA:") || !entry.includes("\nEXAMPLE:")) {
  throw new Error("entry needs a FORMULA line and an EXAMPLE line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${characters}, words: ${words}`);
