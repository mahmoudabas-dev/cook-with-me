/**
 * Builds the source, status and fit tables for the swaps.
 *
 * The ingredient pages own the sourcing: every VERIFIED swap there carries a
 * ratio and a link. The recipe rows were written separately, so a recipe could
 * show VERIFIED for a substitution its own ingredient page calls EXPERIMENTAL,
 * and it had no source field at all. This script walks both, matches each
 * substitute to the ingredient-page swap that covers it, and writes two files:
 *
 *   src/data/meal-swap-sources.ts     the source, the status and the fit class
 *                                     for every recipe row
 *   src/data/ingredient-swap-kinds.ts the fit class for every ingredient-page
 *                                     swap, so the badge appears where most of
 *                                     the advice lives
 *
 * meals.ts and ingredients.ts apply the tables, and meals.ts enforces the rule
 * on every row: a recipe row that says VERIFIED without a source becomes
 * CONDITIONAL.
 *
 * Everything it reads lives in the repository, so it runs on a clean checkout.
 */
import { createServer } from 'vite';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const dataPath = (name) => fileURLToPath(new URL(`./data/${name}`, import.meta.url));
const CLASSIFICATION = dataPath('swap-classification.csv');

const server = await createServer({
	configFile: false, root: process.cwd(), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error',
	optimizeDeps: { noDiscovery: true, include: [] },
});
const { ingredients } = await server.ssrLoadModule('/src/data/ingredients.ts');
const { meals } = await server.ssrLoadModule('/src/data/meals.ts');

