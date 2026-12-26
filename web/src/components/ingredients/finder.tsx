import { Link } from 'react-router';
import { ArrowRight, SearchX, Wheat, ShieldCheck, Milk, Egg, Droplet, Candy, Apple, Carrot, Beef, Leaf, Soup } from 'lucide-react';
import { IngredientSearch } from '@/components/ingredient-search';
import { categories, ingredientName, suggestIngredients, popular, ingredients, type Ingredient } from '@/data/ingredients';
import { useRegion } from '@/components/site-header';

/** A placeholder that fits the category, never a wheat sheaf on a dairy page. */
function CategoryIcon({ category }: { category: string }) {
	const props = { size: 34, strokeWidth: 1.4 } as const;

	switch (category) {
		case 'Dairy & Milk': return <Milk {...props} />;
		case 'Eggs': return <Egg {...props} />;
		case 'Flour & Baking': return <Wheat {...props} />;
		case 'Grains & Pasta': return <Wheat {...props} />;
		case 'Oils & Fats': return <Droplet {...props} />;
		case 'Sugar & Sweeteners': return <Candy {...props} />;
		case 'Fruits': return <Apple {...props} />;
		case 'Vegetables': return <Carrot {...props} />;
		case 'Meat & Protein': return <Beef {...props} />;
		case 'Sauces & Condiments': return <Soup {...props} />;
		default: return <Leaf {...props} />;
	}
}
import { img } from '@/lib/images';
export function Finder({items,query,category}: {items: Ingredient[];query:string;category:string}){const {region}=useRegion();const closeMatches=query?suggestIngredients(query):[];const fallbackPicks=ingredients.filter(x=>popular.includes(x.slug));const suggestions=closeMatches.length>0?closeMatches:fallbackPicks;return <main className="section finder-page"><span className="eyebrow">THE INGREDIENT FINDER</span><h1>What’s missing from your kitchen?</h1><p>Start with an ingredient. We’ll help you understand your options.</p><IngredientSearch key={query} initial={query} compact/><div className="finder-layout"><aside><h2>Browse your pantry</h2><Link className={category==='all'?'selected':''} to={`/ingredients?q=${encodeURIComponent(query)}`}>All ingredients</Link>{categories.map(c=><Link className={category===c?'selected':''} to={`/ingredients?q=${encodeURIComponent(query)}&category=${encodeURIComponent(c)}`} key={c}>{c}</Link>)}</aside><div><div className="results-title"><h2>{query?`Results for “${query}”`:category==='all'?'Everyday ingredients':category}</h2><span>{items.length} {items.length===1?'ingredient':'ingredients'}</span></div>{items.length===0?<div className="empty-state"><SearchX size={40}/><h3>{query?`We don’t cover “${query}” yet`:'Nothing matches that yet'}</h3><p>Our ingredient database is still growing. {closeMatches.length>0?'Try one of these close matches:':'Here are the everyday ingredients we do cover:'}</p>{suggestions.length>0&&<div className="empty-suggestions">{suggestions.map(x=><Link key={x.slug} className="tag-link" to={`/ingredients/${x.slug}`}>{ingredientName(x,region)}</Link>)}</div>}<Link className="button" to="/ingredients">Browse all ingredients</Link></div>:<div className="finder-grid">{items.map(i=><Link to={`/ingredients/${i.slug}`} key={i.slug} className="finder-card">{i.image?<img src={img(i.image, 375)} width={375} height={281} loading="lazy" alt={i.name}/>:<div className="finder-icon"><CategoryIcon category={i.category}/></div>}<div><span className="eyebrow">{i.category}</span><h3>{ingredientName(i,region)}</h3><p>{i.description}</p><span className="text-link">{i.swaps.length?`${i.swaps.length} ${i.swaps.length===1?'alternative':'alternatives'}`:'Role & guidance'} <ArrowRight size={16}/></span></div></Link>)}</div>}<p className="quiet-note"><ShieldCheck size={16}/> Verified means the named source supports the swap and amount—not that it works in every recipe.</p></div></div></main>;}
