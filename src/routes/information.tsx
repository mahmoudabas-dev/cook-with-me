import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/routes/information.tsx");const _jsxDEV = __vite__cjsImport7_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/routes/information.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { seo } from "/src/lib/seo.ts";
import { information } from "/src/data/information.ts";
import { images } from "/src/data/ingredients.ts?t=1798329924911";
import { InformationPage } from "/src/components/information-page.tsx?t=1798329609066";
var _jsxFileName = "/workspace/cwm/web/src/routes/information.tsx";
import __vite__cjsImport7_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export function meta({
  matches,
  location,
  loaderData
}) {
  const item = information[loaderData?.page || ""];
  return seo({
    matches,
    location
  }, {
    title: item ? `${item.title} | Cook With Me` : "Page not found",
    description: item?.intro || "The requested page is not available.",
    image: images.hero
  });
}
export default _c2 = _UNSAFE_withComponentProps(_c = function Information({
  loaderData
}) {
  return /* @__PURE__ */_jsxDEV(InformationPage, {
    page: loaderData.page
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 8,
    columnNumber: 79
  }, this);
});
var _c, _c2;
$RefreshReg$(_c, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c2, "%default%");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/routes/information.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "routes/information" && window.__reactRouterRouteModuleUpdates.set("routes/information", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUNBLFNBQVNBLEdBQUEsUUFBVztBQUNwQixTQUFTQyxXQUFBLFFBQW1CO0FBQzVCLFNBQVNDLE1BQUEsUUFBYztBQUN2QixTQUFTQyxlQUFBLFFBQXVCO0FBQUEsSUFBQUMsWUFBQTtBQUFBLFNBQUFDLE1BQUEsSUFBQUMsT0FBQTtBQUVoQyxPQUFPLFNBQVNDLEtBQUs7RUFBQ0MsT0FBQTtFQUFRQyxRQUFBO0VBQVNDO0FBQUEsR0FBMkI7RUFBQyxNQUFNQyxJQUFBLEdBQUtWLFdBQUEsQ0FBWVMsVUFBQSxFQUFZRSxJQUFBLElBQU07RUFBSSxPQUFPWixHQUFBLENBQUk7SUFBQ1EsT0FBQTtJQUFRQztFQUFRLEdBQUU7SUFBQ0ksS0FBQSxFQUFNRixJQUFBLEdBQUssR0FBR0EsSUFBQSxDQUFLRSxLQUFBLGlCQUFNLEdBQWlCO0lBQWlCQyxXQUFBLEVBQVlILElBQUEsRUFBTUksS0FBQSxJQUFPO0lBQXVDQyxLQUFBLEVBQU1kLE1BQUEsQ0FBT2U7RUFBSSxDQUFDO0FBQUU7QUFDOVIsZUFBQUMsR0FBQSxHQUFBQywwQkFBQSxDQUFBQyxFQUFBLFlBQXdCQyxZQUFZO0VBQUNYO0FBQUEsR0FBaUM7RUFBQyxPQUFPLGVBQUFKLE9BQUEsQ0FBQ0gsZUFBQSxFQUFEO0lBQWlCUyxJQUFBLEVBQU1GLFVBQUEsQ0FBV0U7RUFBTTtJQUFBVSxRQUFBLEVBQUFsQixZQUFBO0lBQUFtQixVQUFBO0lBQUFDLFlBQUE7RUFBQTtBQUFFO0FBQUEsSUFBQUosRUFBQSxFQUFBRixHQUFBO0FBQUFPLFlBQUEsQ0FBQUwsRUFBQTtBQUFBSyxZQUFBLENBQUFQLEdBQUEiLCJuYW1lcyI6WyJzZW8iLCJpbmZvcm1hdGlvbiIsImltYWdlcyIsIkluZm9ybWF0aW9uUGFnZSIsIl9qc3hGaWxlTmFtZSIsImpzeERFViIsIl9qc3hERVYiLCJtZXRhIiwibWF0Y2hlcyIsImxvY2F0aW9uIiwibG9hZGVyRGF0YSIsIml0ZW0iLCJwYWdlIiwidGl0bGUiLCJkZXNjcmlwdGlvbiIsImludHJvIiwiaW1hZ2UiLCJoZXJvIiwiX2MyIiwiX1VOU0FGRV93aXRoQ29tcG9uZW50UHJvcHMiLCJfYyIsIkluZm9ybWF0aW9uIiwiZmlsZU5hbWUiLCJsaW5lTnVtYmVyIiwiY29sdW1uTnVtYmVyIiwiJFJlZnJlc2hSZWckIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbImluZm9ybWF0aW9uLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IFJvdXRlIH0gZnJvbSAnLi8rdHlwZXMvaW5mb3JtYXRpb24nO1xuaW1wb3J0IHsgc2VvIH0gZnJvbSAnQC9saWIvc2VvJztcbmltcG9ydCB7IGluZm9ybWF0aW9uIH0gZnJvbSAnQC9kYXRhL2luZm9ybWF0aW9uJztcbmltcG9ydCB7IGltYWdlcyB9IGZyb20gJ0AvZGF0YS9pbmdyZWRpZW50cyc7XG5pbXBvcnQgeyBJbmZvcm1hdGlvblBhZ2UgfSBmcm9tICdAL2NvbXBvbmVudHMvaW5mb3JtYXRpb24tcGFnZSc7XG5leHBvcnQgZnVuY3Rpb24gbG9hZGVyKHtwYXJhbXN9OlJvdXRlLkxvYWRlckFyZ3Mpe2NvbnN0IHBhZ2U9cGFyYW1zLnBhZ2V8fCcnO2lmKCFpbmZvcm1hdGlvbltwYWdlXSl0aHJvdyBuZXcgUmVzcG9uc2UoJ1BhZ2Ugbm90IGZvdW5kJyx7c3RhdHVzOjQwNH0pO3JldHVybiB7cGFnZX07fVxuZXhwb3J0IGZ1bmN0aW9uIG1ldGEoe21hdGNoZXMsbG9jYXRpb24sbG9hZGVyRGF0YX06Um91dGUuTWV0YUFyZ3Mpe2NvbnN0IGl0ZW09aW5mb3JtYXRpb25bbG9hZGVyRGF0YT8ucGFnZXx8JyddO3JldHVybiBzZW8oe21hdGNoZXMsbG9jYXRpb259LHt0aXRsZTppdGVtP2Ake2l0ZW0udGl0bGV9IHwgQ29vayBXaXRoIE1lYDonUGFnZSBub3QgZm91bmQnLGRlc2NyaXB0aW9uOml0ZW0/LmludHJvfHwnVGhlIHJlcXVlc3RlZCBwYWdlIGlzIG5vdCBhdmFpbGFibGUuJyxpbWFnZTppbWFnZXMuaGVyb30pO31cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEluZm9ybWF0aW9uKHtsb2FkZXJEYXRhfTpSb3V0ZS5Db21wb25lbnRQcm9wcyl7cmV0dXJuIDxJbmZvcm1hdGlvblBhZ2UgcGFnZT17bG9hZGVyRGF0YS5wYWdlfS8+O31cbiJdLCJmaWxlIjoiL3dvcmtzcGFjZS9jd20vd2ViL3NyYy9yb3V0ZXMvaW5mb3JtYXRpb24udHN4In0=