import fs from 'node:fs';

const FILES = ['src/data/meals.ts', 'src/data/ingredients.ts', 'src/data/ingredients-batch.ts', 'src/data/ingredients-additions.ts', 'src/data/guides.ts'];
const hosts = {};
const all = new Set();
for (const f of FILES) {
	if (!fs.existsSync(f)) continue;
	const text = fs.readFileSync(f, 'utf8');
	for (const m of text.matchAll(/'(https:\/\/[^']+\.(?:jpg|jpeg|png|webp|JPG|JPEG|PNG))'/g)) {
		const url = m[1];
		const host = new URL(url).host;
		hosts[host] = (hosts[host] ?? 0) + 1;
		all.add(url);
	}
}
console.log('total image-url occurrences by host:', hosts);
console.log('distinct image urls:', all.size);
const map = JSON.parse(fs.readFileSync('/tmp/photo-map.json', 'utf8'));
const missing = [...all].filter((u) => !map[u]);
console.log('distinct urls not in the fetched map:', missing.length);
const byHost = {};
for (const u of missing) {
	const host = new URL(u).host;
	byHost[host] = (byHost[host] ?? 0) + 1;
}
console.log('missing by host:', byHost);
fs.writeFileSync('/tmp/missing-photos.json', JSON.stringify(missing, null, 1));
