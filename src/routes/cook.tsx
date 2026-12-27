import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/cook.tsx");const _jsxDEV = __vite__cjsImport6_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/cook.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { seo } from "/src/lib/seo.ts";
import { mealImages } from "/src/data/meals.ts";
import { GuidedCook } from "/src/components/cook/guided-cook.tsx?t=1798329924911";
var _jsxFileName = "/workspace/cwm/web/src/routes/cook.tsx";
import __vite__cjsImport6_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export function meta({
  matches,
  location
}) {
  return seo({
    matches,
    location
  }, {
    title: "Guided Cooking: Find Swaps for Any Dish | Cook With Me",
    description: "Say what you are cooking, what you are missing and what you already have. We match the swap to the job the ingredient does in that dish.",
    image: mealImages.poutine,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Cook With Me Guided Cooking",
      applicationCategory: "FoodApplication",
      operatingSystem: "Web"
    }
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Cook() {
  return /* @__PURE__ */_jsxDEV(GuidedCook, {}, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 16,
    columnNumber: 9
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/cook.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/cook" && window.__reactRouterRouteModuleUpdates.set("routes/cook", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLEdBQUEsUUFBVztBQUNwQixTQUFTQyxVQUFBLFFBQWtCO0FBQzNCLFNBQVNDLFVBQUEsUUFBa0I7QUFBQSxJQUFBQyxZQUFBO0FBQUEsU0FBQUMsTUFBQSxJQUFBQyxPQUFBO0FBRTNCLE9BQU8sU0FBU0MsS0FBSztFQUFFQyxPQUFBO0VBQVNDO0FBQUEsR0FBNEI7RUFDM0QsT0FBT1IsR0FBQSxDQUFJO0lBQUVPLE9BQUE7SUFBU0M7RUFBUyxHQUFHO0lBQ2pDQyxLQUFBLEVBQU87SUFDUEMsV0FBQSxFQUFhO0lBQ2JDLEtBQUEsRUFBT1YsVUFBQSxDQUFXVyxPQUFBO0lBQ2xCQyxNQUFBLEVBQVE7TUFBRSxZQUFZO01BQXNCLFNBQVM7TUFBa0JDLElBQUEsRUFBTTtNQUErQkMsbUJBQUEsRUFBcUI7TUFBbUJDLGVBQUEsRUFBaUI7SUFBTTtFQUM1SyxDQUFDO0FBQ0Y7QUFFQSxlQUFBQyxHQUFBLEdBQUFDLDBCQUFBLENBQUFDLEVBQUEsWUFBd0JDLE9BQU87RUFDOUIsT0FBTyxlQUFBZixPQUFBLENBQUNILFVBQUEsRUFBRCxDQUFhO0lBQUFtQixRQUFBLEVBQUFsQixZQUFBO0lBQUFtQixVQUFBO0lBQUFDLFlBQUE7RUFBQTtBQUNyQjtBQUFBLElBQUFKLEVBQUEsRUFBQUYsR0FBQTtBQUFBTyxZQUFBLENBQUFMLEVBQUE7QUFBQUssWUFBQSxDQUFBUCxHQUFBIiwibmFtZXMiOlsic2VvIiwibWVhbEltYWdlcyIsIkd1aWRlZENvb2siLCJfanN4RmlsZU5hbWUiLCJqc3hERVYiLCJfanN4REVWIiwibWV0YSIsIm1hdGNoZXMiLCJsb2NhdGlvbiIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJpbWFnZSIsInBvdXRpbmUiLCJqc29uTGQiLCJuYW1lIiwiYXBwbGljYXRpb25DYXRlZ29yeSIsIm9wZXJhdGluZ1N5c3RlbSIsIl9jMiIsIl9VTlNBRkVfd2l0aENvbXBvbmVudFByb3BzIiwiX2MiLCJDb29rIiwiZmlsZU5hbWUiLCJsaW5lTnVtYmVyIiwiY29sdW1uTnVtYmVyIiwiJFJlZnJlc2hSZWckIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbImNvb2sudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB0eXBlIHsgUm91dGUgfSBmcm9tICcuLyt0eXBlcy9jb29rJztcbmltcG9ydCB7IHNlbyB9IGZyb20gJ0AvbGliL3Nlbyc7XG5pbXBvcnQgeyBtZWFsSW1hZ2VzIH0gZnJvbSAnQC9kYXRhL21lYWxzJztcbmltcG9ydCB7IEd1aWRlZENvb2sgfSBmcm9tICdAL2NvbXBvbmVudHMvY29vay9ndWlkZWQtY29vayc7XG5cbmV4cG9ydCBmdW5jdGlvbiBtZXRhKHsgbWF0Y2hlcywgbG9jYXRpb24gfTogUm91dGUuTWV0YUFyZ3MpIHtcblx0cmV0dXJuIHNlbyh7IG1hdGNoZXMsIGxvY2F0aW9uIH0sIHtcblx0XHR0aXRsZTogJ0d1aWRlZCBDb29raW5nOiBGaW5kIFN3YXBzIGZvciBBbnkgRGlzaCB8IENvb2sgV2l0aCBNZScsXG5cdFx0ZGVzY3JpcHRpb246ICdTYXkgd2hhdCB5b3UgYXJlIGNvb2tpbmcsIHdoYXQgeW91IGFyZSBtaXNzaW5nIGFuZCB3aGF0IHlvdSBhbHJlYWR5IGhhdmUuIFdlIG1hdGNoIHRoZSBzd2FwIHRvIHRoZSBqb2IgdGhlIGluZ3JlZGllbnQgZG9lcyBpbiB0aGF0IGRpc2guJyxcblx0XHRpbWFnZTogbWVhbEltYWdlcy5wb3V0aW5lLFxuXHRcdGpzb25MZDogeyAnQGNvbnRleHQnOiAnaHR0cHM6Ly9zY2hlbWEub3JnJywgJ0B0eXBlJzogJ1dlYkFwcGxpY2F0aW9uJywgbmFtZTogJ0Nvb2sgV2l0aCBNZSBHdWlkZWQgQ29va2luZycsIGFwcGxpY2F0aW9uQ2F0ZWdvcnk6ICdGb29kQXBwbGljYXRpb24nLCBvcGVyYXRpbmdTeXN0ZW06ICdXZWInIH0sXG5cdH0pO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBDb29rKCkge1xuXHRyZXR1cm4gPEd1aWRlZENvb2sgLz47XG59XG4iXSwiZmlsZSI6Ii93b3Jrc3BhY2UvY3dtL3dlYi9zcmMvcm91dGVzL2Nvb2sudHN4In0=