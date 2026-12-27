/**
 * Data validation for the ingredient and recipe catalogue.
 *
 * Run with `npm run validate:data`. It loads the real modules through Vite (the
 * same transform the app uses), so it checks the data the site actually ships
 * rather than a copy. Every check reports counts and the offending records, and
 * the process exits non-zero when a check that must hold fails.
 *
 * A finding is not automatically a bug: some checks report advisory counts
 * (an ingredient with no swaps, a recipe with no difficulty) that a human still
 * has to judge. The `hard` flag says whether the run fails.
 */
import { createServer } from 'vite';

const server = await createServer({
	configFile: false,
	root: process.cwd(),
	server: { middlewareMode: true },
	appType: 'custom',
	logLevel: 'error',
	optimizeDeps: { noDiscovery: true, include: [] },
});

const load = async (path) => server.ssrLoadModule(path);

const {
	ingredients, categories, contexts, diets: dietVocabulary, functions: functionVocabulary,
} = await load('/src/data/ingredients.ts');
const { meals, mealCategories } = await load('/src/data/meals.ts');
const { mealSteps } = await load('/src/data/meal-steps.ts');
const { ingredientSwapKinds, decidedSwapKinds } = await load('/src/data/ingredient-swap-kinds.ts');

const findings = [];
const report = (check, severity, hard, items) => {
	findings.push({ check, severity, hard, count: items.length, items: items.slice(0, 25) });
};

const ingredientSlugs = new Set(ingredients.map(i => i.slug));
const swapStatuses = new Set(['VERIFIED', 'CONDITIONAL', 'EXPERIMENTAL']);
const dietSet = new Set(dietVocabulary);

// ---------------------------------------------------------------- ingredients
const dup = (values) => {
	const seen = new Map();
	for (const v of values) seen.set(v, (seen.get(v) ?? 0) + 1);
	return [...seen.entries()].filter(([, n]) => n > 1).map(([v, n]) => `${v} x${n}`);
};

report('ingredient: duplicate slug', 'HIGH', true, dup(ingredients.map(i => i.slug)));
report('ingredient: duplicate name', 'MEDIUM', false, dup(ingredients.map(i => i.name.toLowerCase())));

const allNames = ingredients.flatMap(i => [i.name, ...(i.aliases ?? [])].map(n => n.toLowerCase()));
report('ingredient: name or alias used twice', 'MEDIUM', false, dup(allNames));

report('ingredient: missing description', 'MEDIUM', true, ingredients.filter(i => !i.description || i.description.length < 40).map(i => i.slug));
report('ingredient: missing category', 'HIGH', true, ingredients.filter(i => !categories.includes(i.category)).map(i => `${i.slug}: ${i.category}`));
report('ingredient: missing functions', 'MEDIUM', false, ingredients.filter(i => !i.functions?.length).map(i => i.slug));
report('ingredient: function outside the fixed vocabulary', 'MEDIUM', true,
	ingredients.flatMap(i => (i.functions ?? []).filter(f => !functionVocabulary.includes(f)).map(f => `${i.slug}: ${f}`)));
report('ingredient: no swaps', 'LOW', false, ingredients.filter(i => !i.swaps?.length).map(i => i.slug));

const badContexts = [];
const badStatus = [];
const verifiedNoSource = [];
const verifiedNoRatio = [];
const experimentalWithRatio = [];
const swapFieldMissing = [];
const dietOutsideVocabulary = [];
const duplicateSwapName = [];
const nutFreeWithNut = [];
const nutFreeWithSesame = [];
const glutenFreeWithSoySauce = [];
const placeholderAlt = [];
const photoNoLicenseUrl = [];
const amountUnits = new Set();
const NUTS = /almond|cashew|walnut|pecan|pistachio|hazelnut|macadamia|brazil nut|pine nut|peanut/i;
const SESAME = /tahini|sesame/i;
const SOY = /soy sauce|soya sauce/i;

