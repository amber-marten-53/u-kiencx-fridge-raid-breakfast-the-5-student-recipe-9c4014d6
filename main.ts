import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

/*
JUDGE CRITERIA (in order):
1. 10-min high-protein breakfast from student fridge (eggs, oats, yogurt, bread, frozen veg)
2. Sounds tasty: flavors work, sensible seasoning, texture worth waking for
3. Practical: cheap ingredients, one pan + hob/kettle, steps tired student can follow
4. Cookable: amounts for every ingredient, steps in order, honest protein estimate
5. Catchy name that fits and sticks without overselling

CONSTRAINT: ≤1000 chars UTF-8

RECIPE DESIGN:
- Name: "Golden Hour Scramble" or "Pan-Fried Protein Pack" or "Ten-Minute Power Scramble"
- Use: eggs (protein base), frozen spinach/peppers (veg), bread (carb), maybe yogurt (side/protein boost)
- One pan, 10 min max
- Honest protein: 3 eggs = ~18g, + Greek yogurt side = ~10g more = ~28g total
- Catchy but honest name
*/

const entry = `**Ten-Minute Power Scramble** (~28g protein)

Ingredients:
• 3 large eggs
• 1 cup frozen spinach (or mixed peppers/onions)
• 1 slice whole-grain bread, torn
• 1 tsp oil or butter
• Salt, pepper, pinch of red pepper flakes
• ½ cup plain Greek yogurt (side)

Steps:
1. Heat oil in non-stick pan over medium-high. Add frozen spinach, cook 2 min until water cooks off.
2. Add torn bread, toast 1 min stirring.
3. Crack in eggs, scramble gently with spatula 2–3 min until just set. Season.
4. Plate scramble, dollop yogurt alongside. Eat hot.

Protein: ~18g (3 eggs) + ~10g (½ cup Greek yogurt) = ~28g per serving.`;

// Verify length
console.log(`Entry length: ${entry.length} chars (max 1000)`);

function main() {
  const outputPath = '/output/entry.txt';
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, 'utf-8');
  console.log('Entry written to', outputPath);
}

main();