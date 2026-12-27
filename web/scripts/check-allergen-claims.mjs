import { createServer } from 'vite';

const server = await createServer({ configFile: false, root: process.cwd(), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { meals } = await server.ssrLoadModule('/src/data/meals.ts');
await server.close();

const MUSTARD = /\b(mustard|dijon)\b/i;
const WINE = /\b(red wine|white wine|marsala|sherry|madeira|port)\b/i;

const rows = [];
for (const m of meals) {
	const line = m.recipeNotes?.allergens ?? '';
	if (!/mustard|sulphite/i.test(line)) continue;
	const names = (m.recipeIngredients ?? []).map((r) => r.name);
	const mustardIn = names.filter((n) => MUSTARD.test(n));
	const wineIn = names.filter((n) => WINE.test(n));
	rows.push({
		slug: m.slug,
		claimsMustard: /mustard/i.test(line),
		mustardIngredients: mustardIn,
		claimsSulphites: /sulphite/i.test(line),
		wineIngredients: wineIn,
	});
}
for (const r of rows) {
	const ok = (!r.claimsMustard || r.mustardIngredients.length > 0) && (!r.claimsSulphites || r.wineIngredients.length > 0);
	console.log(`${ok ? 'OK  ' : 'BAD '} ${r.slug} | mustard: ${r.claimsMustard ? r.mustardIngredients.join(', ') || 'NONE' : '-'} | sulphites: ${r.claimsSulphites ? r.wineIngredients.join(', ') || 'NONE' : '-'}`);
}
console.log('rows:', rows.length);