for (const ing of ingredients) {
	for (const swap of ing.swaps ?? []) {
		if (!swapStatuses.has(swap.status)) badStatus.push(`${ing.slug}: ${swap.status}`);
		for (const c of swap.contexts ?? []) if (!contexts.includes(c)) badContexts.push(`${ing.slug}: ${c}`);
		for (const field of ['name', 'flavor', 'texture', 'instructions', 'limitation']) {
			if (!swap[field]) swapFieldMissing.push(`${ing.slug}: ${swap.name} missing ${field}`);
		}
		if (swap.status === 'VERIFIED' && !swap.source) verifiedNoSource.push(`${ing.slug}: ${swap.name}`);
		if (swap.status === 'VERIFIED' && !swap.ratio) verifiedNoRatio.push(`${ing.slug}: ${swap.name}`);
		if (swap.status === 'EXPERIMENTAL' && swap.ratio) experimentalWithRatio.push(`${ing.slug}: ${swap.name}`);
		for (const d of swap.diets ?? []) if (!dietSet.has(d)) dietOutsideVocabulary.push(`${ing.slug}: ${swap.name} → ${d}`);
		if ((swap.diets ?? []).includes('Nut-free') && NUTS.test(swap.name)) nutFreeWithNut.push(`${ing.slug}: ${swap.name}`);
		if ((swap.diets ?? []).includes('Gluten-free') && SOY.test(swap.name)) glutenFreeWithSoySauce.push(`${ing.slug}: ${swap.name}`);
		if ((swap.diets ?? []).includes('Nut-free') && SESAME.test(swap.name)) nutFreeWithSesame.push(`${ing.slug}: ${swap.name}`);
		for (const a of swap.amounts ?? []) amountUnits.add(a.unit);
	}
	const names = (ing.swaps ?? []).map(s => s.name.toLowerCase());
	const repeated = dup(names);
	for (const r of repeated) duplicateSwapName.push(`${ing.slug}: ${r}`);
	if (ing.photo) {
		if (!ing.photo.licenseUrl) photoNoLicenseUrl.push(`${ing.slug} (${ing.photo.license})`);
		if (/photo$|^[A-Z][a-z]+ (photo|image)$/i.test(ing.photo.alt ?? '')) placeholderAlt.push(`${ing.slug}: "${ing.photo.alt}"`);
	}
}

report('swap: status outside VERIFIED/CONDITIONAL/EXPERIMENTAL', 'HIGH', true, badStatus);
report('swap: context not in the app vocabulary', 'MEDIUM', false, badContexts);
report('swap: required text field empty', 'HIGH', true, swapFieldMissing);
report('swap: VERIFIED without a source', 'HIGH', true, verifiedNoSource);
report('swap: VERIFIED without a ratio', 'HIGH', true, verifiedNoRatio);
report('swap: EXPERIMENTAL that prints a ratio', 'MEDIUM', false, experimentalWithRatio);
report('swap: diet tag outside the vocabulary', 'MEDIUM', false, dietOutsideVocabulary);
report('swap: Nut-free on a substitute that contains a nut', 'HIGH', true, nutFreeWithNut);
report('swap: Gluten-free on a soy-sauce substitute', 'HIGH', true, glutenFreeWithSoySauce);
// Decided, not outstanding: sesame is not a tree nut, so Nut-free is literally true on a
// tahini or sesame substitute, and pulling the tag would hide those rows from someone
// with a nut allergy who is fine with sesame. The cards name sesame as a declared
// allergen instead, which is the safety information that matters here.
report('swap: Nut-free on a sesame or tahini substitute (correct: sesame is not a tree nut, and the card names it as an allergen)', 'INFO', false, nutFreeWithSesame);
report('swap: no fit class', 'MEDIUM', true,
	ingredients.flatMap(i => (i.swaps ?? []).filter(s => !s.kind).map(s => `${i.slug}: ${s.name}`)));
// The classes the audit decided explicitly. A later generator run must not
// quietly lose them, so they are asserted rather than trusted.
report('swap: class the audit decided has drifted', 'HIGH', true,
	Object.entries(decidedSwapKinds).filter(([key, kind]) => ingredientSwapKinds[key] !== kind)
		.map(([key, kind]) => `${key} should be ${kind}, is ${ingredientSwapKinds[key] ?? 'unset'}`));
// A page about a sesame ingredient that carries Nut-free advice has to say that
// sesame itself is a declared major allergen, or the tag reads as safety advice.
report('swap: Nut-free on a sesame ingredient without naming the allergen', 'HIGH', true,
	ingredients.flatMap(i => (i.swaps ?? [])
		.filter(s => SESAME.test(i.slug) && (s.diets ?? []).includes('Nut-free'))
		.filter(s => !(/sesame/i.test(s.limitation) && /allergen/i.test(s.limitation)))
		.map(s => `${i.slug}: ${s.name}`)));
report('swap: same substitute twice on one page', 'MEDIUM', false, duplicateSwapName);
report('photo: missing licence URL', 'LOW', false, photoNoLicenseUrl);
report('photo: placeholder or editorial alt text', 'MEDIUM', false, placeholderAlt);
report('swap: amount units in use', 'INFO', false, [...amountUnits].map(u => `unit: ${u}`));

