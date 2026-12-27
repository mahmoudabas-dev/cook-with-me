import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Bookmark, CheckCircle2, AlertTriangle, FlaskConical, Clock, Users, UtensilsCrossed, ChefHat, ExternalLink, Info } from 'lucide-react';
import { ingredients, swapKindLabel } from '@/data/ingredients';
import { meals, countryLabels, type Meal, type MealSwap, type Role, type RecipeIngredient, type RecipeNotes } from '@/data/meals';
import { mealSteps } from '@/data/meal-steps';
import { useSavedItems } from '@/hooks/use-saved-items';
import { useRegion } from '@/components/site-header';
import { localText, measureNote } from '@/lib/regional';
import { img } from '@/lib/images';

const roleColors: Record<Role, string> = {
	Binding: '#3d5a30',
	Moisture: '#2f5f6e',
	Acidity: '#8a5a1f',
	Fat: '#8a4a26',
	Leavening: '#5f3f70',
	'Savory umami': '#4a2f22',
	Flavor: '#6e3d5c',
	Structure: '#4a3f2f',
	Sweetness: '#7a2f4a',
};

/** A readable label for a source link, derived from the URL it points at. */
function sourceLabel(url: string): string {
	try {
		const parsed = new URL(url);
		const site = parsed.hostname.replace(/^www\./, '').split('.').slice(0, -1).join(' ');
		const siteName = site.replace(/[^a-z0-9 ]/gi, ' ').split(' ').filter(Boolean)
			.map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w)).join(' ');
		const last = parsed.pathname.split('/').filter(Boolean).pop() ?? '';
		const words = last.replace(/\.(html?|php)$/i, '').split(/[-_]/).filter(Boolean)
			.map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w)).join(' ');
		return words ? `${siteName}: ${words}` : siteName || url;
	} catch {
		return url;
	}
}

function SwapRow({ swap, index }: { swap: MealSwap; index: number }) {
	const { region } = useRegion();
	return (
		<article className="meal-swap-card">
			<div className="swap-top">
				<span className="role-tag" style={{ background: roleColors[swap.role] + '22', color: roleColors[swap.role] }}>{swap.role}</span>
				<span
					className={`status ${swap.status.toLowerCase()}`}
					title={
						swap.status === 'VERIFIED'
							? 'A published source gives this amount for this substitution. It does not mean the swap works in every recipe.'
							: swap.status === 'CONDITIONAL'
								? 'The substitution is sound, but the amount depends on the recipe, so adjust and taste as you go.'
								: 'Editorial guidance: no published source backs this swap here, so no exact amount is claimed.'
					}
				>
					{swap.status === 'VERIFIED' ? <CheckCircle2 size={14} /> : swap.status === 'CONDITIONAL' ? <AlertTriangle size={14} /> : <FlaskConical size={14} />}
					{swap.status}
				</span>
				{swap.kind && <span className="kind-tag">{swapKindLabel[swap.kind]}</span>}
				<span className="swap-index">OPTION {String(index + 1).padStart(2, '0')}</span>
			</div>
			<h3>{localText(swap.ingredient, region)} → {localText(swap.substitute, region)}</h3>
			<div className="ratio-box">
				<span>CONVERSION RATIO</span>
				<strong>{localText(swap.ratio, region)}</strong>
			</div>
			<div className="swap-facts">
				<div><h4>When it works</h4><p>{swap.works}</p></div>
				<div><h4>When it fails</h4><p>{swap.fails}</p></div>
			</div>
			<div className="source-line">
				{swap.source
					? <a href={swap.source.url} target="_blank" rel="noreferrer">Source: {swap.source.name} ↗</a>
					: <span>
						{swap.noSourceReason === 'no-page'
							? 'There is no ingredient page for this one yet, so there is no published amount to cite: the ratio is a cook’s rule of thumb.'
							: 'No published source for this amount, so the ratio is a cook’s rule of thumb.'}
					</span>}
			</div>
		</article>
	);
}

function IngredientRow({ item }: { item: RecipeIngredient }) {
	const { region } = useRegion();
	const qty = [item.quantity, item.unit].filter(Boolean).join(' ');
	return (
		<li className="recipe-ingredient">
			<span className="ri-qty">{qty}</span>
			<span className="ri-name">{localText(item.name, region)}{item.prep ? <small>{item.prep}</small> : null}</span>
		</li>
	);
}

