import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/meals.tsx");const _jsxDEV = __vite__cjsImport6_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/meals.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { absoluteUrl, seo, siteOriginFrom } from "/src/lib/seo.ts";
import { mealImages, meals } from "/src/data/meals.ts";
import { MealsIndex } from "/src/components/meals/meals-index.tsx";
var _jsxFileName = "/workspace/cwm/web/src/routes/meals.tsx";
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
    title: `Top ${meals.length} Meals (US, Canada & Australia) | Cook With Me`,
    description: `Browse ${meals.length} iconic dishes across the United States, Canada and Australia — each with core ingredients and role-tailored ingredient substitutions, ratios and swap guidance.`,
    image: mealImages.poutine,
    jsonLd: [{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Top ${meals.length} Meals across US, Canada and Australia`
    }, {
      "@context": "https://schema.org",
      "@type": "ItemList",
      numberOfItems: meals.length,
      itemListElement: meals.map((m, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: m.name,
        url: absoluteUrl(origin, `/meals/${m.slug}`)
      }))
    }]
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Meals({
  loaderData
}) {
  return /* @__PURE__ */_jsxDEV(MealsIndex, {
    ...loaderData
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 28,
    columnNumber: 9
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/meals.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/meals" && window.__reactRouterRouteModuleUpdates.set("routes/meals", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLFdBQUEsRUFBYUMsR0FBQSxFQUFLQyxjQUFBLFFBQXNCO0FBQ2pELFNBQVNDLFVBQUEsRUFBWUMsS0FBQSxRQUEwQjtBQUMvQyxTQUFTQyxVQUFBLFFBQWtCO0FBQUEsSUFBQUMsWUFBQTtBQUFBLFNBQUFDLE1BQUEsSUFBQUMsT0FBQTtBQUUzQixPQUFPLFNBQVNDLEtBQUs7RUFBRUMsT0FBQTtFQUFTQztBQUFBLEdBQTRCO0VBQzNELE1BQU1DLE1BQUEsR0FBU1YsY0FBQSxDQUFlUSxPQUFPO0VBQ3JDLE9BQU9ULEdBQUEsQ0FBSTtJQUFFUyxPQUFBO0lBQVNDO0VBQVMsR0FBRztJQUNqQ0UsS0FBQSxFQUFPLE9BQU9ULEtBQUEsQ0FBTVUsTUFBQSxnREFBTztJQUMzQkMsV0FBQSxFQUFhLFVBQVVYLEtBQUEsQ0FBTVUsTUFBQSxrS0FBTztJQUNwQ0UsS0FBQSxFQUFPYixVQUFBLENBQVdjLE9BQUE7SUFDbEJDLE1BQUEsRUFBUSxDQUNQO01BQUUsWUFBWTtNQUFzQixTQUFTO01BQWtCQyxJQUFBLEVBQU0sT0FBT2YsS0FBQSxDQUFNVSxNQUFBO0lBQStDLEdBQ2pJO01BQUUsWUFBWTtNQUFzQixTQUFTO01BQVlNLGFBQUEsRUFBZWhCLEtBQUEsQ0FBTVUsTUFBQTtNQUM3RU8sZUFBQSxFQUFpQmpCLEtBQUEsQ0FBTWtCLEdBQUEsRUFBS0MsQ0FBQSxFQUFHQyxDQUFBLE1BQU87UUFBRSxTQUFTO1FBQVlDLFFBQUEsRUFBVUQsQ0FBQSxHQUFJO1FBQUdMLElBQUEsRUFBTUksQ0FBQSxDQUFFSixJQUFBO1FBQU1PLEdBQUEsRUFBSzFCLFdBQUEsQ0FBWVksTUFBQSxFQUFRLFVBQVVXLENBQUEsQ0FBRUksSUFBQSxFQUFNO01BQUUsRUFBRTtJQUFFLENBQy9JO0VBQ0QsQ0FBQztBQUNGO0FBU0EsZUFBQUMsR0FBQSxHQUFBQywwQkFBQSxDQUFBQyxFQUFBLFlBQXdCQyxNQUFNO0VBQUVDO0FBQUEsR0FBb0M7RUFDbkUsT0FBTyxlQUFBeEIsT0FBQSxDQUFDSCxVQUFBLEVBQUQ7SUFBWSxHQUFJMkI7RUFBYTtJQUFBQyxRQUFBLEVBQUEzQixZQUFBO0lBQUE0QixVQUFBO0lBQUFDLFlBQUE7RUFBQTtBQUNyQztBQUFBLElBQUFMLEVBQUEsRUFBQUYsR0FBQTtBQUFBUSxZQUFBLENBQUFOLEVBQUE7QUFBQU0sWUFBQSxDQUFBUixHQUFBIiwibmFtZXMiOlsiYWJzb2x1dGVVcmwiLCJzZW8iLCJzaXRlT3JpZ2luRnJvbSIsIm1lYWxJbWFnZXMiLCJtZWFscyIsIk1lYWxzSW5kZXgiLCJfanN4RmlsZU5hbWUiLCJqc3hERVYiLCJfanN4REVWIiwibWV0YSIsIm1hdGNoZXMiLCJsb2NhdGlvbiIsIm9yaWdpbiIsInRpdGxlIiwibGVuZ3RoIiwiZGVzY3JpcHRpb24iLCJpbWFnZSIsInBvdXRpbmUiLCJqc29uTGQiLCJuYW1lIiwibnVtYmVyT2ZJdGVtcyIsIml0ZW1MaXN0RWxlbWVudCIsIm1hcCIsIm0iLCJpIiwicG9zaXRpb24iLCJ1cmwiLCJzbHVnIiwiX2MyIiwiX1VOU0FGRV93aXRoQ29tcG9uZW50UHJvcHMiLCJfYyIsIk1lYWxzIiwibG9hZGVyRGF0YSIsImZpbGVOYW1lIiwibGluZU51bWJlciIsImNvbHVtbk51bWJlciIsIiRSZWZyZXNoUmVnJCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJtZWFscy50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHR5cGUgeyBSb3V0ZSB9IGZyb20gJy4vK3R5cGVzL21lYWxzJztcbmltcG9ydCB7IGFic29sdXRlVXJsLCBzZW8sIHNpdGVPcmlnaW5Gcm9tIH0gZnJvbSAnQC9saWIvc2VvJztcbmltcG9ydCB7IG1lYWxJbWFnZXMsIG1lYWxzLCBzZWFyY2hNZWFscyB9IGZyb20gJ0AvZGF0YS9tZWFscyc7XG5pbXBvcnQgeyBNZWFsc0luZGV4IH0gZnJvbSAnQC9jb21wb25lbnRzL21lYWxzL21lYWxzLWluZGV4JztcblxuZXhwb3J0IGZ1bmN0aW9uIG1ldGEoeyBtYXRjaGVzLCBsb2NhdGlvbiB9OiBSb3V0ZS5NZXRhQXJncykge1xuXHRjb25zdCBvcmlnaW4gPSBzaXRlT3JpZ2luRnJvbShtYXRjaGVzKTtcblx0cmV0dXJuIHNlbyh7IG1hdGNoZXMsIGxvY2F0aW9uIH0sIHtcblx0XHR0aXRsZTogYFRvcCAke21lYWxzLmxlbmd0aH0gTWVhbHMgKFVTLCBDYW5hZGEgJiBBdXN0cmFsaWEpIHwgQ29vayBXaXRoIE1lYCxcblx0XHRkZXNjcmlwdGlvbjogYEJyb3dzZSAke21lYWxzLmxlbmd0aH0gaWNvbmljIGRpc2hlcyBhY3Jvc3MgdGhlIFVuaXRlZCBTdGF0ZXMsIENhbmFkYSBhbmQgQXVzdHJhbGlhIOKAlCBlYWNoIHdpdGggY29yZSBpbmdyZWRpZW50cyBhbmQgcm9sZS10YWlsb3JlZCBpbmdyZWRpZW50IHN1YnN0aXR1dGlvbnMsIHJhdGlvcyBhbmQgc3dhcCBndWlkYW5jZS5gLFxuXHRcdGltYWdlOiBtZWFsSW1hZ2VzLnBvdXRpbmUsXG5cdFx0anNvbkxkOiBbXG5cdFx0XHR7ICdAY29udGV4dCc6ICdodHRwczovL3NjaGVtYS5vcmcnLCAnQHR5cGUnOiAnQ29sbGVjdGlvblBhZ2UnLCBuYW1lOiBgVG9wICR7bWVhbHMubGVuZ3RofSBNZWFscyBhY3Jvc3MgVVMsIENhbmFkYSBhbmQgQXVzdHJhbGlhYCB9LFxuXHRcdFx0eyAnQGNvbnRleHQnOiAnaHR0cHM6Ly9zY2hlbWEub3JnJywgJ0B0eXBlJzogJ0l0ZW1MaXN0JywgbnVtYmVyT2ZJdGVtczogbWVhbHMubGVuZ3RoLFxuXHRcdFx0XHRpdGVtTGlzdEVsZW1lbnQ6IG1lYWxzLm1hcCgobSwgaSkgPT4gKHsgJ0B0eXBlJzogJ0xpc3RJdGVtJywgcG9zaXRpb246IGkgKyAxLCBuYW1lOiBtLm5hbWUsIHVybDogYWJzb2x1dGVVcmwob3JpZ2luLCBgL21lYWxzLyR7bS5zbHVnfWApIH0pKSB9LFxuXHRcdF0sXG5cdH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZGVyKHsgdXJsIH06IFJvdXRlLkxvYWRlckFyZ3MpIHtcblx0Y29uc3QgcXVlcnkgPSB1cmwuc2VhcmNoUGFyYW1zLmdldCgncScpIHx8ICcnO1xuXHRjb25zdCBjb3VudHJ5ID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoJ2NvdW50cnknKSB8fCAnYWxsJztcblx0Y29uc3QgY2F0ZWdvcnkgPSB1cmwuc2VhcmNoUGFyYW1zLmdldCgnY2F0ZWdvcnknKSB8fCAnYWxsJztcblx0cmV0dXJuIHsgcXVlcnksIGNvdW50cnksIGNhdGVnb3J5LCBpdGVtczogc2VhcmNoTWVhbHMocXVlcnksIGNvdW50cnksIGNhdGVnb3J5KSB9O1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBNZWFscyh7IGxvYWRlckRhdGEgfTogUm91dGUuQ29tcG9uZW50UHJvcHMpIHtcblx0cmV0dXJuIDxNZWFsc0luZGV4IHsuLi5sb2FkZXJEYXRhfSAvPjtcbn1cbiJdLCJmaWxlIjoiL3dvcmtzcGFjZS9jd20vd2ViL3NyYy9yb3V0ZXMvbWVhbHMudHN4In0=