// --------------------------------------------------------------------- meals
report('meal: duplicate slug', 'HIGH', true, dup(meals.map(m => m.slug)));
report('meal: duplicate name', 'MEDIUM', false, dup(meals.map(m => m.name.toLowerCase())));
report('meal: missing description', 'HIGH', true, meals.filter(m => !m.description || m.description.length < 30).map(m => m.slug));
report('meal: category outside the vocabulary', 'MEDIUM', false, meals.filter(m => !mealCategories.includes(m.category)).map(m => `${m.slug}: ${m.category}`));
report('meal: no ingredients', 'HIGH', true, meals.filter(m => !m.recipeIngredients?.length).map(m => m.slug));
report('meal: no source', 'HIGH', true, meals.filter(m => !m.recipeSources?.length).map(m => m.slug));
report('meal: no photo credit', 'HIGH', true, meals.filter(m => !m.photo?.credit).map(m => m.slug));
report('meal: no steps', 'HIGH', true, meals.filter(m => !(mealSteps[m.slug]?.length)).map(m => m.slug));
report('meal: steps for a recipe that does not exist', 'MEDIUM', false, Object.keys(mealSteps).filter(slug => !meals.some(m => m.slug === slug)));
report('meal: fewer than three steps', 'LOW', false, meals.filter(m => (mealSteps[m.slug]?.length ?? 0) < 3).map(m => m.slug));
report('meal: no difficulty', 'MEDIUM', false, meals.filter(m => !m.difficulty).map(m => m.slug));
report('meal: difficulty outside Easy/Medium/Hard', 'MEDIUM', false, meals.filter(m => m.difficulty && !['Easy', 'Medium', 'Hard'].includes(m.difficulty)).map(m => `${m.slug}: ${m.difficulty}`));
report('meal: no allergen note', 'HIGH', true, meals.filter(m => !m.recipeNotes?.allergens).map(m => m.slug));
report('meal: no storage note', 'MEDIUM', false, meals.filter(m => !m.recipeNotes?.storage).map(m => m.slug));
// The allergen lines were derived from the ingredient lists, and a derivation
// that can say "a sandwich has no wheat" is a draft on every row. These checks
// catch the dangerous direction only: an allergen in the ingredient list that
// the line does not mention at all. Each family is its own check so that each
// one can be proven to fire on its own.
const plantFat = (text, word) => new RegExp(`(coconut|almond|soy|soya|oat|rice|cashew|hemp|pea|macadamia|peanut|cocoa|apple|shea)\\s+${word}`, 'i').test(text);
const ALLERGEN_FAMILIES = [
	{
		name: 'wheat',
		inList: (s) => /\b(flour|bread|breadcrumbs?|panko|buns?|rolls?|brioche|challah|pasta|noodles?|spaghetti|macaroni|fettuccine|tagliatelle|tortilla|pastry|pie crust|puff pastry|filo|phyllo|couscous|crackers?|graham|semolina|wheat|barley|rye|muffins?|biscuits?|ladyfingers|savoiardi|soy sauce)\b/i.test(s),
		inLine: (s) => /wheat|gluten/i.test(s),
	},
	{
		name: 'dairy',
		inList: (s) => /\b(milk|buttermilk|cheese|cheddar|mozzarella|parmesan|parmigiano|pecorino|romano|gruy[eè]re|feta|ricotta|mascarpone|yogurt|yoghurt|ghee|half[- ]and[- ]half|sour cream|cr[eè]me fra[iî]che)\b/i.test(s)
			|| (/\bcream\b/i.test(s) && !/coconut cream|cream of tartar/i.test(s))
			|| (/\bbutter\b/i.test(s) && !plantFat(s, 'butter')),
		inLine: (s) => /dairy|milk|butter|cheese|cream|yog/i.test(s),
	},
	{
		name: 'egg',
		inList: (s) => /\beggs?\b|mayonnaise|meringue|aioli/i.test(s),
		inLine: (s) => /egg/i.test(s),
	},
	{
		name: 'fish',
		inList: (s) => /\b(fish|salmon|cod|tuna|anchov\w*|sardine|mackerel|trout|barramundi|snapper|haddock|halibut|sea bass|monkfish|worcestershire|fish sauce|dashi)\b/i.test(s),
		inLine: (s) => /\b(fish|salmon|cod|tuna|anchov\w*|sardine|mackerel|trout|barramundi|snapper|haddock|halibut)\b/i.test(s),
	},
	{
		name: 'shellfish',
		inList: (s) => /\b(prawn|shrimp|crab|lobster|oyster|mussel|clam|scallop|squid|langoustine|oyster sauce)\b/i.test(s),
		inLine: (s) => /shellfish|prawn|shrimp|crab|lobster|oyster|mussel|clam|scallop|squid/i.test(s),
	},
	{
		name: 'tree nuts',
		inList: (s) => /\b(almonds?|cashews?|walnuts?|pecans?|pistachios?|hazelnuts?|macadamias?|brazil nuts?|pine nuts?|praline|marzipan|nuts)\b/i.test(s),
		inLine: (s) => /tree nut|almond|cashew|walnut|pecan|pistachio|hazelnut|macadamia|brazil nut|pine nut/i.test(s),
	},
	{
		name: 'peanut',
		inList: (s) => /\bpeanut/i.test(s),
		inLine: (s) => /peanut/i.test(s),
	},
	{
		name: 'soy',
		inList: (s) => /\b(soy|soya|tofu|tempeh|miso|edamame)\b/i.test(s),
		inLine: (s) => /soy/i.test(s),
	},
	{
		name: 'sesame',
		inList: (s) => /\b(tahini|sesame)\b/i.test(s),
		inLine: (s) => /sesame/i.test(s),
	},
	{
		// Declared in Canada and, above 10 mg/kg, in Australia.
		name: 'mustard',
		inList: (s) => /\b(mustard|dijon)\b/i.test(s),
		inLine: (s) => /mustard/i.test(s),
	},
	{
		// Added sulphites must be declared above 10 mg/kg in Australia, and the
		// only source in this collection is wine.
		name: 'sulphites',
		inList: (s) => /\b(red wine|white wine|marsala|sherry|madeira|port|sulphite|sulfite)\b/i.test(s),
		inLine: (s) => /sulphite|sulfite/i.test(s),
	},
];
for (const family of ALLERGEN_FAMILIES) {
	report(`meal: allergen line omits ${family.name}`, 'HIGH', true,
		meals.filter(m => family.inList((m.recipeIngredients ?? []).map(r => r.name).join(' | ')))
			.filter(m => !family.inLine(m.recipeNotes?.allergens ?? ''))
			.map(m => m.slug));
}

