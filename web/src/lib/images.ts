/**
 * Image URLs from the Hostinger image CDN.
 *
 * The CDN resizes on the `width` query parameter and converts to WebP on
 * `format`, which takes the same photo from ~540 KB as a PNG to ~34 KB. Every
 * image on the site goes through here so no page can quietly ship a full-size
 * PNG to a phone again.
 */
export const img = (url: string, width?: number): string => {
	// Only the Hostinger CDN understands these parameters. Wikimedia, and any
	// other host a dish photo comes from, already serves the size it names, and
	// appending a query would break the URL.
	if (!url.includes('images.hostinger.com')) {
		return url;
	}

	const params = [width ? `width=${width}` : '', 'format=webp'].filter(Boolean).join('&');

	return `${url}?${params}`;
};