// The loaded data already has the generated tables applied, so the authored
// status has to come from the source text: v(...) is VERIFIED, c(...) is
// CONDITIONAL. Without this the script would read its own output and rows would
// flip between runs.
const authored = new Map();
{
	const text = fs.readFileSync('src/data/meals.ts', 'utf8');
	for (const block of text.split(/\n\t\{ slug: '/).slice(1)) {
		const slug = block.slice(0, block.indexOf("'"));
		for (const call of block.matchAll(/\b([vc])\('([^']*)', '([^']*)', '([^']*)'/g)) {
			authored.set(`${slug}|${call[3]}|${call[4]}`, call[1] === 'v' ? 'VERIFIED' : 'CONDITIONAL');
		}
	}
}
await server.close();

const rank = { EXPERIMENTAL: 0, CONDITIONAL: 1, VERIFIED: 2 };
const weakest = (list) => list.reduce((a, b) => (rank[b] < rank[a] ? b : a));

/** Lower case, parentheticals dropped, punctuation flattened. */
const norm = (v) => v.toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const singular = (w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
const toks = (v) => norm(v).split(' ').filter(Boolean).map(singular);

/** Reads a CSV with quoted fields. */
const parseCsv = (text) => {
	const rows = [];
	let row = [], cell = '', quoted = false;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i];
		if (quoted) {
			if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
			else if (ch === '"') quoted = false;
			else cell += ch;
		} else if (ch === '"') quoted = true;
		else if (ch === ',') { row.push(cell); cell = ''; }
		else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
		else if (ch !== '\r') cell += ch;
	}
	if (cell || row.length) { row.push(cell); rows.push(row); }
	return rows;
};

// ------------------------------------------------------------------ the fit class
// The reviewer's first pass over every ingredient-page swap. It is a heuristic:
// it is the best guess available, not a settled classification, and the pages
// present it as such.
const CLASS = { direct: 'direct', functional: 'functional', partial: 'partial', 'requires adjustment': 'adjust' };
const ingredientKinds = {};
{
	const [header, ...rows] = parseCsv(fs.readFileSync(CLASSIFICATION, 'utf8'));
	const col = (name) => header.indexOf(name);
	const slugAt = col('ingredient_slug'), subAt = col('substitute'), classAt = col('proposed_class_HEURISTIC');
	for (const row of rows) {
		if (!row[slugAt]) continue;
		const kind = CLASS[(row[classAt] ?? '').trim()];
		if (kind) ingredientKinds[`${row[slugAt]}|${row[subAt]}`] = kind;
	}
}

// Four rows the reviewer named: the first pass called these direct substitutes
// when they change the fat itself (cream to coconut cream, butter to shortening),
// the protein (all-purpose flour to bread flour) or the sugar (maple syrup to
// honey). A substitute that changes the thing the ingredient was doing is not a
// direct one, whatever the volume says.
const KIND_OVERRIDES = {
	'heavy-cream|Coconut cream': 'functional',
	'all-purpose-flour|Bread flour': 'functional',
	'butter|Vegetable shortening': 'functional',
	'maple-syrup|Honey': 'functional',
};
let reclassified = 0;
for (const [key, kind] of Object.entries(KIND_OVERRIDES)) {
	if (ingredientKinds[key] && ingredientKinds[key] !== kind) { ingredientKinds[key] = kind; reclassified++; }
}

// Swaps written after the reviewer's pass, classified here by the same rubric so
// that no page swap ships unlabelled.
const KIND_ADDITIONS = {
	'peanut-butter|Cashew butter or tahini': 'functional',
};
for (const [key, kind] of Object.entries(KIND_ADDITIONS)) {
	if (!ingredientKinds[key]) ingredientKinds[key] = kind;
}

// ------------------------------------------------------------------ the matcher
// A page swap can be named "Rolled oats for dry breadcrumbs": the head noun says
// what the substitute is, the "for" clause says what it replaces. Matching on
// the whole string missed a recipe row that says "Oats" or "Margarine", which is
// how two rows lost a badge they had earned.
const pageSwaps = [];
for (const ing of ingredients) {
	for (const s of ing.swaps ?? []) {
		const parts = norm(s.name).match(/^(.*?)\s+for\s+(.*)$/);
		pageSwaps.push({
			page: ing.slug,
			name: s.name,
			status: s.status,
			source: s.source,
			norm: norm(s.name),
			head: parts ? parts[1] : norm(s.name),
			headToks: toks(parts ? parts[1] : s.name),
			targetToks: parts ? toks(parts[2]) : [],
			kind: ingredientKinds[`${ing.slug}|${s.name}`] ?? (s.status === 'VERIFIED' ? 'direct' : s.status === 'EXPERIMENTAL' ? 'experimental' : 'adjust'),
		});
	}
}

const score = (part, ps, ingredient) => {
	const p = toks(part);
	if (!p.length) return null;
	const covered = p.every((t) => ps.headToks.includes(t)) || ps.headToks.every((t) => p.includes(t));
	if (!covered) return null;
	let s = 0;
	if (norm(part) === ps.norm) s += 100;
	if (norm(part) === ps.head) s += 40;
	if (ps.targetToks.length) {
		const ing = toks(ingredient);
		if (ps.targetToks.some((t) => ing.includes(t))) s += 30;
	}
	return s - Math.abs(ps.headToks.length - p.length) * 2;
};

const bestMatch = (part, ingredient) => {
	const owner = norm(ingredient);
	let best = null;
	for (const ps of pageSwaps) {
		const s = score(part, ps, ingredient);
		if (s === null) continue;
		// The page for the ingredient being swapped is the authority; another page
		// that happens to offer the same substitute is a fallback.
		const owning = ps.page === owner || owner.includes(norm(ps.page.replaceAll('-', ' ')));
		const total = s + (owning ? 20 : 0);
		if (!best || total > best.total) best = { ps, total };
	}
	return best ? best.ps : null;
};

/** One named option: the substitute itself, or the base of a made-up mixture. */
const matchOne = (part, ingredient) => {
	const direct = bestMatch(part, ingredient);
	if (direct) return direct;
	if (/\s\+\s/.test(part)) return bestMatch(part.split(/\s\+\s/)[0], ingredient);
	return null;
};

/**
 * Resolves a recipe row's substitute to the page swaps that cover it. A row that
 * names two options ("Provolone or vegan cheese") is covered by both, so it
 * takes the weaker of their statuses and only shows a source when every option
 * it names points at the same one.
 */
const resolve = (substitute, ingredient) => {
	const whole = bestMatch(substitute, ingredient);
	if (whole) return [whole];
	if (/\s+or\s+/i.test(substitute)) {
		return substitute.split(/\s+or\s+/i).map((part) => matchOne(part.trim(), ingredient)).filter(Boolean);
	}
	const base = matchOne(substitute, ingredient);
	return base ? [base] : [];
};

// ------------------------------------------------------------------ the tables
const sources = {};
const statuses = {};
const kinds = {};
let downgraded = 0, aligned = 0, sourced = 0, kindFromPage = 0, unmatched = 0;

for (const meal of meals) {
	for (const swap of meal.swaps ?? []) {
		const key = `${meal.slug}|${swap.ingredient}|${swap.substitute}`;
		const authoredStatus = authored.get(key) ?? 'CONDITIONAL';
		const matches = resolve(swap.substitute, swap.ingredient);

		let status = authoredStatus;
		if (matches.length) {
			const allowed = weakest(matches.map((m) => m.status));
			if (rank[allowed] < rank[authoredStatus]) { status = allowed; aligned++; }
		} else if (authoredStatus === 'VERIFIED') {
			status = 'CONDITIONAL';
			downgraded++;
			unmatched++;
		}

		const sourceNames = new Set(matches.map((m) => m.source?.name).filter(Boolean));
		const sourceUrls = new Set(matches.map((m) => m.source?.url).filter(Boolean));
		if (status === 'VERIFIED' && matches.length && sourceNames.size === 1 && sourceUrls.size === 1) {
			const src = matches.find((m) => m.source)?.source;
			if (src) { sources[key] = { name: src.name, url: src.url }; sourced++; }
			else { status = 'CONDITIONAL'; downgraded++; }
		} else if (status === 'VERIFIED') {
			status = 'CONDITIONAL';
			downgraded++;
		}

		statuses[key] = status;

		const matchedKinds = matches.map((m) => m.kind);
		if (matchedKinds.length && matchedKinds.every((k) => k === matchedKinds[0])) {
			kinds[key] = matchedKinds[0];
			kindFromPage++;
		} else {
			kinds[key] = status === 'VERIFIED' ? 'direct' : status === 'EXPERIMENTAL' ? 'experimental' : 'adjust';
		}
	}
}

const q = (v) => "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const header = (title, lines) => [`/**`, ` * ${title}`, ` *`, ...lines.map((l) => ` * ${l}`), ` */`];

const mealFile = [
	`import type { SwapKind } from './ingredients';`,
	``,
	...header('Generated by scripts/build-swap-sources.mjs from the ingredient pages, which own the', [
		'sourcing. Do not hand-edit: re-run the script after changing either data file.',
		'',
		`${sourced} recipe swaps inherit a published source, ${aligned} were lowered to the`,
		`ingredient page's status, ${downgraded} could not be matched to a page and lost a`,
		'VERIFIED badge they could not support.',
	]),
	`export const mealSwapSources: Record<string, { name: string; url: string }> = {`,
	...Object.entries(sources).map(([k, v]) => `\t${q(k)}: { name: ${q(v.name)}, url: ${q(v.url)} },`),
	`};`,
	``,
	`export const mealSwapStatus: Record<string, 'VERIFIED' | 'CONDITIONAL' | 'EXPERIMENTAL'> = {`,
	...Object.entries(statuses).map(([k, v]) => `\t${q(k)}: ${q(v)},`),
	`};`,
	``,
	`export const mealSwapKinds: Record<string, SwapKind> = {`,
	...Object.entries(kinds).map(([k, v]) => `\t${q(k)}: ${q(v)},`),
	`};`,
	``,
].join('\n');
fs.writeFileSync('src/data/meal-swap-sources.ts', mealFile);

const ingredientFile = [
	`import type { SwapKind } from './ingredients';`,
	``,
	...header('Generated by scripts/build-swap-sources.mjs from the reviewer\'s first pass over every', [
		'ingredient-page swap (scripts/data/swap-classification.csv). It is a heuristic: the',
		'class is a best guess at how the substitute behaves, not a settled finding.',
	]),
	`export const ingredientSwapKinds: Record<string, SwapKind> = {`,
	...Object.entries(ingredientKinds).map(([k, v]) => `\t${q(k)}: ${q(v)},`),
	`};`,
	``,
].join('\n');
fs.writeFileSync('src/data/ingredient-swap-kinds.ts', ingredientFile);

console.log(
	'meal sources:', Object.keys(sources).length,
	'| aligned:', aligned,
	'| downgraded:', downgraded,
	'| kinds from the page:', kindFromPage,
	'| kinds total:', Object.keys(kinds).length,
	'| ingredient kinds:', Object.keys(ingredientKinds).length,
	'| reclassified:', reclassified,
);
