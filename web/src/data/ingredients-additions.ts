import type { Swap } from './ingredients';

/**
 * Swaps added to pages that were already live (batches 0 and 3): 29 pages, 50 swaps,
 * 50 of them with a published amount.
 *
 * These pages were thin and are the most visited ones, so the new swaps are
 * added rather than the page rewritten. Where the researcher's entry names the
 * swaps it supersedes in `replaces`, those come out first, so the page carries
 * one version of the advice instead of two. Applied after the batch merge in
 * `ingredients.ts`.
 */
export type SwapAddition = { slug: string; name: string; swaps: Swap[] };

export const swapAdditions: SwapAddition[] = [
	{
		slug: 'milk',
		name: 'Milk',
		swaps: [
			{ name: 'Unsweetened soy or almond milk', status: 'VERIFIED', ratio: '1 cup unsweetened soy or almond milk replaces 1 cup whole milk', portion: '1 cup whole milk', contexts: ['Baking', 'Drinks', 'Sauce'], flavor: 'Mild bean or nut note.', texture: 'Thinner; less protein unless it is a soy milk.', instructions: 'Use the same volume in any recipe calling for milk, choosing an unflavoured, unsweetened product.', limitation: 'The source lists the swap for milk generally; plant milks vary in protein and fat, so a baked custard or a bread dough can come out lighter. Almond milk is a tree nut, so this swap is not nut-free: choose a soy milk when you are cooking for a nut allergy.', diets: ['Vegan', 'Vegetarian', 'Dairy-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' }, replaces: ['Unsweetened soy milk', 'Unsweetened almond milk'] },
			{ name: 'Skim, 2% or reconstituted dry milk', status: 'VERIFIED', ratio: '1 cup skim, 2% or reconstituted dry milk replaces 1 cup whole milk', portion: '1 cup whole milk', contexts: ['Baking', 'Drinks', 'Sauce'], flavor: 'The same, less rich.', texture: 'Thinner body; less fat carries flavour.', instructions: 'Use the same volume, and add a teaspoon of butter per cup in a bake if the fat mattered.', limitation: 'Lower fat means a slightly drier crumb and a thinner sauce.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
			{ name: 'Water plus butter, in baking', status: 'VERIFIED', ratio: '1 cup water plus 1 1/2 teaspoons butter replaces 1 cup whole milk in baking', portion: '1 cup whole milk', contexts: ['Baking'], flavor: 'Plainer.', texture: 'Slightly coarser crumb.', instructions: 'Use it only where the milk is there for liquid and a little fat, as in a simple bread or a pancake batter.', limitation: 'No protein and no sugar, so it will not brown the same way and it is wrong for custard or a sauce.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
			{ name: 'Fruit juice or potato water, in baking', status: 'VERIFIED', ratio: '1 cup fruit juice or potato water replaces 1 cup whole milk in baking', portion: '1 cup whole milk', contexts: ['Baking'], flavor: 'Fruity, or faintly earthy from the potato water.', texture: 'Similar.', instructions: 'Use it where the milk is only liquid, as in a plain cake or a bread, and expect the flavour to show.', limitation: 'The acidity can curdle with baking soda, and juice brings sugar, so it is not for a savoury sauce.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
		],
	},
	{
		slug: 'heavy-cream',
		name: 'Heavy cream',
		swaps: [
			{ name: 'Butter and milk', status: 'VERIFIED', ratio: '1/3 cup butter plus 3/4 cup milk replaces 1 cup heavy cream', portion: '1 cup heavy cream', contexts: ['Baking', 'Sauce', 'Soup'], flavor: 'Buttery and richer.', texture: 'Thicker, but it will not whip.', instructions: 'Melt the butter into the milk and use it in the same measure, in cooking and baking only.', limitation: 'The source is explicit that this is for baking and will not whip; it also splits if boiled hard.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
			{ name: 'Whipped evaporated milk', status: 'VERIFIED', ratio: '1 cup chilled evaporated milk plus 1/2 teaspoon lemon juice whips to about 2 cups, standing in for 2 cups whipped cream', portion: '2 cups whipped cream', contexts: ['Baking'], flavor: 'Slightly cooked, less rich.', texture: 'Holds a soft peak and collapses sooner.', instructions: 'Chill the evaporated milk 12 hours, add the lemon juice and whip until stiff, then use it at once.', limitation: 'It cannot be piped firmly, boiled or frozen once whipped, so it is only for a topping.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
		],
	},
	{
		slug: 'sour-cream',
		name: 'Sour cream',
		swaps: [
			{ name: 'Plain yogurt', status: 'VERIFIED', ratio: '1 cup plain yogurt replaces 1 cup sour cream', portion: '1 cup sour cream', contexts: ['Baking', 'Sauce', 'Salad'], flavor: 'Tangier, less rich.', texture: 'Thinner, and it releases water.', instructions: 'Use regular or Greek yogurt in the same volume, and stir it in off the heat so it does not split.', limitation: 'Lower fat, so it curdles if boiled, and it will not hold a dollop the way sour cream does.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' }, replaces: ['Plain Greek yogurt'] },
			{ name: 'Buttermilk or sour milk', status: 'VERIFIED', ratio: '7/8 cup buttermilk or sour milk replaces 1 cup sour cream', portion: '1 cup sour cream', contexts: ['Baking', 'Sauce'], flavor: 'Sharper.', texture: 'Much thinner.', instructions: 'Use 7/8 cup in a bake or a dressing, and expect a looser batter.', limitation: 'It is a liquid, so it cannot be dolloped and it will not thicken a sauce on its own.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
			{ name: 'Evaporated milk plus vinegar', status: 'VERIFIED', ratio: '1 cup evaporated milk plus 1 tablespoon vinegar, left to stand 5 minutes, replaces 1 cup sour cream', portion: '1 cup sour cream', contexts: ['Baking', 'Sauce'], flavor: 'Milder tang.', texture: 'Thickens as it stands.', instructions: 'Stir the vinegar into the evaporated milk and leave it 5 minutes before using it.', limitation: 'It is thinner than sour cream and tastes less cultured.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
			{ name: 'Milk, lemon juice and butter', status: 'VERIFIED', ratio: '7/8 cup milk plus 1 tablespoon lemon juice and 2 tablespoons butter replaces 1 cup sour cream', portion: '1 cup sour cream', contexts: ['Baking', 'Sauce'], flavor: 'Richer, less sour.', texture: 'Thin.', instructions: 'Stir the lemon juice into the milk, let it stand 5 minutes, then whisk in the soft butter.', limitation: 'Only for cooking and baking; it will not stand in as a topping.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
		],
	},
	{
		slug: 'yogurt',
		name: 'Yogurt',
		swaps: [
			{ name: 'Buttermilk', status: 'VERIFIED', ratio: '1 cup buttermilk replaces 1 cup plain yogurt', portion: '1 cup plain yogurt', contexts: ['Baking', 'Sauce', 'Salad'], flavor: 'Sharper and thinner.', texture: 'Liquid, so it will not sit on a plate.', instructions: 'Use it in the same volume in a marinade, a dressing or a bake, and expect a looser result.', limitation: 'It cannot replace yogurt as a thick topping or in a dish where the yogurt should hold its shape.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'New Mexico State University Extension', url: 'https://pubs.nmsu.edu/_e/E131/index.html' } },
			{ name: 'Cottage cheese, blended smooth', status: 'VERIFIED', ratio: '1 cup cottage cheese blended until smooth replaces 1 cup plain yogurt', portion: '1 cup plain yogurt', contexts: ['Sauce', 'Salad'], flavor: 'Salty and milky.', texture: 'Thicker and grainier unless it is blended hard.', instructions: 'Blend the cottage cheese until no curds show, and loosen it with a spoon of milk if it is too stiff.', limitation: 'Much saltier than yogurt, so season the dish after, not before.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'New Mexico State University Extension', url: 'https://pubs.nmsu.edu/_e/E131/index.html' } },
			{ name: 'Sour cream', status: 'VERIFIED', ratio: '1 cup sour cream replaces 1 cup plain yogurt', portion: '1 cup plain yogurt', contexts: ['Baking', 'Sauce'], flavor: 'Less tangy, richer.', texture: 'Thicker.', instructions: 'Use the same volume, and thin it with a little milk where the yogurt was meant to be pourable.', limitation: 'Richer and less acidic, so a marinade will tenderise less.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'New Mexico State University Extension', url: 'https://pubs.nmsu.edu/_e/E131/index.html' }, replaces: ['Sour cream'] },
		],
	},
	{
		slug: 'buttermilk',
		name: 'Buttermilk',
		swaps: [
			{ name: 'Milk plus lemon juice or vinegar', status: 'VERIFIED', ratio: '1 cup minus 1 tablespoon milk plus 1 tablespoon lemon juice or vinegar, left 5 minutes, replaces 1 cup buttermilk', portion: '1 cup buttermilk', contexts: ['Baking', 'Pancakes'], flavor: 'The same tang.', texture: 'Thin, with small curds.', instructions: 'Stir the acid into the milk, wait 5 minutes until it looks curdled, then use it at once.', limitation: 'It is thinner than cultured buttermilk and it must be used straight away, not kept.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' }, replaces: ['Milk + lemon juice or vinegar'] },
			{ name: 'Milk plus cream of tartar', status: 'VERIFIED', ratio: '1 cup sweet milk plus 1 1/4 to 1 3/4 teaspoons cream of tartar replaces 1 cup buttermilk', portion: '1 cup buttermilk', contexts: ['Baking'], flavor: 'The same.', texture: 'The same.', instructions: 'Stir the cream of tartar into the milk and use it straight away.', limitation: 'The acidity is less predictable than vinegar, so a bake may rise unevenly.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Colorado State University Extension', url: 'https://extension.colostate.edu/resource/ingredient-substitutions/' } },
			{ name: 'Plain yogurt', status: 'VERIFIED', ratio: '1 cup plain yogurt replaces 1 cup buttermilk', portion: '1 cup buttermilk', contexts: ['Baking', 'Marinade'], flavor: 'Less acidic, thicker.', texture: 'Much thicker.', instructions: 'Thin the yogurt with milk to the consistency of buttermilk, then use it in the same volume.', limitation: 'It is thicker and less sour, so a soda bread will rise a little less.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'New Mexico State University Extension', url: 'https://pubs.nmsu.edu/_e/E131/index.html' } },
		],
	},
	{
		slug: 'parmesan',
		name: 'Parmesan',
		swaps: [
			{ name: 'Pecorino, asiago, grana padano or manchego', status: 'VERIFIED', ratio: 'Equal parts by weight: 1 ounce of any of these replaces 1 ounce of parmesan', portion: '1 ounce parmesan', contexts: ['Sauce', 'General cooking', 'Salad'], flavor: 'Sharper and saltier, especially pecorino.', texture: 'The same, drier and more crumbly.', instructions: 'Grate it the same way and use it by weight, then taste before salting the dish.', limitation: 'Pecorino is much saltier, so a dish seasoned with it needs less salt elsewhere.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
			{ name: 'Pecorino romano or grana padano', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup grated parmesan', contexts: ['Sauce', 'General cooking'], flavor: 'Sharper, saltier.', texture: 'Similar grating texture.', instructions: 'Grate it on the same setting and season the dish afterwards, not before.', limitation: 'The source names these as the closest cheeses without giving an amount, and both are saltier than parmesan.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Dairy Farmers of Wisconsin, Cheese Substitutes', url: 'https://www.wisconsincheese.com/about-cheese/cheese-substitutes' } },
		],
	},
	{
		slug: 'cheddar-cheese',
		name: 'Cheddar cheese',
		swaps: [
			{ name: 'Colby, monterey jack or gouda', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup grated cheddar', contexts: ['General cooking', 'Baking'], flavor: 'Milder, less sharp.', texture: 'Colby and jack melt the same; gouda is softer.', instructions: 'Swap by the same volume and expect less bite, so a cheese sauce may want a little more mustard or salt.', limitation: 'The source names these as substitutes without giving an amount, and none of them has cheddar\'s sharpness unless the cheddar was young.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Dairy Farmers of Wisconsin, Cheese Substitutes', url: 'https://www.wisconsincheese.com/about-cheese/cheese-substitutes' } },
		],
	},
	{
		slug: 'mozzarella',
		name: 'Mozzarella',
		swaps: [
			{ name: 'Provolone, queso oaxaca or havarti', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup shredded mozzarella', contexts: ['General cooking', 'Baking'], flavor: 'Provolone is sharper, havarti is buttery.', texture: 'All melt well; queso oaxaca stretches like mozzarella.', instructions: 'Use the same volume and melt it the same way, tasting the dish before adding salt.', limitation: 'The source names the cheeses without an amount, and provolone will read as a stronger cheese on a pizza.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Dairy Farmers of Wisconsin, Cheese Substitutes', url: 'https://www.wisconsincheese.com/about-cheese/cheese-substitutes' } },
			{ name: 'Provolone or monterey jack', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup shredded mozzarella', contexts: ['General cooking', 'Baking'], flavor: 'Milder or sharper than mozzarella.', texture: 'Melts smoothly.', instructions: 'Swap by volume and use it where the cheese should melt rather than sit in slices.', limitation: 'Named without an amount, and monterey jack browns faster than mozzarella under a grill.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'feta',
		name: 'Feta',
		swaps: [
			{ name: 'Goat cheese, queso blanco or mozzarella', status: 'VERIFIED', ratio: 'Equal parts by weight: 1 ounce replaces 1 ounce of feta', portion: '1 ounce feta', contexts: ['Salad', 'Baking', 'General cooking'], flavor: 'Goat cheese is tangier, mozzarella much milder.', texture: 'Goat cheese crumbles like feta; mozzarella does not.', instructions: 'Use it by weight, crumbling the goat cheese and tearing the mozzarella, and salt the dish after.', limitation: 'Feta is saltier than all three, so a dish made with them needs more salt, and mozzarella will not crumble.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
			{ name: 'Ricotta salata or queso fresco', status: 'CONDITIONAL', ratio: '1 to 1 by volume, crumbled', portion: '1 cup crumbled feta', contexts: ['Salad', 'General cooking'], flavor: 'Milder and less salty.', texture: 'Similar crumble.', instructions: 'Crumble it over the dish at the end and add salt separately.', limitation: 'The source gives no amount, and both are far less salty than feta, which changes the balance of a salad.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Dairy Farmers of Wisconsin, Cheese Substitutes', url: 'https://www.wisconsincheese.com/about-cheese/cheese-substitutes' } },
		],
	},
	{
		slug: 'ricotta',
		name: 'Ricotta',
		swaps: [
			{ name: 'Cottage cheese or mascarpone', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup ricotta', contexts: ['Baking', 'General cooking'], flavor: 'Cottage cheese is saltier and lumpier; mascarpone is richer and sweeter.', texture: 'Cottage cheese needs blending to match ricotta.', instructions: 'Blend cottage cheese smooth before using it, and drain it first if the dish should not be wet.', limitation: 'The source names them without an amount, and cottage cheese brings salt and whey that ricotta does not.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Dairy Farmers of Wisconsin, Cheese Substitutes', url: 'https://www.wisconsincheese.com/about-cheese/cheese-substitutes' } },
		],
	},
	{
		slug: 'potato',
		name: 'Potato',
		swaps: [
			{ name: 'Another potato of the same type', status: 'VERIFIED', ratio: 'Equal parts by weight: red-skinned potatoes swap for Yukon gold, baby size if possible', portion: '1 pound potatoes', contexts: ['General cooking', 'Salad', 'Frying'], flavor: 'The same.', texture: 'Waxy for waxy; both hold their shape when boiled.', instructions: 'Match the type rather than the variety: waxy potatoes for salads and boiling, floury ones for mash and frying, and swap by weight.', limitation: 'Only works within a type. A floury potato in a potato salad will break up, and a waxy one will not mash smoothly.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
			{ name: 'Any potato you have, matched by texture', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound potatoes', contexts: ['General cooking', 'Frying', 'Salad'], flavor: 'The same.', texture: 'Depends entirely on the type you pick.', instructions: 'Choose waxy (red, white, yellow) for salads and boiling, russet and other baking potatoes for frying and roasting, and keep the weight the same.', limitation: 'The source gives no amount and no exact varieties, so the cook has to judge the type; the wrong one ruins the texture of the dish.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Sobeys, A Handy Guide to Substituting Produce', url: 'https://www.sobeys.com/articles/handy-guide-substituting-produce' } },
		],
	},
	{
		slug: 'tomato',
		name: 'Tomato',
		swaps: [
			{ name: 'Canned whole or diced tomatoes with their juice', status: 'VERIFIED', ratio: 'Equal parts by weight: canned whole or diced tomatoes replace canned crushed tomatoes', portion: '1 can crushed tomatoes', contexts: ['Sauce', 'Soup'], flavor: 'The same.', texture: 'Whole or diced gives pieces where crushed is smooth.', instructions: 'Use them in the same weight and break them up in the pan, or pulse them once if the dish wants a smooth sauce.', limitation: 'This is the source\'s swap for crushed tomatoes specifically, so it says nothing about fresh tomatoes in a salad.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
			{ name: 'Another tomato of a similar size and firmness', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound tomatoes', contexts: ['Salad', 'Sauce', 'General cooking'], flavor: 'Cherry and grape are sweeter; plum is meatier.', texture: 'Plum tomatoes break down best for sauce; cherry tomatoes hold shape in a salad.', instructions: 'Match the job: plum for sauce, cherry or grape for salad, and out of season use hothouse tomatoes rather than pale field ones.', limitation: 'The source gives no amounts and no firm rule, and an out-of-season tomato will be watery whatever you swap it for.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Sobeys, A Handy Guide to Substituting Produce', url: 'https://www.sobeys.com/articles/handy-guide-substituting-produce' } },
		],
	},
	{
		slug: 'carrot',
		name: 'Carrot',
		swaps: [
			{ name: 'Parsnips', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound carrots', contexts: ['General cooking', 'Soup'], flavor: 'Sweeter, with a faint aniseed note.', texture: 'Firmer and drier; they hold shape better.', instructions: 'Roast, stew or puree them the same way, and pick young tender parsnips, since older ones have a woody core to cut out.', limitation: 'The source gives no amount, and parsnip is sweeter and stronger, which shows in a puree or a cake.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Sobeys, A Handy Guide to Substituting Produce', url: 'https://www.sobeys.com/articles/handy-guide-substituting-produce' } },
		],
	},
	{
		slug: 'bell-pepper',
		name: 'Bell pepper',
		swaps: [
			{ name: 'Another sweet pepper, including cubanelle', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 bell pepper', contexts: ['General cooking', 'Salad', 'Frying'], flavor: 'Green is less sweet than red, yellow or orange; cubanelle is mild.', texture: 'The same.', instructions: 'Swap by weight or by pepper, and note that a green pepper is the unripe version, so it tastes grassier and more bitter.', limitation: 'The source states they are otherwise identical but gives no amount, and green peppers are noticeably less sweet.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Sobeys, A Handy Guide to Substituting Produce', url: 'https://www.sobeys.com/articles/handy-guide-substituting-produce' } },
		],
	},
	{
		slug: 'mushroom',
		name: 'Mushroom',
		swaps: [
			{ name: 'White, cremini or portobello', status: 'CONDITIONAL', ratio: '1 to 1 by weight, cut to the size the recipe asks for', portion: '1 pound mushrooms', contexts: ['General cooking', 'Soup', 'Frying'], flavor: 'Cremini and portobello are deeper; white buttons are mildest.', texture: 'Portobello is meatier and releases more water.', instructions: 'Swap by weight and cut them to the size the recipe indicates, since the cooking time follows the cut, not the variety.', limitation: 'The source gives no amount; portobello holds much more water than button mushrooms and can make a dish wet.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Sobeys, A Handy Guide to Substituting Produce', url: 'https://www.sobeys.com/articles/handy-guide-substituting-produce' } },
			{ name: 'Courgette, aubergine or bell pepper', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound mushrooms', contexts: ['General cooking', 'Frying'], flavor: 'Vegetal rather than earthy.', texture: 'Softer and wetter; none of them browns like a mushroom.', instructions: 'Use them where the mushrooms are a bulk vegetable, and cook them longer to drive off the water.', limitation: 'The source gives no amount, and these have none of the mushroom\'s savoury depth, so a mushroom-led dish tastes different.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'okra',
		name: 'Okra',
		swaps: [
			{ name: 'Green beans, red peppers or mushrooms', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound okra', contexts: ['General cooking', 'Frying'], flavor: 'None of them is grassy in the way okra is.', texture: 'Green beans stay firm; peppers and mushrooms go soft.', instructions: 'Use them where the okra is a vegetable in a stew or a tray bake, and add them later than you would okra so they keep their shape.', limitation: 'The source gives no amount, and none of them thickens a stew the way okra does.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'sweet-potato',
		name: 'Sweet potato',
		swaps: [
			{ name: 'Butternut squash', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound sweet potato', contexts: ['General cooking', 'Soup', 'Baking'], flavor: 'Milder and less sweet.', texture: 'Similar when roasted; softer when boiled.', instructions: 'Roast or puree it the same way and swap by weight, adding a little sugar only if the dish depended on the sweetness.', limitation: 'The source gives no amount, and butternut is paler and less sweet, so a mash or a pie filling will taste different.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'lime',
		name: 'Lime',
		swaps: [
			{ name: 'Lemon', status: 'VERIFIED', ratio: '2 limes replace 1 lemon', portion: '1 lemon', contexts: ['General cooking', 'Salad dressing', 'Baking'], flavor: 'Less floral, sharper.', texture: 'The same.', instructions: 'Count on two limes for one lemon, and taste, since limes vary in acidity and juice yield.', limitation: 'The source states the count, not the volume, so a recipe measured in tablespoons still needs tasting.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
			{ name: 'White wine vinegar, for the juice', status: 'VERIFIED', ratio: '1 to 2 teaspoons white wine vinegar replaces 1 tablespoon lime or lemon juice', portion: '1 tablespoon lime juice', contexts: ['Salad dressing', 'Sauce'], flavor: 'Sharper, without the citrus aroma.', texture: 'The same.', instructions: 'Start with 1 teaspoon for each tablespoon of juice and add more to taste.', limitation: 'The source gives a range because vinegars differ in strength, and it loses the fresh citrus flavour entirely.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
		],
	},
	{
		slug: 'orange',
		name: 'Orange',
		swaps: [
			{ name: 'Orange juice where a recipe wants lemon juice', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 tablespoon lemon juice', contexts: ['Baking', 'Sauce', 'Salad dressing'], flavor: 'Sweeter and less sharp.', texture: 'The same.', instructions: 'Swap by volume, and add a little less sugar to the dish, since orange juice is sweeter than lemon.', limitation: 'The source lists orange juice as a substitute for lemon juice without an amount, and it is much less acidic, so it will not curdle milk or set a dressing the same way.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'cream-cheese',
		name: 'Cream cheese',
		swaps: [
			{ name: 'Mascarpone or ricotta', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup cream cheese', contexts: ['Baking', 'General cooking'], flavor: 'Mascarpone is richer and sweeter; ricotta is grainy and milder.', texture: 'Mascarpone spreads like cream cheese; ricotta needs draining.', instructions: 'Use it by volume where the cream cheese is a spread or a filling, and drain ricotta first if the filling should be firm.', limitation: 'The source gives no amount, and neither is tangy like cream cheese, so a cheesecake or a frosting will taste flatter.', diets: ['Vegetarian', 'Gluten-free', 'Nut-free', 'Egg-free'], source: { name: 'Dairy Farmers of Wisconsin, Cheese Substitutes', url: 'https://www.wisconsincheese.com/about-cheese/cheese-substitutes' } },
		],
	},
	{
		slug: 'sesame-oil',
		name: 'Sesame oil',
		swaps: [
			{ name: 'Peanut oil, or neutral oil plus sesame seeds', status: 'CONDITIONAL', ratio: '1 tablespoon peanut oil replaces 1 tablespoon toasted sesame oil; or 1 tablespoon neutral oil plus 1/4 teaspoon toasted sesame seeds', portion: '1 tablespoon toasted sesame oil', contexts: ['General cooking', 'Marinade', 'Salad dressing'], flavor: 'Peanut oil is mild; the seed version keeps some aroma.', texture: 'The same.', instructions: 'Use the peanut oil measure for measure, or stir the toasted seeds into a neutral oil and let it stand before using it.', limitation: 'The source writes this for toasted sesame oil, so untoasted sesame oil is not covered, and neither swap gives the full aroma. Peanut is a declared allergen and sesame is a labelled allergen in the US, so this swap is not safe for anyone avoiding either. Culinary source: this comes from a commercial cooking guide rather than a food-science or extension source, so treat the amount as a rule of thumb rather than a tested conversion.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'miso',
		name: 'Miso',
		swaps: [
			{ name: 'Tomato paste plus soy sauce', status: 'CONDITIONAL', ratio: '1 tablespoon tomato paste plus 1 teaspoon soy sauce replaces 1 tablespoon miso', portion: '1 tablespoon miso', contexts: ['Soup', 'Sauce', 'Marinade'], flavor: 'Sweeter and more tomatoey, less fermented.', texture: 'Thicker, with no body from dissolved paste.', instructions: 'Stir the two together and loosen them with a little of the dish\'s liquid before adding.', limitation: 'It is much sweeter and saltier at once, and it darkens a pale soup, so it is not a match for a light miso broth. Regular soy sauce is brewed with wheat: use tamari or a labelled gluten-free soy sauce if the dish has to be gluten-free. Culinary source: this comes from a commercial cooking guide rather than a food-science or extension source, so treat the amount as a rule of thumb rather than a tested conversion.', diets: ['Vegan', 'Vegetarian', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
			{ name: 'Anchovy paste plus tahini', status: 'CONDITIONAL', ratio: '4 teaspoons anchovy paste plus 2 teaspoons tahini replaces 1 tablespoon miso', portion: '1 tablespoon miso', contexts: ['Soup', 'Sauce'], flavor: 'Fishier and nuttier.', texture: 'Thicker.', instructions: 'Mash the two together and whisk them into the hot liquid so they disperse.', limitation: 'Not vegetarian, and the fish flavour is unmistakable, so it only suits a dish that already tastes of the sea.', diets: ['Dairy-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'tahini',
		name: 'Tahini',
		swaps: [
			{ name: 'Nut butter plus toasted sesame oil', status: 'CONDITIONAL', ratio: '1 cup nut butter (almond, peanut or cashew) plus 1 teaspoon toasted sesame oil replaces 1 cup tahini', portion: '1 cup tahini', contexts: ['Sauce', 'Salad dressing'], flavor: 'Sweeter and more roasted.', texture: 'Thicker; it seizes when liquid is added.', instructions: 'Stir the oil into the nut butter, then thin the mixture with water a spoon at a time before using it in a sauce.', limitation: 'Peanut butter will seize into lumps with water and tastes of peanut, so the sauce reads differently. Culinary source: this comes from a commercial cooking guide rather than a food-science or extension source, so treat the amount as a rule of thumb rather than a tested conversion.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'fish-sauce',
		name: 'Fish sauce',
		swaps: [
			{ name: 'Worcestershire sauce', status: 'CONDITIONAL', ratio: '1 tablespoon Worcestershire sauce replaces 1 tablespoon fish sauce', portion: '1 tablespoon fish sauce', contexts: ['General cooking', 'Marinade', 'Sauce'], flavor: 'Sweeter and less funky.', texture: 'The same.', instructions: 'Use the same measure and taste before adding more, since Worcestershire is far less salty.', limitation: 'It is sweet and thin, so it will not season a dish the way fish sauce does, and it is not vegetarian. Culinary source: this comes from a commercial cooking guide rather than a food-science or extension source, so treat the amount as a rule of thumb rather than a tested conversion.', diets: ['Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
			{ name: 'Soy sauce, or soy sauce and lime', status: 'CONDITIONAL', ratio: '1 tablespoon soy sauce replaces 1 tablespoon fish sauce; or 2 teaspoons soy sauce plus 1 teaspoon lime juice', portion: '1 tablespoon fish sauce', contexts: ['General cooking', 'Marinade', 'Sauce'], flavor: 'Saltier, with no fish.', texture: 'The same.', instructions: 'Use the soy measure for measure, or the soy and lime mix where the dish also wants acidity.', limitation: 'Soy sauce is saltier than most fish sauce, so hold back on other salt. Regular soy sauce is brewed with wheat: use tamari or a labelled gluten-free soy sauce if the dish has to be gluten-free. Culinary source: this comes from a commercial cooking guide rather than a food-science or extension source, so treat the amount as a rule of thumb rather than a tested conversion.', diets: ['Vegan', 'Vegetarian', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'peanut-butter',
		name: 'Peanut butter',
		swaps: [
			{ name: 'Sunflower seed butter', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup peanut butter', contexts: ['Baking', 'Sauce'], flavor: 'Milder than peanut, with a faint roasted-seed taste.', texture: 'The thinnest of the three; it loosens a batter slightly.', instructions: 'Swap by volume and taste for salt and sweetness, since each one differs.', limitation: 'The source names it without an amount. It keeps the swap free of tree nuts and peanuts, which is the reason to choose it, and it reads as a different flavour in a satay or a peanut sauce.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
			{ name: 'Cashew butter or tahini', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 cup peanut butter', contexts: ['Baking', 'Sauce'], flavor: 'Cashew is milder and sweeter; tahini is more bitter and savoury.', texture: 'Both are thicker than sunflower seed butter.', instructions: 'Swap by volume and taste for salt and sweetness, since each one differs.', limitation: 'The source names them without an amount. Cashew is a tree nut and tahini is sesame, so neither is safe for someone avoiding those allergens, and neither tastes of peanut.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'quinoa',
		name: 'Quinoa',
		swaps: [
			{ name: 'Bulgur or farro', status: 'CONDITIONAL', ratio: '1 to 1 by volume, cooked', portion: '1 cup cooked quinoa', contexts: ['General cooking', 'Salad'], flavor: 'Wheaty and nutty.', texture: 'Chewier and larger grains.', instructions: 'Cook them separately and swap cooked for cooked, noting that farro takes far longer than quinoa.', limitation: 'The source gives no amount, and both contain gluten, so neither works for anyone avoiding wheat.', diets: ['Vegan', 'Vegetarian', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'fish',
		name: 'Fish',
		swaps: [
			{ name: 'Haddock, striped bass or halibut for cod', status: 'VERIFIED', ratio: 'Equal parts by weight: 1 pound of any of these replaces 1 pound of cod', portion: '1 pound cod', contexts: ['General cooking', 'Frying', 'Baking'], flavor: 'Halibut is sweeter and firmer; haddock is milder.', texture: 'All are firm white fish that flake rather than fall apart.', instructions: 'Swap by weight and cook it the same way, testing at the thickest point, since a thicker fillet needs longer.', limitation: 'The source gives this for cod specifically, and firmness still varies with the cut, so a thin fillet overcooks quickly.', diets: ['Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'America\'s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/2319-on-the-fly-substitutions-for-35-common-ingredients' } },
			{ name: 'Fluke, flounder or turbot for halibut; fresh tuna for swordfish', status: 'CONDITIONAL', ratio: '1 to 1 by weight', portion: '1 pound halibut or swordfish', contexts: ['General cooking', 'Frying'], flavor: 'Milder or meatier depending on the fish.', texture: 'Flounder is thinner and softer; tuna is dense like steak.', instructions: 'Match the cut and the thickness, and adjust the cooking time rather than the weight.', limitation: 'The source gives no amount and no cooking times, and flounder will fall apart where halibut would hold.', diets: ['Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'mint',
		name: 'Mint',
		swaps: [
			{ name: 'Fresh basil, marjoram or rosemary', status: 'CONDITIONAL', ratio: '1 tablespoon chopped fresh basil replaces 1 tablespoon chopped fresh mint; or 1/2 tablespoon of fresh marjoram or rosemary', portion: '1 tablespoon chopped fresh mint', contexts: ['Salad', 'General cooking', 'Baking'], flavor: 'Basil is aniseedy, marjoram sweet, rosemary resinous.', texture: 'All are soft herbs except rosemary, which is woody.', instructions: 'Swap by the spoonful in a salad or a sauce, and chop rosemary very fine or it stays needle-like in the mouth.', limitation: 'The source gives these as fresh-for-fresh swaps only, and none of them is cooling, so a mint-led dish will taste of something else. Culinary source: this comes from a commercial cooking guide rather than a food-science or extension source, so treat the amount as a rule of thumb rather than a tested conversion.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
	{
		slug: 'apple-cider-vinegar',
		name: 'Apple cider vinegar',
		swaps: [
			{ name: 'White wine vinegar or rice wine vinegar', status: 'CONDITIONAL', ratio: '1 to 1 by volume', portion: '1 tablespoon cider vinegar', contexts: ['Salad dressing', 'Marinade', 'Sauce'], flavor: 'Sharper and plainer.', texture: 'The same.', instructions: 'Swap by volume and add a pinch of sugar if the fruitiness of cider vinegar was doing work in the dish.', limitation: 'The source lists cider vinegar as the substitute for rice wine vinegar, so the direction is the reverse of this page, and it gives no amount.', diets: ['Vegan', 'Vegetarian', 'Gluten-free', 'Dairy-free', 'Nut-free', 'Egg-free'], source: { name: 'Cook Smarts, Ingredient Substitutions Guide', url: 'https://www.cooksmarts.com/articles/cooking-ingredient-substitutions-guide/' } },
		],
	},
];