// The other direction: a line that names an allergen the ingredient list does not
// contain. Over-claiming is safer than omitting, but it is still wrong, and it is
// how a scripted edit lands on the wrong recipe.
for (const family of ALLERGEN_FAMILIES) {
	report(`meal: allergen line claims ${family.name} the list does not contain`, 'MEDIUM', false,
		// Only the positive part of the line counts: "No wheat, dairy or egg appears
		// in the list" is the opposite of a claim.
		meals.filter(m => family.inLine((m.recipeNotes?.allergens ?? '').split(/\bNo\b/)[0]))
			.filter(m => !family.inList((m.recipeIngredients ?? []).map(r => r.name).join(' | ')))
			.map(m => m.slug));
}
report('meal: core ingredient slug does not resolve', 'HIGH', true,
	meals.flatMap(m => (m.coreIngredients ?? []).filter(c => c.slug && !ingredientSlugs.has(c.slug)).map(c => `${m.slug}: ${c.name} → /ingredients/${c.slug}`)));
report('meal: core ingredient role outside the Role type', 'MEDIUM', false,
	meals.flatMap(m => (m.coreIngredients ?? []).filter(c => !['Binding', 'Moisture', 'Acidity', 'Fat', 'Leavening', 'Savory umami', 'Flavor', 'Structure', 'Sweetness'].includes(c.role)).map(c => `${m.slug}: ${c.name} → ${c.role}`)));
report('meal: VERIFIED recipe swap with no source', 'HIGH', true,
	meals.flatMap(m => (m.swaps ?? []).filter(s => s.status === 'VERIFIED' && !s.source).map(s => `${m.slug}: ${s.ingredient} → ${s.substitute}`)));
report('meal: recipe swap with no ratio', 'MEDIUM', false,
	meals.flatMap(m => (m.swaps ?? []).filter(s => !s.ratio).map(s => `${m.slug}: ${s.ingredient} → ${s.substitute}`)));
report('meal: recipe swap status outside the three labels', 'HIGH', true,
	meals.flatMap(m => (m.swaps ?? []).filter(s => !['VERIFIED', 'CONDITIONAL', 'EXPERIMENTAL'].includes(s.status)).map(s => `${m.slug}: ${s.status}`)));

// A ratio has to be written from the row's side: what you need of the substitute
// to replace the ingredient. When the text names the ingredient first and the
// substitute second, the card tells the cook to do the opposite.
const backwards = [];
for (const m of meals) {
	for (const s of m.swaps ?? []) {
		if (!s.source || !s.ratio) continue;
		const ratio = s.ratio.toLowerCase();
		const ing = s.ingredient.toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
		const sub = s.substitute.toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
		const ingAt = ratio.indexOf(ing);
		const subAt = ratio.indexOf(sub);
		if (ingAt >= 0 && subAt >= 0 && ingAt < subAt) {
			backwards.push(`${m.slug}: ${s.ingredient} → ${s.substitute} — "${s.ratio}"`);
		}
	}
}
report('meal: sourced ratio names the ingredient before the substitute', 'HIGH', true, backwards);

