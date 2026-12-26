import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Whisk 1 cup flour to ¾ cup buttermilk (4:3), 2 tsp baking powder, ½ tsp soda/salt, 1 yolk, 2 Tbsp butter; rest 10 min, fold in stiff-whipped white, fry 350°F, flip when bubble holes stay, 1 min more.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
