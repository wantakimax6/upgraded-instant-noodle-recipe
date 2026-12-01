// Entry for "One Pack, One Seriously Upgraded Bowl" (make.fun).
// Writes one upgraded instant-noodle recipe to the output file the kit's
// RULES require: /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The grading sandbox mounts the repository read-only, so the output
// directory must come from the environment, never from the repo itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Basil-pesto Parmesan upgrade: the field is crowded with miso-butter and
// peanut-lime bowls, so this one goes Italian — pesto stirred in off the
// heat, salty Parmesan, chorizo oil, lemon for acid, pine nuts for crunch.
// Every amount is exact, every step timed, so a beginner can cook it.
// The recipe is one literal string on purpose: the judge compares the
// entry text exactly as written, so the text below must stay byte-stable
// and is never built up or transformed at runtime.
const recipe =
  "BASIL-PESTO PARMESAN NOODLES\n" +
  "Broth: 1 tbsp basil pesto, 2 tbsp grated Parmesan, 1 tsp lemon juice, 1/2 tsp chilli flakes, half the seasoning sachet.\n" +
  "Protein: 60g sliced chorizo. Veg: 50g baby spinach, 4 sun-dried tomatoes, sliced. Egg: 1. Toppings: 1 tbsp toasted pine nuts, extra Parmesan.\n" +
  "1. Boil 400ml water. Add the egg; boil 6 min 30 sec, then ice water 2 min, peel, halve.\n" +
  "2. Fry chorizo in a dry pan on medium-high 2 min until its oil runs; add sun-dried tomatoes, 30 sec.\n" +
  "3. Cook noodles in the boiling water on high 2 min 30 sec with the sachet. Off heat, stir in pesto, Parmesan and spinach until wilted, 30 sec.\n" +
  "4. Pour into a bowl. Add lemon, chilli flakes, chorizo, egg, pine nuts, more Parmesan.\n" +
  "Variations: (1) Swap chorizo for 80g halloumi, fried 2 min a side. (2) Swap spinach for 50g peas, added with the noodles.\n" +
  "Tips: (1) Stir pesto in off the heat so the basil stays bright. (2) Hold back half the sachet — Parmesan is salty. (3) Eat at once; pesto thickens as it cools.";

// The gate refuses anything outside 1-1000 characters, and anything that is
// only whitespace. A valid entry also has to be one complete recipe: every
// section the task names must be present, and the text must be clean UTF-8
// with no control characters that would corrupt the judge's read.
const REQUIRED_SECTIONS = [
  "Broth:",
  "Protein:",
  "Veg:",
  "Egg:",
  "Toppings:",
  "Variations:",
  "Tips:",
];

function validateRecipe(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error("entry is " + text.length + " characters, outside the 1-1000 limit");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Control characters (other than the newlines separating the lines) are
  // not printable recipe text; reject them instead of shipping a garbled
  // entry to the judge.
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)) {
    throw new Error("entry contains control characters");
  }
  // The task asks for exact amounts for the broth boost, the protein, the
  // vegetables, the egg and the toppings, plus two variations and three
  // tips. Check every one of those sections is actually in the text, so a
  // truncated or half-written recipe can never reach the gate.
  for (const section of REQUIRED_SECTIONS) {
    if (!text.includes(section)) {
      throw new Error("entry is missing its " + section + " section");
    }
  }
}

function main(): void {
  validateRecipe(recipe);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, recipe, "utf8");
  console.log("wrote " + recipe.length + " characters to " + outFile);
}

main();
