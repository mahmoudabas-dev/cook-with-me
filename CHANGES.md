# Audit pass — 27 December 2026

Branch: `develop/audit-fixes`. Nothing was deployed or pushed.

## 1. Country attribution

The site groups dishes into three collections (US, Canada, Australia). That stays.
Each dish now carries the country it actually comes from, shown on the page as
`Origin:` with a link to the reference, and used for `recipeCuisine` in the
Recipe markup. 28 dishes were checked and labelled:

| Dish | Was | Now | Reference |
| --- | --- | --- | --- |
| Sticky Toffee Pudding | Canada | England | en.wikipedia.org/wiki/Sticky_toffee_pudding |
| Pavlova | Australia | Australia and New Zealand (disputed) | en.wikipedia.org/wiki/Pavlova_(dessert) |
| Fish and Chips | Australia | England | en.wikipedia.org/wiki/Fish_and_chips |
| Aussie Sausage Rolls | Australia | Britain | en.wikipedia.org/wiki/Sausage_roll |
| Scones | Australia | Britain and Ireland | en.wikipedia.org/wiki/Scone |
| Apple Crumble | Australia | Britain | en.wikipedia.org/wiki/Crumble |
| Lamingtons | Australia | Australia (New Zealand also claims it) | en.wikipedia.org/wiki/Lamington |
| ANZAC Biscuits | Australia | Australia and New Zealand | en.wikipedia.org/wiki/Anzac_biscuit |
| Pumpkin Soup | Australia | No single country | en.wikipedia.org/wiki/Pumpkin_soup |
| Tiramisu | United States | Italy | en.wikipedia.org/wiki/Tiramisu |
| Crème Brûlée | United States | France (disputed) | en.wikipedia.org/wiki/Crème_brûlée |
| Quiche Lorraine | United States | France (Lorraine) | en.wikipedia.org/wiki/Quiche |
| Crepes | United States | France (Brittany) | en.wikipedia.org/wiki/Crêpe |
| Lasagna | United States | Italy | en.wikipedia.org/wiki/Lasagna |
| Minestrone | United States | Italy | en.wikipedia.org/wiki/Minestrone |
| Vegetable Frittata | United States | Italy | en.wikipedia.org/wiki/Frittata |
| Shepherd's Pie | United States | Britain and Ireland | en.wikipedia.org/wiki/Shepherd's_pie |
| Caesar Salad | United States | Mexico (Tijuana) | en.wikipedia.org/wiki/Caesar_salad |
| Chocolate Mousse | United States | France | en.wikipedia.org/wiki/Mousse |
| Bread Pudding | United States | Britain | en.wikipedia.org/wiki/Bread_pudding |
| Rice Pudding | United States | No single country | en.wikipedia.org/wiki/Rice_pudding |
| Ground Beef Tacos | United States | Mexico (US Tex-Mex version) | en.wikipedia.org/wiki/Taco |
| Beef Stir-Fry | United States | China (technique) | en.wikipedia.org/wiki/Stir_frying |
| Beef Chili | United States | Mexico (disputed) | en.wikipedia.org/wiki/Chili_con_carne |
| Coleslaw | United States | Netherlands | en.wikipedia.org/wiki/Coleslaw |
| Southern Cornbread | United States | United States (Native American origin) | en.wikipedia.org/wiki/Cornbread |
| Potato Salad | United States | No single country | en.wikipedia.org/wiki/Potato_salad |
| Eggs Benedict | United States | United States (origin stories differ) | en.wikipedia.org/wiki/Eggs_Benedict |

## 2. Recipe quantities

Only 5 of the 99 dishes had ingredient quantities at all, and none of those
matched the source they cited. All five were re-checked and rewritten to the
amounts in their reference, and the cooking steps were rewritten to match:

| Dish | What changed | Reference |
| --- | --- | --- |
| Poutine | 4 potatoes ≈900 g (was 1.2 kg); 340 g curds (was 200 g); gravy is a flour roux, no cornstarch, with rice vinegar; serves 4–6 | seriouseats.com |
| Pavlova | dropped cornflour and vanilla (not in the source); cream 375 ml (was 300 ml); serves 10 (was 8); method follows the source | donnahay.com.au |
| Lamingtons | coconut 270 g (was 2½ cups), icing 750 g icing sugar + 50 g cocoa + milk (was 500 g + 40 g + water), boiling water 80 ml (was ¼ cup) | australianlamingtons.blogspot.com |
| Chicken Parmesan | 2 breasts halved into 4 cutlets (was 4 breasts); 200 g breadcrumbs (was 100 g panko); 3 cups tomato sauce (was 1½); 230 °C bake | houseofnasheats.com |
| Apple Crumble | 575 g apples, 175 g flour, 110 g sugar, 110 g butter, serves 4 (was 6 apples / 1 cup flour / serves 6); source replaced with a real recipe page | bbcgoodfood.com |

The other 94 dishes have no ingredient quantities in the data at all. They are
not wrong — they are missing. Each needs a sourced ingredient list before it can
be called a recipe.

## 3. Text that claimed more than the site had

- The "How to make it" intro said "each one matches the ingredient quantities
  above" on all 99 pages. On the 94 pages with no quantities it now reads
  "take the amounts from your own recipe".
- "Top 95+ meals" (there are 99), "Browse 95+ beloved dishes", "Search 50+
  everyday ingredients" (there are 59) and "50 iconic meals" in `llms.txt` now
  read their numbers from the data.

## 4. Interface and technical

- Images: every image now goes through `src/lib/images.ts` and asks the CDN for
  WebP. The homepage hero drops from 543 KB to 34 KB; card images from ~40 KB
  to ~8 KB.
- `--quiet` text colour darkened from `#73796e` to `#5f6659`: the only
  Lighthouse accessibility failure (contrast, 3.9–4.4:1) is gone.
- `www.` and trailing-slash URLs now 301 to one canonical form, and the canonical
  tag no longer repeats the `www.` host.
- Recipe structured data now has the `image` Google requires, ISO 8601 durations
  (was `"45 min"`, which Google ignores), the real steps as `HowToStep`, the
  origin as `recipeCuisine`, and an author/publisher.
- Search field: placeholder no longer runs under the "Find a swap" button on
  narrow screens.
- Fixed the ingredient card on the homepage that read `image` from an optional
  field.
