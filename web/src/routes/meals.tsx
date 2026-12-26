import type { Route } from './+types/meals';
import { absoluteUrl, seo, siteOriginFrom } from '@/lib/seo';
import { mealImages, meals, searchMeals } from '@/data/meals';
import { MealsIndex } from '@/components/meals/meals-index';

export function meta({ matches, location }: Route.MetaArgs) {
	const origin = siteOriginFrom(matches);
	return seo({ matches, location }, {
		title: `Top ${meals.length} Meals (US, Canada & Australia) | Cook With Me`,
		description: `Browse ${meals.length} iconic dishes across the United States, Canada and Australia — each with core ingredients and role-tailored ingredient substitutions, ratios and swap guidance.`,
		image: mealImages.poutine,
		jsonLd: [
			{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: `Top ${meals.length} Meals across US, Canada and Australia` },
			{ '@context': 'https://schema.org', '@type': 'ItemList', numberOfItems: meals.length,
				itemListElement: meals.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, url: absoluteUrl(origin, `/meals/${m.slug}`) })) },
		],
	});
}

export function loader({ url }: Route.LoaderArgs) {
	const query = url.searchParams.get('q') || '';
	const country = url.searchParams.get('country') || 'all';
	const category = url.searchParams.get('category') || 'all';
	return { query, country, category, items: searchMeals(query, country, category) };
}

export default function Meals({ loaderData }: Route.ComponentProps) {
	return <MealsIndex {...loaderData} />;
}
