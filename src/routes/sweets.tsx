import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/sweets.tsx");const _jsxDEV = __vite__cjsImport6_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/sweets.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { absoluteUrl, seo, siteOriginFrom } from "/src/lib/seo.ts";
import { mealImages, meals } from "/src/data/meals.ts";
import { MealsIndex } from "/src/components/meals/meals-index.tsx";
var _jsxFileName = "/workspace/cwm/web/src/routes/sweets.tsx";
import __vite__cjsImport6_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export function meta({
  matches,
  location
}) {
  const origin = siteOriginFrom(matches);
  return seo({
    matches,
    location
  }, {
    title: "Sweets & Desserts Substitutions | Cook With Me",
    description: "Cakes, cookies, pies, puddings and pastries across the US, Canada and Australia — each with core ingredients and role-tailored substitutions, ratios and clear guidance.",
    image: mealImages.pavlova,
    jsonLd: [{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Sweets & desserts substitutions"
    }, {
      "@context": "https://schema.org",
      "@type": "ItemList",
      numberOfItems: meals.filter(m => m.category === "Desserts & sweets").length,
      itemListElement: meals.filter(m => m.category === "Desserts & sweets").map((m, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: m.name,
        url: absoluteUrl(origin, `/meals/${m.slug}`)
      }))
    }]
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Sweets({
  loaderData
}) {
  return /* @__PURE__ */_jsxDEV(MealsIndex, {
    ...loaderData
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 27,
    columnNumber: 9
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/sweets.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/sweets" && window.__reactRouterRouteModuleUpdates.set("routes/sweets", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLFdBQUEsRUFBYUMsR0FBQSxFQUFLQyxjQUFBLFFBQXNCO0FBQ2pELFNBQVNDLFVBQUEsRUFBWUMsS0FBQSxRQUEwQjtBQUMvQyxTQUFTQyxVQUFBLFFBQWtCO0FBQUEsSUFBQUMsWUFBQTtBQUFBLFNBQUFDLE1BQUEsSUFBQUMsT0FBQTtBQUUzQixPQUFPLFNBQVNDLEtBQUs7RUFBRUMsT0FBQTtFQUFTQztBQUFBLEdBQTRCO0VBQzNELE1BQU1DLE1BQUEsR0FBU1YsY0FBQSxDQUFlUSxPQUFPO0VBQ3JDLE9BQU9ULEdBQUEsQ0FBSTtJQUFFUyxPQUFBO0lBQVNDO0VBQVMsR0FBRztJQUNqQ0UsS0FBQSxFQUFPO0lBQ1BDLFdBQUEsRUFBYTtJQUNiQyxLQUFBLEVBQU9aLFVBQUEsQ0FBV2EsT0FBQTtJQUNsQkMsTUFBQSxFQUFRLENBQ1A7TUFBRSxZQUFZO01BQXNCLFNBQVM7TUFBa0JDLElBQUEsRUFBTTtJQUFrQyxHQUN2RztNQUFFLFlBQVk7TUFBc0IsU0FBUztNQUFZQyxhQUFBLEVBQWVmLEtBQUEsQ0FBTWdCLE1BQUEsQ0FBT0MsQ0FBQSxJQUFLQSxDQUFBLENBQUVDLFFBQUEsS0FBYSxtQkFBbUIsQ0FBQyxDQUFDQyxNQUFBO01BQzdIQyxlQUFBLEVBQWlCcEIsS0FBQSxDQUFNZ0IsTUFBQSxDQUFPQyxDQUFBLElBQUtBLENBQUEsQ0FBRUMsUUFBQSxLQUFhLG1CQUFtQixDQUFDLENBQUNHLEdBQUEsRUFBS0osQ0FBQSxFQUFHSyxDQUFBLE1BQU87UUFBRSxTQUFTO1FBQVlDLFFBQUEsRUFBVUQsQ0FBQSxHQUFJO1FBQUdSLElBQUEsRUFBTUcsQ0FBQSxDQUFFSCxJQUFBO1FBQU1VLEdBQUEsRUFBSzVCLFdBQUEsQ0FBWVksTUFBQSxFQUFRLFVBQVVTLENBQUEsQ0FBRVEsSUFBQSxFQUFNO01BQUUsRUFBRTtJQUFFLENBQy9MO0VBQ0QsQ0FBQztBQUNGO0FBUUEsZUFBQUMsR0FBQSxHQUFBQywwQkFBQSxDQUFBQyxFQUFBLFlBQXdCQyxPQUFPO0VBQUVDO0FBQUEsR0FBb0M7RUFDcEUsT0FBTyxlQUFBMUIsT0FBQSxDQUFDSCxVQUFBLEVBQUQ7SUFBWSxHQUFJNkI7RUFBYTtJQUFBQyxRQUFBLEVBQUE3QixZQUFBO0lBQUE4QixVQUFBO0lBQUFDLFlBQUE7RUFBQTtBQUNyQztBQUFBLElBQUFMLEVBQUEsRUFBQUYsR0FBQTtBQUFBUSxZQUFBLENBQUFOLEVBQUE7QUFBQU0sWUFBQSxDQUFBUixHQUFBIiwibmFtZXMiOlsiYWJzb2x1dGVVcmwiLCJzZW8iLCJzaXRlT3JpZ2luRnJvbSIsIm1lYWxJbWFnZXMiLCJtZWFscyIsIk1lYWxzSW5kZXgiLCJfanN4RmlsZU5hbWUiLCJqc3hERVYiLCJfanN4REVWIiwibWV0YSIsIm1hdGNoZXMiLCJsb2NhdGlvbiIsIm9yaWdpbiIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJpbWFnZSIsInBhdmxvdmEiLCJqc29uTGQiLCJuYW1lIiwibnVtYmVyT2ZJdGVtcyIsImZpbHRlciIsIm0iLCJjYXRlZ29yeSIsImxlbmd0aCIsIml0ZW1MaXN0RWxlbWVudCIsIm1hcCIsImkiLCJwb3NpdGlvbiIsInVybCIsInNsdWciLCJfYzIiLCJfVU5TQUZFX3dpdGhDb21wb25lbnRQcm9wcyIsIl9jIiwiU3dlZXRzIiwibG9hZGVyRGF0YSIsImZpbGVOYW1lIiwibGluZU51bWJlciIsImNvbHVtbk51bWJlciIsIiRSZWZyZXNoUmVnJCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJzd2VldHMudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB0eXBlIHsgUm91dGUgfSBmcm9tICcuLyt0eXBlcy9zd2VldHMnO1xuaW1wb3J0IHsgYWJzb2x1dGVVcmwsIHNlbywgc2l0ZU9yaWdpbkZyb20gfSBmcm9tICdAL2xpYi9zZW8nO1xuaW1wb3J0IHsgbWVhbEltYWdlcywgbWVhbHMsIHNlYXJjaE1lYWxzIH0gZnJvbSAnQC9kYXRhL21lYWxzJztcbmltcG9ydCB7IE1lYWxzSW5kZXggfSBmcm9tICdAL2NvbXBvbmVudHMvbWVhbHMvbWVhbHMtaW5kZXgnO1xuXG5leHBvcnQgZnVuY3Rpb24gbWV0YSh7IG1hdGNoZXMsIGxvY2F0aW9uIH06IFJvdXRlLk1ldGFBcmdzKSB7XG5cdGNvbnN0IG9yaWdpbiA9IHNpdGVPcmlnaW5Gcm9tKG1hdGNoZXMpO1xuXHRyZXR1cm4gc2VvKHsgbWF0Y2hlcywgbG9jYXRpb24gfSwge1xuXHRcdHRpdGxlOiAnU3dlZXRzICYgRGVzc2VydHMgU3Vic3RpdHV0aW9ucyB8IENvb2sgV2l0aCBNZScsXG5cdFx0ZGVzY3JpcHRpb246ICdDYWtlcywgY29va2llcywgcGllcywgcHVkZGluZ3MgYW5kIHBhc3RyaWVzIGFjcm9zcyB0aGUgVVMsIENhbmFkYSBhbmQgQXVzdHJhbGlhIOKAlCBlYWNoIHdpdGggY29yZSBpbmdyZWRpZW50cyBhbmQgcm9sZS10YWlsb3JlZCBzdWJzdGl0dXRpb25zLCByYXRpb3MgYW5kIGNsZWFyIGd1aWRhbmNlLicsXG5cdFx0aW1hZ2U6IG1lYWxJbWFnZXMucGF2bG92YSxcblx0XHRqc29uTGQ6IFtcblx0XHRcdHsgJ0Bjb250ZXh0JzogJ2h0dHBzOi8vc2NoZW1hLm9yZycsICdAdHlwZSc6ICdDb2xsZWN0aW9uUGFnZScsIG5hbWU6ICdTd2VldHMgJiBkZXNzZXJ0cyBzdWJzdGl0dXRpb25zJyB9LFxuXHRcdFx0eyAnQGNvbnRleHQnOiAnaHR0cHM6Ly9zY2hlbWEub3JnJywgJ0B0eXBlJzogJ0l0ZW1MaXN0JywgbnVtYmVyT2ZJdGVtczogbWVhbHMuZmlsdGVyKG0gPT4gbS5jYXRlZ29yeSA9PT0gJ0Rlc3NlcnRzICYgc3dlZXRzJykubGVuZ3RoLFxuXHRcdFx0XHRpdGVtTGlzdEVsZW1lbnQ6IG1lYWxzLmZpbHRlcihtID0+IG0uY2F0ZWdvcnkgPT09ICdEZXNzZXJ0cyAmIHN3ZWV0cycpLm1hcCgobSwgaSkgPT4gKHsgJ0B0eXBlJzogJ0xpc3RJdGVtJywgcG9zaXRpb246IGkgKyAxLCBuYW1lOiBtLm5hbWUsIHVybDogYWJzb2x1dGVVcmwob3JpZ2luLCBgL21lYWxzLyR7bS5zbHVnfWApIH0pKSB9LFxuXHRcdF0sXG5cdH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZGVyKHsgdXJsIH06IFJvdXRlLkxvYWRlckFyZ3MpIHtcblx0Y29uc3QgcXVlcnkgPSB1cmwuc2VhcmNoUGFyYW1zLmdldCgncScpIHx8ICcnO1xuXHRjb25zdCBjb3VudHJ5ID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoJ2NvdW50cnknKSB8fCAnYWxsJztcblx0cmV0dXJuIHsgcXVlcnksIGNvdW50cnksIGNhdGVnb3J5OiAnRGVzc2VydHMgJiBzd2VldHMnLCBpdGVtczogc2VhcmNoTWVhbHMocXVlcnksIGNvdW50cnksICdEZXNzZXJ0cyAmIHN3ZWV0cycpLCB2YXJpYW50OiAnc3dlZXRzJyBhcyBjb25zdCB9O1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBTd2VldHMoeyBsb2FkZXJEYXRhIH06IFJvdXRlLkNvbXBvbmVudFByb3BzKSB7XG5cdHJldHVybiA8TWVhbHNJbmRleCB7Li4ubG9hZGVyRGF0YX0gLz47XG59XG4iXSwiZmlsZSI6Ii93b3Jrc3BhY2UvY3dtL3dlYi9zcmMvcm91dGVzL3N3ZWV0cy50c3gifQ==