// Celsius and Fahrenheit should appear together, and an explicit pair must agree.
const loneTemps = [];
const wrongConversion = [];
for (const m of meals) {
	const text = [m.recipeNotes?.storage, m.recipeNotes?.mistakes, ...(mealSteps[m.slug] ?? [])].filter(Boolean).join(' ');
	const paired = new Set();
	for (const match of text.matchAll(/(\d{2,3}(?:\.\d)?)\s*°?\s*([FC])\s*\(\s*(\d{2,3}(?:\.\d)?)\s*°?\s*([FC])\s*\)/g)) {
		const [a, aUnit, b, bUnit] = [Number(match[1]), match[2], Number(match[3]), match[4]];
		paired.add(`${match[1]}${aUnit}`).add(`${match[3]}${bUnit}`);
		const [f, c] = aUnit === 'F' ? [a, b] : [b, a];
		if (aUnit === bUnit) wrongConversion.push(`${m.slug}: ${a}${aUnit} paired with ${b}${bUnit}`);
		else if (Math.abs((f - 32) * 5 / 9 - c) > 6) wrongConversion.push(`${m.slug}: ${f}F paired with ${c}C (should be ${Math.round((f - 32) * 5 / 9)}C)`);
	}
	for (const match of text.matchAll(/(\d{2,3}(?:\.\d)?)\s*°?\s*([FC])\b/g)) {
		const key = `${match[1]}${match[2]}`;
		if (!paired.has(key)) loneTemps.push(`${m.slug}: ${key} without the other scale`);
	}
}
report('meal: temperature with only one scale', 'LOW', false, [...new Set(loneTemps)]);
report('meal: Celsius does not match the Fahrenheit by more than 6 degrees', 'MEDIUM', false, [...new Set(wrongConversion)]);

// ---------------------------------------------------------------- consistency
const ingredientSwap = new Map();
for (const ing of ingredients) for (const s of ing.swaps ?? []) {
	ingredientSwap.set(`${ing.slug}|${s.name.toLowerCase()}`, s);
}
const rank = { EXPERIMENTAL: 0, CONDITIONAL: 1, VERIFIED: 2 };
const slugOf = (name) => name.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const contradictions = [];
for (const m of meals) {
	for (const s of m.swaps ?? []) {
		// Compare with the page for the ingredient being swapped, not every page
		// that happens to offer the same substitute: those are different claims.
		const owner = slugOf(s.ingredient);
		// A row that names two options ("Provolone or vegan cheese") makes a claim
		// about each of them, so each one has to be checked, not the whole string.
		const options = [s.substitute, ...s.substitute.split(/\s+or\s+/i)];
		for (const option of options) {
			for (const candidate of [option, option.split(/\s\+\s/)[0]]) {
				const ingSwap = ingredientSwap.get(`${owner}|${candidate.toLowerCase().trim()}`);
				if (!ingSwap) continue;
				if (rank[s.status] > rank[ingSwap.status]) {
					contradictions.push(`${m.slug}: ${s.ingredient} → ${candidate.trim()} is ${s.status} on the recipe, ${ingSwap.status} on /ingredients/${owner}`);
				}
			}
		}
	}
}
report('consistency: recipe swap more confident than the ingredient page', 'HIGH', false, contradictions);

console.log(`\nIngredients: ${ingredients.length} | swaps: ${ingredients.reduce((n, i) => n + (i.swaps?.length ?? 0), 0)} | photos: ${ingredients.filter(i => i.photo).length}`);
console.log(`Meals: ${meals.length} | recipe swaps: ${meals.reduce((n, m) => n + (m.swaps?.length ?? 0), 0)} | step sets: ${Object.keys(mealSteps).length}\n`);

let failed = 0;
for (const f of findings) {
	const mark = f.count === 0 ? 'ok  ' : f.hard ? 'FAIL' : 'warn';
	if (f.count > 0 && f.hard) failed++;
	console.log(`${mark} ${f.check.padEnd(58)} ${String(f.count).padStart(4)}${f.count ? '  e.g. ' + f.items.slice(0, 3).join(' | ') : ''}`);
}

await server.close();
console.log(`\n${failed} hard check(s) failing.`);
process.exit(failed > 0 ? 1 : 0);
