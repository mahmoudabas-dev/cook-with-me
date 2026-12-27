/**
 * Downloads every remote photo the site hotlinks, so the pages stop depending on
 * Wikimedia's rate limits at request time.
 *
 * It asks for a 1280px thumbnail where Wikimedia offers one instead of pulling a
 * multi-megabyte original to throw most of it away, then checks each file is a
 * real image rather than an error page. Files that are already good are skipped,
 * so a re-run after an interruption only fetches what is missing.
 *
 * Writes /tmp/photo-map.json: remote URL -> local file name. It does not touch
 * the data files; wiring the paths is a separate, reviewable step.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const FILES = ['src/data/meals.ts', 'src/data/ingredients.ts', 'src/data/ingredients-batch.ts', 'src/data/ingredients-additions.ts', 'src/data/guides.ts'];
const OUT = '/workspace/photos-staging';
fs.mkdirSync(OUT, { recursive: true });

const urls = new Set();
for (const f of FILES) {
	if (!fs.existsSync(f)) continue;
	for (const m of fs.readFileSync(f, 'utf8').matchAll(/https:\/\/[^'"\s)]+\.(?:jpg|jpeg|png|webp|JPG|JPEG|PNG)/g)) urls.add(m[0]);
}

/** Wikimedia serves a resized copy under /thumb/; ask for that when we can. */
const thumbUrl = (url) => {
	if (!url.startsWith('https://upload.wikimedia.org/wikipedia/')) return url;
	if (url.includes('/thumb/')) return url;
	const m = url.match(/^https:\/\/upload\.wikimedia\.org\/wikipedia\/([^/]+)\/([0-9a-f])\/([0-9a-f]{2})\/(.+)$/);
	if (!m) return url;
	const [, project, a, ab, rest] = m;
	return `https://upload.wikimedia.org/wikipedia/${project}/thumb/${a}/${ab}/${rest}/1280px-${rest}`;
};

const isImage = (file) => {
	try {
		const head = fs.readFileSync(file).subarray(0, 12);
		if (head.length < 12) return false;
		const jpeg = head[0] === 0xff && head[1] === 0xd8;
		const png = head[0] === 0x89 && head[1] === 0x50;
		const gif = head[0] === 0x47 && head[1] === 0x49;
		const webp = head.subarray(0, 4).toString() === 'RIFF' && head.subarray(8, 12).toString() === 'WEBP';
		return jpeg || png || gif || webp;
	} catch {
		return false;
	}
};

const map = {};
let fetched = 0, skipped = 0, failed = 0;
const failures = [];
for (const url of [...urls].sort()) {
	const base = decodeURIComponent(url.split('/').pop().split('?')[0]).replace(/[^A-Za-z0-9._-]/g, '_');
	const dest = path.join(OUT, base);
	if (fs.existsSync(dest) && isImage(dest)) { map[url] = base; skipped++; continue; }
	try {
		execFileSync('curl', ['-sL', '--max-time', '40', '-A', 'CookWithMe/1.0 (static copy; hello.tedweb@gmail.com)', '-o', dest, thumbUrl(url)], { stdio: 'ignore' });
	} catch { failed++; failures.push(url); continue; }
	if (!isImage(dest)) { failed++; failures.push(url); fs.unlinkSync(dest); continue; }
	map[url] = base;
	fetched++;
	if (fetched % 50 === 0) console.log('fetched', fetched);
}

fs.writeFileSync('/tmp/photo-map.json', JSON.stringify(map, null, 1));
console.log('unique urls:', urls.size, '| fetched:', fetched, '| already good:', skipped, '| failed:', failed);
if (failures.length) console.log('first failures:', failures.slice(0, 5));
