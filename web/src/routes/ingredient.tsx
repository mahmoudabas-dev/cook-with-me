import type { Route } from './+types/ingredient';
import { absoluteUrl, seo, siteOriginFrom } from '@/lib/seo';
import { ingredients, images } from '@/data/ingredients';
import { IngredientDetail } from '@/components/ingredients/ingredient-detail';
export function loader({params}:Route.LoaderArgs){const ingredient=ingredients.find(i=>i.slug===params.slug);if(!ingredient)throw new Response('Ingredient not found',{status:404});return {ingredient};}
export function meta({matches,location,loaderData}:Route.MetaArgs){const i=loaderData?.ingredient;const origin=siteOriginFrom(matches);return seo({matches,location},{title:i?`${i.name} Substitutes | Cook With Me`:'Ingredient not found',description:i?`Explore alternatives for ${i.name.toLowerCase()}, with culinary functions, recipe-specific limitations, measurement guidance, and clear verification labels.`:'This ingredient is not in our collection.',image:i?.image||images.hero,jsonLd:i?[
 {'@context':'https://schema.org','@type':'Article',headline:`${i.name} substitutes`,description:i.description,author:{'@type':'Organization',name:'Cook With Me'}},
 {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Ingredient finder',item:absoluteUrl(origin,'/ingredients')},{'@type':'ListItem',position:2,name:`${i.name} substitutes`,item:absoluteUrl(origin,`/ingredients/${i.slug}`)}]},
 {'@context':'https://schema.org','@type':'FAQPage',mainEntity:[
  {'@type':'Question',name:'Will the result be exactly the same?',acceptedAnswer:{'@type':'Answer',text:'No. A replacement can change flavor, texture, moisture and browning. The right choice depends on what the ingredient does in your recipe.'}},
  {'@type':'Question',name:'What does verified mean here?',acceptedAnswer:{'@type':'Answer',text:'The linked culinary source supports the replacement and the amount shown. It does not mean the recipe has been tested in our kitchen or that the result is guaranteed.'}},
  {'@type':'Question',name:'Can I use this for an allergy?',acceptedAnswer:{'@type':'Answer',text:'No. This site cannot decide whether a dish is safe for an allergy. Check product labels and cross-contact information, and ask a qualified professional.'}}
 ]}
]:undefined});}
export default function Ingredient({loaderData}:Route.ComponentProps){return <IngredientDetail key={loaderData.ingredient.slug} ingredient={loaderData.ingredient}/>;}
