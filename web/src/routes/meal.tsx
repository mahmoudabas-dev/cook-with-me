import type { Route } from './+types/meal';
import { absoluteUrl, isoDuration, seo, siteOriginFrom } from '@/lib/seo';
import { meals, countryLabels } from '@/data/meals';
import { mealSteps } from '@/data/meal-steps';
import { MealDetail } from '@/components/meals/meal-detail';
import { img } from '@/lib/images';

export function loader({ params }: Route.LoaderArgs) {
	const meal = meals.find(m => m.slug === params.slug);
	if (!meal) throw new Response('Meal not found', { status: 404 });
	return { meal };
}

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	const m = loaderData?.meal;
	const origin = siteOriginFrom(matches);
	return seo({ matches, location }, {
		title: m ? `${m.name} Ingredient Substitutions | Cook With Me` : 'Meal not found',
		description: m ? `Core ingredients and role-tailored substitutions for ${m.name}${m.origin ? `, a dish from ${m.origin}` : ''}, with conversion ratios and clear guidance on when each swap works or fails.` : 'This meal is not in our collection.',
		image: m?.image,
		type: 'article',
		jsonLd: m ? [{
			'@context': 'https://schema.org',
			'@type': 'Recipe',
			name: m.name,
			description: m.description,
			// `image` is one of the two properties Google requires for a recipe
			// rich result, and the durations have to be ISO 8601 to be read at all.
			image: [img(m.image, 1200)],
			author: { '@type': 'Organization', name: 'Cook With Me' },
			publisher: { '@type': 'Organization', name: 'Cook With Me' },
			recipeCuisine: m.origin ?? countryLabels[m.country],
			recipeCategory: m.category,
			recipeYield: m.serves,
			prepTime: m.prepTime ? isoDuration(m.prepTime) : undefined,
			cookTime: m.cookTime ? isoDuration(m.cookTime) : undefined,
			totalTime: isoDuration(m.time),
			recipeIngredient: m.recipeIngredients?.length
				? m.recipeIngredients.map(i => [i.quantity, i.unit, i.name].filter(Boolean).join(' '))
				: m.coreIngredients.map(c => c.name),
			recipeInstructions: (mealSteps[m.slug] ?? []).map(text => ({ '@type': 'HowToStep', text })),
			nutrition: m.nutrition
				? {
					'@type': 'NutritionInformation',
					calories: `${Math.round(m.nutrition.kcal)} calories`,
					proteinContent: `${m.nutrition.protein.toFixed(1)} g`,
					fatContent: `${m.nutrition.fat.toFixed(1)} g`,
					carbohydrateContent: `${m.nutrition.carb.toFixed(1)} g`,
					fiberContent: `${m.nutrition.fiber.toFixed(1)} g`,
				}
				: undefined,
		}, {
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Meals & recipes', item: absoluteUrl(origin, '/meals') },
				{ '@type': 'ListItem', position: 2, name: m.name, item: absoluteUrl(origin, `/meals/${m.slug}`) },
			],
		}] : undefined,
	});
}

export default function Meal({ loaderData }: Route.ComponentProps) {
	return <MealDetail key={loaderData.meal.slug} meal={loaderData.meal} />;
}
