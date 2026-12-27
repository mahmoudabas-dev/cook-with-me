import { ingredients } from '../data/ingredients';
import type { Region } from '../data/ingredients';

/**
 * Shared regional preferences: persistence, terminology and measurement
 * conventions. Reused across the header picker, ingredient pages, meal pages
 * and the guided cooking flow so a single region selection is consistent
 * everywhere.
 *
 * Culinary RATIOS are never changed here — only the words and the measurement
 * reference. US source ratios keep their units; this module only translates
 * ingredient names and states the regional teaspoon/tablespoon/cup volumes.
 */

const STORAGE_KEY = 'cwm-region';
export const REGION_STORAGE_KEY = STORAGE_KEY;
export const REGION_CHANGE_EVENT = 'cwm-region-change';

export const REGION_OPTIONS: { value: Region; label: string }[] = [
	{ value: 'US', label: 'US' },
	{ value: 'UK', label: 'UK & Canada' },
	{ value: 'AU', label: 'Australia' },
];

const VALID_REGIONS: Region[] = ['US', 'UK', 'AU'];

export function isValidRegion(v: unknown): v is Region {
	return typeof v === 'string' && (VALID_REGIONS as string[]).includes(v);
}

/** Human label for a region, used in the picker and measurement notes. */
export function regionLabel(region: Region): string {
	return REGION_OPTIONS.find((o) => o.value === region)?.label ?? region;
}

/**
 * Read the persisted region from localStorage. Returns null when storage is
 * unavailable or the stored value is missing/invalid — callers fall back to
 * the default ('US').
 */
export function readPersistedRegion(): Region | null {
	if (typeof window === 'undefined') return null;
	try {
		const v = window.localStorage.getItem(STORAGE_KEY);
		if (!isValidRegion(v)) return null;
		return v;
	} catch {
		return null;
	}
}

/** Persist the region. Silently no-ops when localStorage is unavailable. */
export function writePersistedRegion(region: Region): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(STORAGE_KEY, region);
	} catch {
		/* localStorage unavailable (private mode / disabled) — keep in-memory only */
	}
}

/**
 * Region-aware terminology, derived from the regional maps the ingredient
 * records already carry rather than a second hand-kept list. Two lists that
 * say the same thing always drift; this one cannot, because it is built from
 * the data. The US name is the record's name and the other regions are its
 * regional values, so a UK reader sees Plain flour and Bicarbonate of soda, a
 * US reader sees Zucchini where the text says Courgette, and an AU reader sees
 * Capsicum.
 *
 * Ratios and amounts are never changed here — only the words.
 */
type TermPair = { pattern: RegExp; target: string };
const termPairs = new Map<Region, TermPair[]>();

const escapeTerm = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function buildTermPairs(region: Region): TermPair[] {
	const pairs: { from: string; to: string }[] = [];
	for (const i of ingredients) {
		const target = i.regional?.[region] ?? i.name;
		const sources = new Set<string>([i.name, ...Object.values(i.regional ?? {})]);
		for (const from of sources) {
			if (!from || from.toLowerCase() === target.toLowerCase()) continue;
			// A short generic word is left alone in running text: "corn" is also a
			// grain product name (corn syrup, corn flour), and replacing it blindly
			// turns "corn syrup" into "sweetcorn syrup". The regional name still
			// shows in the page title, the alias still matches in search, and the
			// longer compound terms such as cornstarch are still translated.
			if (!from.includes(' ') && from.length < 5) continue;
			pairs.push({ from, to: target });
		}
	}
	// Longest term first, so "baking soda" is not half-replaced by a shorter one.
	pairs.sort((a, b) => b.from.length - a.from.length);
	return pairs.map(({ from, to }) => ({ pattern: new RegExp(`\\b${escapeTerm(from)}\\b`, 'gi'), target: to }));
}

export function localText(text: string, region: Region): string {
	if (!text) return text;
	let pairs = termPairs.get(region);
	if (!pairs) {
		pairs = buildTermPairs(region);
		termPairs.set(region, pairs);
	}
	let out = text;
	for (const { pattern, target } of pairs) {
		out = out.replace(pattern, (match) => {
			const first = match.charAt(0);
			const capitalised = first === first.toUpperCase() && first !== first.toLowerCase();
			return capitalised ? target : target.charAt(0).toLowerCase() + target.slice(1);
		});
	}
	return out;
}

/** Tablespoon volume in ml for the region (AU = 20 ml, US/UK & Canada = 15 ml). */
export function tablespoonMl(region: Region): number {
	return region === 'AU' ? 20 : 15;
}

/** Cup volume description for the region. */
export function cupNote(region: Region): string {
	return region === 'US' ? '240 ml (culinary rounded)' : '250 ml (metric)';
}

/**
 * The measurement reference line shown on ingredient, meal and cook pages.
 * States the regional teaspoon/tablespoon/cup volumes and clarifies that
 * ingredient ratios are written in US culinary units — so a region change
 * never silently alters a verified ratio, and uncertain conversions are
 * flagged rather than invented.
 */
export function measureNote(region: Region): string {
	return `${regionLabel(region)} measurements: teaspoon 5 ml · tablespoon ${tablespoonMl(region)} ml · cup ${cupNote(region)}. Ingredient ratios are written in US culinary units; use these equivalents when converting.`;
}
