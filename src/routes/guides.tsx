import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/guides.tsx");const _jsxDEV = __vite__cjsImport6_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/guides.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { seo } from "/src/lib/seo.ts";
import { images } from "/src/data/ingredients.ts?t=1798329924911";
import { GuideContent } from "/src/components/guides/guide-content.tsx?t=1798329924911";
var _jsxFileName = "/workspace/cwm/web/src/routes/guides.tsx";
import __vite__cjsImport6_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export function meta({
  matches,
  location
}) {
  return seo({
    matches,
    location
  }, {
    title: "Cooking Guides | Cook With Me",
    description: "Learn how ingredient functions, flour types, plant-based milks, and regional measurements shape better cooking substitutions in your everyday kitchen.",
    image: images.guide,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Cooking guides"
    }
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Guides() {
  return /* @__PURE__ */_jsxDEV(GuideContent, {}, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 6,
    columnNumber: 41
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/guides.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/guides" && window.__reactRouterRouteModuleUpdates.set("routes/guides", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLEdBQUEsUUFBVztBQUNwQixTQUFTQyxNQUFBLFFBQWM7QUFDdkIsU0FBU0MsWUFBQSxRQUFvQjtBQUFBLElBQUFDLFlBQUE7QUFBQSxTQUFBQyxNQUFBLElBQUFDLE9BQUE7QUFDN0IsT0FBTyxTQUFTQyxLQUFLO0VBQUNDLE9BQUE7RUFBUUM7QUFBQSxHQUF5QjtFQUFDLE9BQU9SLEdBQUEsQ0FBSTtJQUFDTyxPQUFBO0lBQVFDO0VBQVEsR0FBRTtJQUFDQyxLQUFBLEVBQU07SUFBZ0NDLFdBQUEsRUFBWTtJQUF5SkMsS0FBQSxFQUFNVixNQUFBLENBQU9XLEtBQUE7SUFBTUMsTUFBQSxFQUFPO01BQUMsWUFBVztNQUFxQixTQUFRO01BQWlCQyxJQUFBLEVBQUs7SUFBZ0I7RUFBQyxDQUFDO0FBQUU7QUFDL1ksZUFBQUMsR0FBQSxHQUFBQywwQkFBQSxDQUFBQyxFQUFBLFlBQXdCQyxTQUFRO0VBQUMsT0FBTyxlQUFBYixPQUFBLENBQUNILFlBQUEsRUFBRCxDQUFjO0lBQUFpQixRQUFBLEVBQUFoQixZQUFBO0lBQUFpQixVQUFBO0lBQUFDLFlBQUE7RUFBQTtBQUFFO0FBQUEsSUFBQUosRUFBQSxFQUFBRixHQUFBO0FBQUFPLFlBQUEsQ0FBQUwsRUFBQTtBQUFBSyxZQUFBLENBQUFQLEdBQUEiLCJuYW1lcyI6WyJzZW8iLCJpbWFnZXMiLCJHdWlkZUNvbnRlbnQiLCJfanN4RmlsZU5hbWUiLCJqc3hERVYiLCJfanN4REVWIiwibWV0YSIsIm1hdGNoZXMiLCJsb2NhdGlvbiIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJpbWFnZSIsImd1aWRlIiwianNvbkxkIiwibmFtZSIsIl9jMiIsIl9VTlNBRkVfd2l0aENvbXBvbmVudFByb3BzIiwiX2MiLCJHdWlkZXMiLCJmaWxlTmFtZSIsImxpbmVOdW1iZXIiLCJjb2x1bW5OdW1iZXIiLCIkUmVmcmVzaFJlZyQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiZ3VpZGVzLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IFJvdXRlIH0gZnJvbSAnLi8rdHlwZXMvZ3VpZGVzJztcbmltcG9ydCB7IHNlbyB9IGZyb20gJ0AvbGliL3Nlbyc7XG5pbXBvcnQgeyBpbWFnZXMgfSBmcm9tICdAL2RhdGEvaW5ncmVkaWVudHMnO1xuaW1wb3J0IHsgR3VpZGVDb250ZW50IH0gZnJvbSAnQC9jb21wb25lbnRzL2d1aWRlcy9ndWlkZS1jb250ZW50JztcbmV4cG9ydCBmdW5jdGlvbiBtZXRhKHttYXRjaGVzLGxvY2F0aW9ufTpSb3V0ZS5NZXRhQXJncyl7cmV0dXJuIHNlbyh7bWF0Y2hlcyxsb2NhdGlvbn0se3RpdGxlOidDb29raW5nIEd1aWRlcyB8IENvb2sgV2l0aCBNZScsZGVzY3JpcHRpb246J0xlYXJuIGhvdyBpbmdyZWRpZW50IGZ1bmN0aW9ucywgZmxvdXIgdHlwZXMsIHBsYW50LWJhc2VkIG1pbGtzLCBhbmQgcmVnaW9uYWwgbWVhc3VyZW1lbnRzIHNoYXBlIGJldHRlciBjb29raW5nIHN1YnN0aXR1dGlvbnMgaW4geW91ciBldmVyeWRheSBraXRjaGVuLicsaW1hZ2U6aW1hZ2VzLmd1aWRlLGpzb25MZDp7J0Bjb250ZXh0JzonaHR0cHM6Ly9zY2hlbWEub3JnJywnQHR5cGUnOidDb2xsZWN0aW9uUGFnZScsbmFtZTonQ29va2luZyBndWlkZXMnfX0pO31cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEd1aWRlcygpe3JldHVybiA8R3VpZGVDb250ZW50Lz47fVxuIl0sImZpbGUiOiIvd29ya3NwYWNlL2N3bS93ZWIvc3JjL3JvdXRlcy9ndWlkZXMudHN4In0=