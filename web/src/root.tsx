import {
	data,
	isRouteErrorResponse,
	Link,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useRouteLoaderData,
} from 'react-router';
import type { Route } from './+types/root';
import stylesheet from '@/index.css?url';
import { siteOrigin } from '@/lib/site-origin.server';
import { HorizonsPreviewScripts } from './horizons-preview-scripts';
import { RegionProvider, SiteHeader } from '@/components/site-header';
import { CookieBanner } from '@/components/cookie-banner';
import { googleTagScript } from '@/lib/analytics';
import { SiteFooter } from '@/components/site-footer';

export const links: Route.LinksFunction = () => [
	{ rel: 'stylesheet', href: stylesheet, precedence: 'default' },
	{ rel: 'icon', href: '/favicon.png', type: 'image/png' },
	{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
	{
		rel: 'preconnect',
		href: 'https://fonts.gstatic.com',
		crossOrigin: 'anonymous',
	},
	{
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Nunito+Sans:wght@400;500;600;700;800&display=swap',
	},
];

/**
 * Publishes the site's public origin, which `seo()` reads to build canonical and
 * `og:url` tags, and advertises the sitemap to crawlers that read response
 * headers rather than HTML.
 *
 * A `meta` export can only reach server data through `matches`, and the `headers`
 * export cannot see loader data at all, so both have to travel this way.
 */
export function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	// Present only when the deployment has a measurement ID, so the tag is dark
	// until the ID arrives and nothing changes on the live site before then.
	const gaId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

	return data(
		{ origin, gaId },
		{ headers: { Link: `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml", <${origin}/llms.txt>; rel="describedby"; type="text/plain"` } },
	);
}

/**
 * A page route that exports `headers` replaces this one, so merge `parentHeaders`
 * there rather than returning only that route's own headers.
 */
export function headers({ loaderHeaders }: Route.HeadersArgs) {
	return loaderHeaders;
}

export function Layout({ children }: { children: React.ReactNode }) {
	const gaId = (useRouteLoaderData('root') as { gaId?: string } | undefined)?.gaId ?? '';

	return (
		// suppressHydrationWarning absorbs attributes injected by browser extensions
		// and theme scripts before hydration; attribute-only, one element deep. Keep both.
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
				{/*
					Controls that only work with JavaScript (a saved state, a select that
					filters in place, the cookie banner) are marked js-only and hidden when
					the browser runs no scripts. The static snapshot has no hydration at all,
					so this is what keeps it from showing buttons that do nothing.
				*/}
				<noscript>
					<style>{`.js-only{display:none !important}.mobile-nav{display:flex !important}`}</style>
				</noscript>
				{gaId && (
					<>
						<script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
						<script dangerouslySetInnerHTML={{ __html: googleTagScript(gaId) }} />
					</>
				)}
				<HorizonsPreviewScripts />
			</head>
			<body suppressHydrationWarning>
				<div id="root">{children}</div>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <RegionProvider><a href="#main-content" className="skip-link">Skip to content</a><SiteHeader /><div id="main-content"><Outlet /></div><SiteFooter /><CookieBanner /></RegionProvider>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const isClientErrorResponse = isRouteErrorResponse(error) && error.status < 500;

	if (import.meta.env.DEV && !isClientErrorResponse) {
		return null;
	}

	let message = 'Oops!';
	let details = 'An unexpected error occurred.';

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? 'Page not found' : 'Something went wrong';
		details = error.status === 404
			? 'The page you asked for is not here. It may have moved, or the link may be mistyped.'
			: error.statusText || details;
	}

	return (
		<main className="section information-page">
			<span className="eyebrow">COOK WITH ME</span>
			<h1>{message}</h1>
			<p>{details}</p>
			<div className="empty-state-actions" style={{ justifyContent: 'flex-start' }}>
				<Link className="button" to="/ingredients">Find an ingredient swap</Link>
				<Link className="text-link" to="/meals">Browse all meals</Link>
			</div>
		</main>
	);
}
