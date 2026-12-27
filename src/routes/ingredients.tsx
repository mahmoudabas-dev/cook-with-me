import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/ingredients.tsx");const _jsxDEV = __vite__cjsImport6_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/ingredients.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { seo } from "/src/lib/seo.ts";
import { images } from "/src/data/ingredients.ts?t=1798329924911";
import { Finder } from "/src/components/ingredients/finder.tsx?t=1798329924911";
var _jsxFileName = "/workspace/cwm/web/src/routes/ingredients.tsx";
import __vite__cjsImport6_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export function meta({
  matches,
  location
}) {
  return seo({
    matches,
    location
  }, {
    title: "Ingredient Finder | Cook With Me",
    description: "Search everyday ingredients and regional names. Find practical cooking alternatives, source-supported ratios, and clear guidance for your recipe.",
    image: images.hero,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Ingredient finder"
    }
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Ingredients({
  loaderData
}) {
  return /* @__PURE__ */_jsxDEV(Finder, {
    ...loaderData
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 7,
    columnNumber: 79
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/ingredients.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/ingredients" && window.__reactRouterRouteModuleUpdates.set("routes/ingredients", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLEdBQUEsUUFBVztBQUNwQixTQUFTQyxNQUFBLFFBQWlDO0FBQzFDLFNBQVNDLE1BQUEsUUFBYztBQUFBLElBQUFDLFlBQUE7QUFBQSxTQUFBQyxNQUFBLElBQUFDLE9BQUE7QUFDdkIsT0FBTyxTQUFTQyxLQUFLO0VBQUNDLE9BQUE7RUFBUUM7QUFBQSxHQUF5QjtFQUFDLE9BQU9SLEdBQUEsQ0FBSTtJQUFDTyxPQUFBO0lBQVFDO0VBQVEsR0FBRTtJQUFDQyxLQUFBLEVBQU07SUFBbUNDLFdBQUEsRUFBWTtJQUFvSkMsS0FBQSxFQUFNVixNQUFBLENBQU9XLElBQUE7SUFBS0MsTUFBQSxFQUFPO01BQUMsWUFBVztNQUFxQixTQUFRO01BQWlCQyxJQUFBLEVBQUs7SUFBbUI7RUFBQyxDQUFDO0FBQUU7QUFFL1ksZUFBQUMsR0FBQSxHQUFBQywwQkFBQSxDQUFBQyxFQUFBLFlBQXdCQyxZQUFZO0VBQUNDO0FBQUEsR0FBaUM7RUFBQyxPQUFPLGVBQUFkLE9BQUEsQ0FBQ0gsTUFBQSxFQUFEO0lBQVEsR0FBSWlCO0VBQVk7SUFBQUMsUUFBQSxFQUFBakIsWUFBQTtJQUFBa0IsVUFBQTtJQUFBQyxZQUFBO0VBQUE7QUFBRTtBQUFBLElBQUFMLEVBQUEsRUFBQUYsR0FBQTtBQUFBUSxZQUFBLENBQUFOLEVBQUE7QUFBQU0sWUFBQSxDQUFBUixHQUFBIiwibmFtZXMiOlsic2VvIiwiaW1hZ2VzIiwiRmluZGVyIiwiX2pzeEZpbGVOYW1lIiwianN4REVWIiwiX2pzeERFViIsIm1ldGEiLCJtYXRjaGVzIiwibG9jYXRpb24iLCJ0aXRsZSIsImRlc2NyaXB0aW9uIiwiaW1hZ2UiLCJoZXJvIiwianNvbkxkIiwibmFtZSIsIl9jMiIsIl9VTlNBRkVfd2l0aENvbXBvbmVudFByb3BzIiwiX2MiLCJJbmdyZWRpZW50cyIsImxvYWRlckRhdGEiLCJmaWxlTmFtZSIsImxpbmVOdW1iZXIiLCJjb2x1bW5OdW1iZXIiLCIkUmVmcmVzaFJlZyQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiaW5ncmVkaWVudHMudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB0eXBlIHsgUm91dGUgfSBmcm9tICcuLyt0eXBlcy9pbmdyZWRpZW50cyc7XG5pbXBvcnQgeyBzZW8gfSBmcm9tICdAL2xpYi9zZW8nO1xuaW1wb3J0IHsgaW1hZ2VzLCBzZWFyY2hJbmdyZWRpZW50cyB9IGZyb20gJ0AvZGF0YS9pbmdyZWRpZW50cyc7XG5pbXBvcnQgeyBGaW5kZXIgfSBmcm9tICdAL2NvbXBvbmVudHMvaW5ncmVkaWVudHMvZmluZGVyJztcbmV4cG9ydCBmdW5jdGlvbiBtZXRhKHttYXRjaGVzLGxvY2F0aW9ufTpSb3V0ZS5NZXRhQXJncyl7cmV0dXJuIHNlbyh7bWF0Y2hlcyxsb2NhdGlvbn0se3RpdGxlOidJbmdyZWRpZW50IEZpbmRlciB8IENvb2sgV2l0aCBNZScsZGVzY3JpcHRpb246J1NlYXJjaCBldmVyeWRheSBpbmdyZWRpZW50cyBhbmQgcmVnaW9uYWwgbmFtZXMuIEZpbmQgcHJhY3RpY2FsIGNvb2tpbmcgYWx0ZXJuYXRpdmVzLCBzb3VyY2Utc3VwcG9ydGVkIHJhdGlvcywgYW5kIGNsZWFyIGd1aWRhbmNlIGZvciB5b3VyIHJlY2lwZS4nLGltYWdlOmltYWdlcy5oZXJvLGpzb25MZDp7J0Bjb250ZXh0JzonaHR0cHM6Ly9zY2hlbWEub3JnJywnQHR5cGUnOidDb2xsZWN0aW9uUGFnZScsbmFtZTonSW5ncmVkaWVudCBmaW5kZXInfX0pO31cbmV4cG9ydCBmdW5jdGlvbiBsb2FkZXIoe3VybH06Um91dGUuTG9hZGVyQXJncyl7Y29uc3QgcXVlcnk9dXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3EnKXx8Jyc7Y29uc3QgY2F0ZWdvcnk9dXJsLnNlYXJjaFBhcmFtcy5nZXQoJ2NhdGVnb3J5Jyl8fCdhbGwnO3JldHVybiB7cXVlcnksY2F0ZWdvcnksaXRlbXM6c2VhcmNoSW5ncmVkaWVudHMocXVlcnksY2F0ZWdvcnkpfTt9XG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBJbmdyZWRpZW50cyh7bG9hZGVyRGF0YX06Um91dGUuQ29tcG9uZW50UHJvcHMpe3JldHVybiA8RmluZGVyIHsuLi5sb2FkZXJEYXRhfS8+O31cbiJdLCJmaWxlIjoiL3dvcmtzcGFjZS9jd20vd2ViL3NyYy9yb3V0ZXMvaW5ncmVkaWVudHMudHN4In0=