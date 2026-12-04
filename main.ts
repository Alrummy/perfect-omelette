const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The angle: maximum technique crammed into one pan and one page - every tip is the cheap fix for a way an omelette usually dies (high heat, over-setting, salting the pan instead of the eggs).
const text = "ONE PAN, ONE PERFECT OMELETTE (serves 1). You need: 3 eggs, 1 tbsp butter, 2 tbsp milk, 30 g grated cheese, 1 spring onion sliced, salt, black pepper. Steps: 1) Whisk eggs, milk, salt, pepper until no streaks remain. 2) Melt butter in a nonstick pan on medium-low until foaming, not brown. 3) Pour in eggs; with a spatula, gently push set edges toward the center, tilting the pan so liquid egg fills the gaps, 60-90 sec. 4) When the top is still slightly wet, scatter cheese and spring onion, fold in half, slide onto a warm plate. Variations: A) Mushroom + thyme: fry 50 g sliced mushrooms first, set aside, add before folding. B) Spanish style: add 40 g diced cooked potato and smoked paprika. Tips: 1) Low heat is everything - high heat makes rubber. 2) Take it off the heat while the center still glistens; it finishes on the plate. 3) Salt the eggs, not the pan, for an even set.";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
