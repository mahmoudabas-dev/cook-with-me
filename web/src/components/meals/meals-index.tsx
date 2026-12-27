import { Link } from 'react-router';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, SearchX, UtensilsCrossed, Clock, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { meals, searchMeals, countryLabels, mealCategories, type Meal } from '@/data/meals';
import { img } from '@/lib/images';

const PAGE_SIZE = 24;

export function MealsIndex({ items, query: initialQuery, country: initialCountry, category: initialCategory, variant = 'meals' }: { items: Meal[]; query: string; country: string; category: string; variant?: 'meals' | 'sweets' }) {
	const isSweets = variant === 'sweets';
	// Filtering happens as you type. The form still submits to the same URL, so
	// it works without JavaScript, and the address bar keeps the current filter.
	const [query, setQuery] = useState(initialQuery);
	const [country, setCountry] = useState(initialCountry);
	const [category, setCategory] = useState(isSweets ? 'Desserts & sweets' : initialCategory);
	const [page, setPage] = useState(1);

	const filtered = useMemo(() => searchMeals(query, country, category), [query, country, category]);
	const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const current = Math.min(page, pageCount);
	const start = (current - 1) * PAGE_SIZE;
	const visible = filtered.length ? filtered.slice(start, start + PAGE_SIZE) : items;

	useEffect(() => {
		const params = new URLSearchParams();

		if (query) params.set('q', query);
		if (country !== 'all') params.set('country', country);
		if (!isSweets && category !== 'all') params.set('category', category);

		const search = params.toString();

		window.history.replaceState(null, '', `${isSweets ? '/sweets' : '/meals'}${search ? `?${search}` : ''}`);
	}, [query, country, category, isSweets]);

	const change = (setter: (value: string) => void) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
		setter(event.target.value);
		setPage(1);
	};

	return (
		<main className="section finder-page">
			<span className="eyebrow">{isSweets ? 'SWEETS & DESSERTS · US, CANADA & AUSTRALIA' : `TOP ${meals.length} MEALS · US, CANADA & AUSTRALIA`}</span>
			<h1>{isSweets ? 'Sweets & desserts. Smarter swaps.' : 'Iconic meals. Smarter swaps.'}</h1>
			<p>{isSweets ? 'Cakes, cookies, pies, puddings and pastries across three countries — each with core ingredients and role-tailored substitutions.' : `Browse ${meals.length} beloved dishes across three countries. Each meal lists its core ingredients and role-tailored substitutions — binding, moisture, acidity, fat, leavening and savory umami.`}</p>

			<form className="meals-filters" method="get" action={isSweets ? '/sweets' : '/meals'} onSubmit={event => event.preventDefault()}>
				<input type="search" name="q" value={query} onChange={change(setQuery)} placeholder={isSweets ? 'Search sweets or ingredients…' : 'Search meals or ingredients…'} aria-label="Search meals" />
				<select name="country" value={country} onChange={change(setCountry)} aria-label="Filter by collection">
					<option value="all">All collections</option>
					{(['US', 'CA', 'AU'] as const).map(c => <option key={c} value={c}>{countryLabels[c]}</option>)}
				</select>
				{!isSweets && (
					<select name="category" value={category} onChange={change(setCategory)} aria-label="Filter by category">
						<option value="all">All categories</option>
						{mealCategories.map(c => <option key={c} value={c}>{c}</option>)}
					</select>
				)}
			</form>

			<div className="results-title">
				<h2>{query ? `Results for “${query}”` : isSweets ? (country === 'all' ? 'Every sweet' : countryLabels[country as 'US' | 'CA' | 'AU']) : country === 'all' ? 'Every meal' : countryLabels[country as 'US' | 'CA' | 'AU']}</h2>
				<span>{filtered.length} {isSweets ? 'sweets' : 'meals'}</span>
			</div>

			{filtered.length === 0 ? (
				<div className="empty-state">
					<SearchX size={40} />
					<h3>No meal matches yet</h3>
					<p>Try a simpler name, a different country, or browse all categories. We won’t invent a meal we don’t cover.</p>
					<Link className="button" to="/meals">Browse all meals</Link>
				</div>
			) : (
				<>
					<div className="meals-grid">
						{visible.map((m, index) => (
							<Link to={`/meals/${m.slug}`} key={m.slug} className="meal-card">
								<div className="meal-image">
									<img src={img(m.image, 600)} width={600} height={400} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} alt={m.name} />
									<span className="meal-country">{m.country}</span>
								</div>
								<div className="meal-copy">
									<span className="eyebrow">{m.category}</span>
									<h3>{m.name}</h3>
									<p>{m.description}</p>
									<div className="meal-meta">
										<span><Clock size={13} /> {m.time}</span>
										<span><Users size={13} /> Serves {m.serves}</span>
										<span><UtensilsCrossed size={13} /> {m.swaps.length} swaps</span>
									</div>
									<span className="text-link">View substitutions <ArrowRight size={15} /></span>
								</div>
							</Link>
						))}
					</div>

					{pageCount > 1 && (
						<nav className="pagination js-only" aria-label="Pages">
							<button className="button small ghost" type="button" onClick={() => setPage(current - 1)} disabled={current === 1}>
								<ChevronLeft size={15} /> Previous
							</button>
							<span className="pagination-status">Showing {start + 1}–{start + visible.length} of {filtered.length}</span>
							<button className="button small ghost" type="button" onClick={() => setPage(current + 1)} disabled={current === pageCount}>
								Next <ChevronRight size={15} />
							</button>
						</nav>
					)}
				</>
			)}
		</main>
	);
}
