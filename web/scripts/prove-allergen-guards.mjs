/**
 * Proves each allergen guard fires. For every family it takes a recipe whose
 * ingredient list contains that family, strips the family from the allergen
 * line, runs the validator, and records whether the run went red on that exact
 * check. Where no recipe has the ingredient, it adds one to a scratch copy
 * instead. Restores the file every time.
 *
 * Run: node scripts/prove-allergen-guards.mjs
 */
import { createServer } from 'vite';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const FILE = 'src/data/meals.ts';
const original = fs.readFileSync(FILE, 'utf8');

const server = await createServer({ configFile: false, root: process.cwd(), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { meals } = await server.ssrLoadModule('/src/data/meals.ts');
await server.close();

const FAMILIES = {
	wheat: {
		inList: /\b(flour|bread|breadcrumb|panko|bun|roll|brioche|challah|pasta|noodle|spaghetti|macaroni|tortilla|pastry|pie crust|puff pastry|filo|phyllo|couscous|cracker|semolina|wheat|barley|rye)\b/i,
		inLine: /wheat|gluten/i,
	},
	dairy: {
		inList: /\b(milk|buttermilk|cheese|cheddar|mozzarella|parmesan|pecorino|feta|ricotta|mascarpone|yogurt|yoghurt|ghee|sour cream)\b|\bbutter\b|\bcream\b/i,
		inLine: /dairy|milk|butter|cheese|cream|yog/i,
	},
	egg: { inList: /\beggs?\b|mayonnaise/i, inLine: /egg/i },
	fish: {
		inList: /\b(fish|salmon|cod|tuna|anchov\w*|sardine|mackerel|trout|barramundi|snapper|haddock|halibut|worcestershire)\b/i,
		inLine: /fish|shellfish|salmon|cod|tuna|anchov|sardine|mackerel|trout|barramundi|snapper|haddock|halibut/i,
	},
	shellfish: { inList: /\b(prawn|shrimp|crab|lobster|oyster|mussel|clam|scallop|squid)\b/i, inLine: /shellfish|prawn|shrimp|crab|lobster|oyster|mussel|clam|scallop|squid/i },
	'tree nuts': { inList: /\b(almond|cashew|walnut|pecan|pistachio|hazelnut|macadamia|pine nut)\b/i, inLine: /tree nut|almond|cashew|walnut|pecan|pistachio|hazelnut|macadamia|pine nut/i },
	peanut: { inList: /\bpeanut/i, inLine: /peanut/i },
	soy: { inList: /\b(soy|soya|tofu|tempeh|miso|edamame)\b/i, inLine: /soy/i },
	sesame: { inList: /\b(tahini|sesame)\b/i, inLine: /sesame/i },
	mustard: { inList: /\b(mustard|dijon)\b/i, inLine: /mustard/i },
	sulphites: { inList: /\b(red wine|white wine|marsala|sherry)\b/i, inLine: /sulphite|sulfite/i },
};

const runValidator = () => {
	try {
		return execFileSync('node', ['scripts/validate-data.mjs'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
	} catch (e) {
		return `${e.stdout ?? ''}${e.stderr ?? ''}`;
	}
};

const results = [];
for (const [family, rules] of Object.entries(FAMILIES)) {
	const listOf = (m) => (m.recipeIngredients ?? []).map((r) => r.name).join(' | ');
	let target = meals.find((m) => rules.inList.test(listOf(m)) && rules.inLine.test(m.recipeNotes?.allergens ?? ''));
	let mode = 'stripped the mention';

	if (!target) {
		// No recipe carries this ingredient: add one, so the guard still has to
		// notice a family that arrives in the list without being named.
		target = meals.find((m) => rules.inLine.test(m.recipeNotes?.allergens ?? ''));
		mode = 'added the ingredient';
	}

	if (!target) { results.push({ family, proved: false, why: 'no candidate recipe' }); continue; }

	const line = target.recipeNotes.allergens;
	const lineStart = original.indexOf(line);
	let mutated = original;

	if (mode === 'stripped the mention') {
		mutated = original.slice(0, lineStart) + 'Contains: nothing in particular.' + original.slice(lineStart + line.length);
	} else {
		const first = target.recipeIngredients[0];
		const ingredientText = `{ quantity: '1', unit: '', name: '${family === 'sesame' ? 'tahini' : family === 'shellfish' ? 'prawns' : 'almonds'}' }`;
		const originalText = `{ quantity: '${first.quantity}', unit: '${first.unit}', name: '${first.name}'${first.prep ? `, prep: '${first.prep}'` : ''} }`;
		const at = mutated.indexOf(originalText);
		if (at < 0) { results.push({ family, proved: false, why: 'ingredient not found in source' }); continue; }
		mutated = mutated.slice(0, at) + ingredientText + mutated.slice(at + originalText.length);
	}

	fs.writeFileSync(FILE, mutated);
	const output = runValidator();
	fs.writeFileSync(FILE, original);
	const fired = new RegExp(`FAIL meal: allergen line omits ${family.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s`).test(output);
	results.push({ family, meal: target.slug, mode, proved: fired });
}

fs.writeFileSync(FILE, original);
const clean = runValidator();
console.log(JSON.stringify(results, null, 1));
console.log('restored, validator green again:', /0 hard check\(s\) failing/.test(clean));
