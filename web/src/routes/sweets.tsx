import type { Route } from './+types/sweets';
import { absoluteUrl, seo, siteOriginFrom } from '@/lib/seo';
import { mealImages, meals, searchMeals } from '@/data/meals';
import { MealsIndex } from '@/components/meals/meals-index';

export function meta({ matches, location }: Route.MetaArgs) {
	const origin = siteOriginFrom(matches);
	return seo({ matches, location }, {
		title: 'Sweets & Desserts Substitutions | Cook With Me',
		description: 'Cakes, cookies, pies, puddings and pastries across the US, Canada and Australia — each with core ingredients and role-tailored substitutions, ratios and clear guidance.',
		image: mealImages.pavlova,
		jsonLd: [
			{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Sweets & desserts substitutions' },
			{ '@context': 'https://schema.org', '@type': 'ItemList', numberOfItems: meals.filter(m => m.category === 'Desserts & sweets').length,
				itemListElement: meals.filter(m => m.category === 'Desserts & sweets').map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, url: absoluteUrl(origin, `/meals/${m.slug}`) })) },
		],
	});
}

export function loader({ url }: Route.LoaderArgs) {
	const query = url.searchParams.get('q') || '';
	const country = url.searchParams.get('country') || 'all';
	return { query, country, category: 'Desserts & sweets', items: searchMeals(query, country, 'Desserts & sweets'), variant: 'sweets' as const };
}

export default function Sweets({ loaderData }: Route.ComponentProps) {
	return <MealsIndex {...loaderData} />;
}
