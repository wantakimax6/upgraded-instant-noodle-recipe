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
// only whitespace: fail loudly here instead of shipping an invalid entry.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error("entry is " + recipe.length + " characters, outside the 1-1000 limit");
}
if (recipe.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, recipe, "utf8");
console.log("wrote " + recipe.length + " characters to " + outFile);