function RecipeNotesBlock({ notes }: { notes: RecipeNotes }) {
	const entries: { label: string; value: string }[] = [];
	if (notes.storage) entries.push({ label: 'Storage', value: notes.storage });
	if (notes.mistakes) entries.push({ label: 'Common mistakes', value: notes.mistakes });
	if (notes.substitutions) entries.push({ label: 'Substitutions', value: notes.substitutions });
	if (notes.allergens) entries.push({ label: 'Allergens', value: notes.allergens });
	if (notes.serving) entries.push({ label: 'Serving', value: notes.serving });
	if (entries.length === 0) return null;
	return (
		<section className="recipe-notes">
			<h2>Recipe notes</h2>
			<dl className="notes-list">
				{entries.map(e => (
					<div className="note-row" key={e.label}>
						<dt>{e.label}</dt>
						<dd>{e.value}</dd>
					</div>
				))}
			</dl>
			{notes.allergens && (
				<p className="quiet-note">
					The allergen line covers the allergens the US, Canada and Australia require to be declared: wheat, dairy, egg, fish,
					shellfish, tree nuts, peanuts, soy, sesame, mustard and added sulphites. Celery is not listed, so check the product labels for it.
				</p>
			)}
		</section>
	);
}

export function MealDetail({ meal }: { meal: Meal }) {
	const { isSaved, toggleSaved, addRecent } = useSavedItems();
	const { region } = useRegion();
	const [saved, setSaved] = useState(false);
	useEffect(() => {
		addRecent({ type: 'meal', slug: meal.slug, name: meal.name, image: meal.image });
		setSaved(isSaved('meal', meal.slug));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [meal.slug]);
	const onToggle = () => {
		const next = toggleSaved({ type: 'meal', slug: meal.slug, name: meal.name, image: meal.image });
		setSaved(next);
	};
	const steps = mealSteps[meal.slug];
	const related = meals.filter(m => m.country === meal.country && m.slug !== meal.slug && m.category === meal.category).slice(0, 3);
	const linkedIngredients = meal.coreIngredients.filter(i => i.slug);
	const hasRecipe = Boolean(meal.recipeIngredients && meal.recipeIngredients.length > 0);
	return (
		<main className="section detail-page meal-detail">
			<div className="breadcrumbs">
				<Link to="/meals">Meals &amp; recipes</Link><span>/</span><span>{meal.name}</span>
			</div>

			<div className="detail-intro meal-intro">
				<div>
					<span className="eyebrow">{meal.category} · {meal.origin ?? countryLabels[meal.country]}</span>
					<h1>{meal.name}</h1>
					<p>{meal.description}</p>
					{meal.origin && (
						<p className="meal-origin">
							Origin: {meal.origin}{meal.originNote ? ` — ${meal.originNote}` : ''}
							{meal.originSources?.[0] ? <> <a href={meal.originSources[0]} target="_blank" rel="noopener noreferrer">Source</a></> : null}
						</p>
					)}
					<div className="meal-meta meal-meta-lg">
						{meal.prepTime && <span><Clock size={15} /> Prep {meal.prepTime}</span>}
						{meal.cookTime && <span><UtensilsCrossed size={15} /> Cook {meal.cookTime}</span>}
						{!meal.prepTime && !meal.cookTime && <span><Clock size={15} /> {meal.time}</span>}
						<span><Users size={15} /> Serves {meal.serves}</span>
						{meal.difficulty && <span><ChefHat size={15} /> {meal.difficulty}</span>}
						<span><ArrowRight size={15} /> {meal.swaps.length} substitutions</span>
					</div>
					<button className={`save-btn ${saved ? 'saved' : ''}`} onClick={onToggle} aria-pressed={saved}>
						<Bookmark size={15} /> {saved ? 'Saved' : 'Save for later'}
					</button>
				</div>
				<figure className="meal-photo">
					<img src={img(meal.image, 768)} width={608} height={456} alt={meal.photo?.alt ?? meal.name} />
					{meal.photo && (
						<figcaption className="photo-credit">
							Photo: {meal.photo.credit} ·{' '}
							<a href={meal.photo.page} target="_blank" rel="noopener noreferrer" aria-label={`Photo licence: ${meal.photo.license} on Wikimedia Commons`}>{meal.photo.license}</a>
						</figcaption>
					)}
				</figure>
			</div>

			{hasRecipe && (
				<section className="recipe-ingredients-section">
					<div className="results-title"><h2>Ingredients</h2><span>{meal.recipeIngredients!.length} items</span></div>
					<p className="quiet-note">{measureNote(region)}</p>
					<ul className="recipe-ingredient-list">
						{meal.recipeIngredients!.map((item, i) => <IngredientRow item={item} key={i} />)}
					</ul>
				</section>
			)}

			{steps && steps.length > 0 && (
				<section className="meal-steps">
					<h2>How to make it</h2>
					<p>{hasRecipe ? 'Follow the steps in order; each one matches the ingredient quantities above.' : 'Follow the steps in order, and take the amounts from your own recipe.'}</p>
					<ol className="steps-list">
						{steps.map((s, i) => (
							<li key={i}>
								<span className="step-num">{i + 1}</span>
								<p>{s}</p>
							</li>
						))}
					</ol>
				</section>
			)}

			<section className="meal-core">
				<h2>Core ingredients &amp; their roles</h2>
				<p>Each ingredient plays a culinary role in this dish. Match the role before you swap.</p>
				<div className="core-grid">
					{meal.coreIngredients.map(ci => (
						<div className="core-item" key={ci.name}>
							<span className="role-tag" style={{ background: roleColors[ci.role] + '22', color: roleColors[ci.role] }}>{ci.role}</span>
							<h3>{ci.slug ? <Link to={`/ingredients/${ci.slug}`}>{localText(ci.name, region)}</Link> : localText(ci.name, region)}</h3>
							<p>{ci.note}</p>
						</div>
					))}
				</div>
				{linkedIngredients.length > 0 && (
					<p className="quiet-note">Each linked ingredient opens its own page, with the ratios and the limits spelled out.</p>
				)}
			</section>

			<section className="meal-swaps">
				<div className="results-title"><h2>Role-tailored substitutions</h2><span>{meal.swaps.length} options</span></div>
				<p className="quiet-note">Each swap is matched to the job the ingredient does in this dish. Read when it works and when it fails before you use it. The class badge says how the substitute behaves. The VERIFIED, CONDITIONAL or EXPERIMENTAL badge says only how well the amount is sourced, not whether the swap works, so EXPERIMENTAL means no published amount backs the ratio, not that the substitution fails. A row that names two options takes the weaker of the two.</p>
				<p className="quiet-note">{measureNote(region)}</p>
				<div className="meal-swap-grid">
					{meal.swaps.map((s, i) => <SwapRow swap={s} index={i} key={s.ingredient + i} />)}
				</div>
				<p className="allergy-note">Dietary tags and substitutions describe the base ingredient, not a safety guarantee. Check every product label and cross-contact statement.</p>
			</section>

			{meal.recipeNotes && <RecipeNotesBlock notes={meal.recipeNotes} />}

			{meal.recipeSources && meal.recipeSources.length > 0 && (
				<section className="recipe-sources">
					<h2><Info size={18} /> Supporting sources</h2>
					<p className="quiet-note">Quantities and methods are checked against these references. Descriptions and instructions are original to Cook With Me.</p>
					<ul className="source-list">
						{meal.recipeSources.map((src, i) => (
							<li key={i}><a href={src} target="_blank" rel="noopener noreferrer" title={src}>{sourceLabel(src)} <ExternalLink size={13} /></a></li>
						))}
					</ul>
				</section>
			)}

			{meal.nutrition && (
				<section className="nutrition-block">
					<h2>Nutrition <span className="nutrition-tag">estimate</span></h2>
					<p className="quiet-note">
						Per serving, worked out from the ingredient amounts above with USDA FoodData Central values. It is an estimate, not a
						measurement: brands, trimming and how much fat the food absorbs all move the number.
					</p>
					<dl className="nutrition-list">
						<div><dt>Energy</dt><dd>{Math.round(meal.nutrition.kcal)} kcal</dd></div>
						<div><dt>Protein</dt><dd>{meal.nutrition.protein.toFixed(1)} g</dd></div>
						<div><dt>Fat</dt><dd>{meal.nutrition.fat.toFixed(1)} g <small>of which saturates {meal.nutrition.satfat.toFixed(1)} g</small></dd></div>
						<div><dt>Carbohydrate</dt><dd>{meal.nutrition.carb.toFixed(1)} g <small>of which sugars {meal.nutrition.sugar.toFixed(1)} g</small></dd></div>
						<div><dt>Fibre</dt><dd>{meal.nutrition.fiber.toFixed(1)} g</dd></div>
						{meal.nutrition.sodium !== undefined && (
							<div><dt>Sodium</dt><dd>{Math.round(meal.nutrition.sodium)} mg</dd></div>
						)}
					</dl>
					{meal.nutrition.caveat && <p className="nutrition-caveat">{meal.nutrition.caveat}</p>}
					{meal.nutrition.notCounted && meal.nutrition.notCounted.length > 0 && (
						<p className="quiet-note">
							Not counted: {meal.nutrition.notCounted.join(', ')}.
						</p>
					)}
					<p className="quiet-note">{meal.nutrition.method}</p>
				</section>
			)}

			{related.length > 0 && (
				<section className="related">
					<h2>More from {countryLabels[meal.country]}</h2>
					<div>{related.map(r => <Link className="text-link" key={r.slug} to={`/meals/${r.slug}`}>{r.name} <ArrowRight size={16} /></Link>)}</div>
				</section>
			)}

			<div className="final-cta" style={{ marginTop: 50 }}>
				<span className="eyebrow">EXPLORE THE FULL COLLECTION</span>
				<h2>Find swaps for any ingredient.</h2>
				<p>Search {ingredients.length} everyday ingredients with source-backed ratios.</p>
				<Link className="button" to="/ingredients">Open the ingredient finder <ArrowRight size={16} /></Link>
			</div>
		</main>
	);
}
