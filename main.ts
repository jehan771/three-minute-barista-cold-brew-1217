// The 3-Minute Barista Cold Brew Concentrate Formula
// Writes one home cold brew concentrate recipe (177 characters) to
// /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Stir 80g coarse coffee (breadcrumbs) into 640g water (1:8) in jar. " +
  "Cover; steep 16h on counter. Paper-filter twice; never squeeze—it adds bitterness. " +
  "Dilute 1:1 with cold water.";

function main(): void {
  if (recipe.length > 180) {
    throw new Error(`recipe is ${recipe.length} characters, over the 180 cap`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
}

main();
