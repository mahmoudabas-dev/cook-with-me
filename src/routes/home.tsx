import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/home.tsx");const _jsxDEV = __vite__cjsImport12_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/home.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { seo } from "/src/lib/seo.ts";
import { images } from "/src/data/ingredients.ts?t=1798329924911";
import { Hero } from "/src/components/home/hero.tsx?t=1798329924911";
import { PopularSwaps } from "/src/components/home/popular-swaps.tsx?t=1798329924911";
import { Categories } from "/src/components/home/categories.tsx?t=1798329924911";
import { HowItWorks } from "/src/components/home/how-it-works.tsx";
import { CookingTips } from "/src/components/home/cooking-tips.tsx?t=1798329924911";
import { TopMeals } from "/src/components/home/top-meals.tsx";
import { Recents } from "/src/components/home/recents.tsx";
var _jsxFileName = "/workspace/cwm/web/src/routes/home.tsx";
import __vite__cjsImport12_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export function meta({
  matches,
  location
}) {
  return seo({
    matches,
    location
  }, {
    title: "Cook With Me | Smart Ingredient Substitutions",
    description: "Missing an ingredient? Find a swap that works, the amount to use, and an honest note on when it fails.",
    image: images.hero,
    jsonLd: [{
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Cook With Me"
    }, {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Cook With Me",
      description: "Practical ingredient substitution guidance for everyday kitchens."
    }]
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Home() {
  return /* @__PURE__ */_jsxDEV("main", {
    children: [/* @__PURE__ */_jsxDEV(Hero, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 45
    }, this), /* @__PURE__ */_jsxDEV(Recents, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 52
    }, this), /* @__PURE__ */_jsxDEV(PopularSwaps, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 62
    }, this), /* @__PURE__ */_jsxDEV(TopMeals, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 77
    }, this), /* @__PURE__ */_jsxDEV(Categories, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 88
    }, this), /* @__PURE__ */_jsxDEV(HowItWorks, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 101
    }, this), /* @__PURE__ */_jsxDEV(CookingTips, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 12,
      columnNumber: 114
    }, this)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 12,
    columnNumber: 39
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/home.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/home" && window.__reactRouterRouteModuleUpdates.set("routes/home", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLEdBQUEsUUFBVztBQUNwQixTQUFTQyxNQUFBLFFBQWM7QUFDdkIsU0FBU0MsSUFBQSxRQUFZO0FBQ3JCLFNBQVNDLFlBQUEsUUFBb0I7QUFDN0IsU0FBU0MsVUFBQSxRQUFrQjtBQUMzQixTQUFTQyxVQUFBLFFBQWtCO0FBQzNCLFNBQVNDLFdBQUEsUUFBbUI7QUFDNUIsU0FBU0MsUUFBQSxRQUFnQjtBQUN6QixTQUFTQyxPQUFBLFFBQWU7QUFBQSxJQUFBQyxZQUFBO0FBQUEsU0FBQUMsTUFBQSxJQUFBQyxPQUFBO0FBQ3hCLE9BQU8sU0FBU0MsS0FBSztFQUFDQyxPQUFBO0VBQVFDO0FBQUEsR0FBeUI7RUFBQyxPQUFPZCxHQUFBLENBQUk7SUFBQ2EsT0FBQTtJQUFRQztFQUFRLEdBQUU7SUFBQ0MsS0FBQSxFQUFNO0lBQWdEQyxXQUFBLEVBQVk7SUFBeUdDLEtBQUEsRUFBTWhCLE1BQUEsQ0FBT2lCLElBQUE7SUFBS0MsTUFBQSxFQUFPLENBQUM7TUFBQyxZQUFXO01BQXFCLFNBQVE7TUFBVUMsSUFBQSxFQUFLO0lBQWMsR0FBRTtNQUFDLFlBQVc7TUFBcUIsU0FBUTtNQUFlQSxJQUFBLEVBQUs7TUFBZUosV0FBQSxFQUFZO0lBQW1FLENBQUM7RUFBQyxDQUFDO0FBQUU7QUFDcGdCLGVBQUFLLEdBQUEsR0FBQUMsMEJBQUEsQ0FBQUMsRUFBQSxZQUF3QkMsT0FBTTtFQUFDLE9BQU8sZUFBQWIsT0FBQSxDQUFDLFFBQUQ7SUFBQWMsUUFBQSxHQUFNLGVBQUFkLE9BQUEsQ0FBQ1QsSUFBQSxFQUFELENBQU07TUFBQXdCLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBLFVBQUMsZUFBQWpCLE9BQUEsQ0FBQ0gsT0FBQSxFQUFELENBQVM7TUFBQWtCLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBLFVBQUMsZUFBQWpCLE9BQUEsQ0FBQ1IsWUFBQSxFQUFELENBQWM7TUFBQXVCLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBLFVBQUMsZUFBQWpCLE9BQUEsQ0FBQ0osUUFBQSxFQUFELENBQVU7TUFBQW1CLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBLFVBQUMsZUFBQWpCLE9BQUEsQ0FBQ1AsVUFBQSxFQUFELENBQVk7TUFBQXNCLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBLFVBQUMsZUFBQWpCLE9BQUEsQ0FBQ04sVUFBQSxFQUFELENBQVk7TUFBQXFCLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBLFVBQUMsZUFBQWpCLE9BQUEsQ0FBQ0wsV0FBQSxFQUFELENBQWE7TUFBQW9CLFFBQUEsRUFBQWpCLFlBQUE7TUFBQWtCLFVBQUE7TUFBQUMsWUFBQTtJQUFBO0VBQU87SUFBQUYsUUFBQSxFQUFBakIsWUFBQTtJQUFBa0IsVUFBQTtJQUFBQyxZQUFBO0VBQUE7QUFBRTtBQUFBLElBQUFMLEVBQUEsRUFBQUYsR0FBQTtBQUFBUSxZQUFBLENBQUFOLEVBQUE7QUFBQU0sWUFBQSxDQUFBUixHQUFBIiwibmFtZXMiOlsic2VvIiwiaW1hZ2VzIiwiSGVybyIsIlBvcHVsYXJTd2FwcyIsIkNhdGVnb3JpZXMiLCJIb3dJdFdvcmtzIiwiQ29va2luZ1RpcHMiLCJUb3BNZWFscyIsIlJlY2VudHMiLCJfanN4RmlsZU5hbWUiLCJqc3hERVYiLCJfanN4REVWIiwibWV0YSIsIm1hdGNoZXMiLCJsb2NhdGlvbiIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJpbWFnZSIsImhlcm8iLCJqc29uTGQiLCJuYW1lIiwiX2MyIiwiX1VOU0FGRV93aXRoQ29tcG9uZW50UHJvcHMiLCJfYyIsIkhvbWUiLCJjaGlsZHJlbiIsImZpbGVOYW1lIiwibGluZU51bWJlciIsImNvbHVtbk51bWJlciIsIiRSZWZyZXNoUmVnJCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJob21lLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IFJvdXRlIH0gZnJvbSAnLi8rdHlwZXMvaG9tZSc7XG5pbXBvcnQgeyBzZW8gfSBmcm9tICdAL2xpYi9zZW8nO1xuaW1wb3J0IHsgaW1hZ2VzIH0gZnJvbSAnQC9kYXRhL2luZ3JlZGllbnRzJztcbmltcG9ydCB7IEhlcm8gfSBmcm9tICdAL2NvbXBvbmVudHMvaG9tZS9oZXJvJztcbmltcG9ydCB7IFBvcHVsYXJTd2FwcyB9IGZyb20gJ0AvY29tcG9uZW50cy9ob21lL3BvcHVsYXItc3dhcHMnO1xuaW1wb3J0IHsgQ2F0ZWdvcmllcyB9IGZyb20gJ0AvY29tcG9uZW50cy9ob21lL2NhdGVnb3JpZXMnO1xuaW1wb3J0IHsgSG93SXRXb3JrcyB9IGZyb20gJ0AvY29tcG9uZW50cy9ob21lL2hvdy1pdC13b3Jrcyc7XG5pbXBvcnQgeyBDb29raW5nVGlwcyB9IGZyb20gJ0AvY29tcG9uZW50cy9ob21lL2Nvb2tpbmctdGlwcyc7XG5pbXBvcnQgeyBUb3BNZWFscyB9IGZyb20gJ0AvY29tcG9uZW50cy9ob21lL3RvcC1tZWFscyc7XG5pbXBvcnQgeyBSZWNlbnRzIH0gZnJvbSAnQC9jb21wb25lbnRzL2hvbWUvcmVjZW50cyc7XG5leHBvcnQgZnVuY3Rpb24gbWV0YSh7bWF0Y2hlcyxsb2NhdGlvbn06Um91dGUuTWV0YUFyZ3Mpe3JldHVybiBzZW8oe21hdGNoZXMsbG9jYXRpb259LHt0aXRsZTonQ29vayBXaXRoIE1lIHwgU21hcnQgSW5ncmVkaWVudCBTdWJzdGl0dXRpb25zJyxkZXNjcmlwdGlvbjonTWlzc2luZyBhbiBpbmdyZWRpZW50PyBGaW5kIGEgc3dhcCB0aGF0IHdvcmtzLCB0aGUgYW1vdW50IHRvIHVzZSwgYW5kIGFuIGhvbmVzdCBub3RlIG9uIHdoZW4gaXQgZmFpbHMuJyxpbWFnZTppbWFnZXMuaGVybyxqc29uTGQ6W3snQGNvbnRleHQnOidodHRwczovL3NjaGVtYS5vcmcnLCdAdHlwZSc6J1dlYlNpdGUnLG5hbWU6J0Nvb2sgV2l0aCBNZSd9LHsnQGNvbnRleHQnOidodHRwczovL3NjaGVtYS5vcmcnLCdAdHlwZSc6J09yZ2FuaXphdGlvbicsbmFtZTonQ29vayBXaXRoIE1lJyxkZXNjcmlwdGlvbjonUHJhY3RpY2FsIGluZ3JlZGllbnQgc3Vic3RpdHV0aW9uIGd1aWRhbmNlIGZvciBldmVyeWRheSBraXRjaGVucy4nfV19KTt9XG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBIb21lKCl7cmV0dXJuIDxtYWluPjxIZXJvLz48UmVjZW50cy8+PFBvcHVsYXJTd2Fwcy8+PFRvcE1lYWxzLz48Q2F0ZWdvcmllcy8+PEhvd0l0V29ya3MvPjxDb29raW5nVGlwcy8+PC9tYWluPjt9XG4iXSwiZmlsZSI6Ii93b3Jrc3BhY2UvY3dtL3dlYi9zcmMvcm91dGVzL2hvbWUudHN4In0=