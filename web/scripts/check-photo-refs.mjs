import fs from 'node:fs';
import path from 'node:path';

const FILES = ['src/data/meals.ts', 'src/data/ingredients.ts', 'src/data/ingredients-batch.ts', 'src/data/ingredients-additions.ts', 'src/data/guides.ts'];
const local = new Set();
const remote = [];
for (const f of FILES) {
	if (!fs.existsSync(f)) continue;
	const text = fs.readFileSync(f, 'utf8');
	for (const m of text.matchAll(/((?:url|image): )'(https?:\/\/[^']+\.(?:jpg|jpeg|png|webp|JPG|JPEG|PNG))'/g)) remote.push(`${f}: ${m[2]}`);
	for (const m of text.matchAll(/((?:url|image): )'(\/photos\/[^']+)'/g)) local.add(m[2]);
}
const have = new Set(fs.readdirSync('public/photos').map((f) => `/photos/${f}`));
const missingFiles = [...local].filter((p) => !have.has(p));
const unused = [...have].filter((p) => !local.has(p));
console.log('local image references:', local.size);
console.log('files on disk:', have.size);
console.log('local references with no file:', missingFiles.length, missingFiles.slice(0, 5));
console.log('files never referenced:', unused.length, unused.slice(0, 5));
console.log('references still pointing at a remote host:', remote.length);
const hosts = {};
for (const r of remote) {
	const host = new URL(r.split(': ')[1]).host;
	hosts[host] = (hosts[host] ?? 0) + 1;
}
console.log('remote by host:', hosts);
for (const r of remote.slice(0, 4)) console.log('  ', r);
