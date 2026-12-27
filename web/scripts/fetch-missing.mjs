import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const missing = JSON.parse(fs.readFileSync('/tmp/missing-photos.json', 'utf8'));
const OUT = '/workspace/photos-staging';
const isImage = (file) => {
	try {
		const h = fs.readFileSync(file).subarray(0, 12);
		const jpeg = h[0] === 0xff && h[1] === 0xd8;
		const png = h[0] === 0x89 && h[1] === 0x50;
		const gif = h[0] === 0x47 && h[1] === 0x49;
		const webp = h.subarray(0, 4).toString() === 'RIFF' && h.subarray(8, 12).toString() === 'WEBP';
		return jpeg || png || gif || webp;
	} catch { return false; }
};
const map = JSON.parse(fs.readFileSync('/tmp/photo-map.json', 'utf8'));
let ok = 0;
const failed = [];
for (const url of missing) {
	if (url.includes('commons.wikimedia.org/wiki/')) continue;
	const base = decodeURIComponent(url.split('/').pop().split('?')[0]).replace(/[^A-Za-z0-9._-]/g, '_');
	const dest = path.join(OUT, base);
	try {
		execFileSync('curl', ['-sL', '--max-time', '40', '-A', 'CookWithMe/1.0 (static copy; hello.tedweb@gmail.com)', '-o', dest, url], { stdio: 'ignore' });
	} catch { failed.push(url); continue; }
	if (!isImage(dest)) { failed.push(url); fs.unlinkSync(dest); continue; }
	map[url] = base;
	ok++;
}
fs.writeFileSync('/tmp/photo-map.json', JSON.stringify(map, null, 1));
console.log('fetched now:', ok, '| failed:', failed.length, '| map size:', Object.keys(map).length);
if (failed.length) console.log(failed.slice(0, 4));
