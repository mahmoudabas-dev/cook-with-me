/**
 * Downloads every remote photo the site hotlinks into public/photos, so the
 * pages no longer depend on Wikimedia's rate limits at request time.
 *
 * Writes /tmp/photo-map.json: remote URL -> local path. It does not touch the
 * data files; wiring the paths is a separate, reviewable step.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const FILES = ['src/data/meals.ts', 'src/data/ingredients.ts', 'src/data/ingredients-batch.ts', 'src/data/ingredients-additions.ts', 'src/data/guides.ts'];
const OUT = 'public/photos';
fs.mkdirSync(OUT, { recursive: true });

const urls = new Set();
for (const f of FILES) {
	if (!fs.existsSync(f)) continue;
	const text = fs.readFileSync(f, 'utf8');
	for (const m of text.matchAll(/https:\/\/[^'"\s)]+\.(?:jpg|jpeg|png|webp|JPG|JPEG|PNG)/g)) urls.add(m[0]);
}

const map = {};
let bytes = 0;
const failed = [];
let n = 0;
for (const url of [...urls].sort()) {
	const base = decodeURIComponent(url.split('/').pop().split('?')[0]);
	const safe = base.replace(/[^A-Za-z0-9._-]/g, '_');
	let name = safe;
	let i = 1;
	while (fs.existsSync(path.join(OUT, name)) && map[url] === undefined && fs.statSync(path.join(OUT, name)).size === 0) name = `${i++}-${safe}`;
	const dest = path.join(OUT, name);
	if (!fs.existsSync(dest) || fs.statSync(dest).size === 0) {
		try {
			execFileSync('curl', ['-sL', '--max-time', '30', '-A', 'CookWithMe/1.0 (static copy for self-hosting; hello.tedweb@gmail.com)', '-o', dest, url], { stdio: 'ignore' });
		} catch {
			failed.push(url);
			continue;
		}
	}
	const size = fs.existsSync(dest) ? fs.statSync(dest).size : 0;
	if (size < 1000) { failed.push(url); fs.unlinkSync(dest); continue; }
	map[url] = `/photos/${name}`;
	bytes += size;
	n++;
	if (n % 40 === 0) console.log('downloaded', n);
}

fs.writeFileSync('/tmp/photo-map.json', JSON.stringify(map, null, 1));
console.log('unique urls:', urls.size, '| downloaded:', n, '| failed:', failed.length);
console.log('total MB:', (bytes / 1048576).toFixed(1));
if (failed.length) console.log('failures:', failed.slice(0, 5));
