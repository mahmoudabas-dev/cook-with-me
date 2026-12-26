import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/entry.client.tsx");import.meta.env = {"BASE_URL": "/", "DEV": true, "MODE": "development", "PROD": false, "SSR": false};const startTransition = __vite__cjsImport2_react["startTransition"]; const StrictMode = __vite__cjsImport2_react["StrictMode"]; const useEffect = __vite__cjsImport2_react["useEffect"];const hydrateRoot = __vite__cjsImport3_reactDom_client["hydrateRoot"];const _jsxDEV = __vite__cjsImport7_react_jsxDevRuntime["jsxDEV"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/entry.client.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}var _s = $RefreshSig$();
import __vite__cjsImport2_react from "/node_modules/.vite/deps/react.js?v=60ac242b";
import __vite__cjsImport3_reactDom_client from "/node_modules/.vite/deps/react-dom_client.js?v=60ac242b";
import { isRouteErrorResponse } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { HydratedRouter } from "/node_modules/.vite/deps/react-router_dom.js?v=60ac242b";
import { isHydrationError, reportHydrationError } from "/@id/__x00__virtual:horizons-runtime";
var _jsxFileName = "/workspace/cwm/web/src/entry.client.tsx";
import __vite__cjsImport7_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
function onRecoverableError(error, errorInfo) {
  try {
    if (isHydrationError(error)) {
      reportHydrationError({
        error,
        componentStack: errorInfo?.componentStack
      });
      return;
    }
  } catch {
    reportError(error);
    return;
  }
  reportError(error);
}
// The root boundary renders nothing in the preview, so the session journal reports the error to the editor,
// which shows a toast. A 4xx response renders its own message.
function onRouteError(error) {
  if (import.meta.env.DEV && !(isRouteErrorResponse(error) && error.status < 500)) {
    window.dispatchEvent(new Event("horizons:route-error"));
  }
}
// `onError` hears only errors raised after hydration, so a page the server rendered with an error reports here.
// It wraps the router instead of sitting beside it: a root sibling would shift every `useId` from the server's.
function ReportServerRouteErrors({
  children
}) {
  _s();
  useEffect(() => {
    const {
      __reactRouterDataRouter: router
    } = window;
    Object.values(router?.state.errors ?? {}).forEach(onRouteError);
  }, []);
  return children;
}
_s(ReportServerRouteErrors, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ReportServerRouteErrors;
startTransition(() => {
  hydrateRoot(document, /* @__PURE__ */_jsxDEV(ReportServerRouteErrors, {
    children: /* @__PURE__ */_jsxDEV(StrictMode, {
      children: /* @__PURE__ */_jsxDEV(HydratedRouter, {
        onError: onRouteError
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 48,
        columnNumber: 5
      }, this)
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 47,
      columnNumber: 4
    }, this)
  }, void 0, false, {
    fileName: _jsxFileName,
    lineNumber: 46,
    columnNumber: 3
  }, this), {
    onRecoverableError
  });
});
var _c;
$RefreshReg$(_c, "ReportServerRouteErrors");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/entry.client.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      undefined && window.__reactRouterRouteModuleUpdates.set(undefined, nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, []);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IjtBQUFBLFNBQXlCQSxlQUFBLEVBQWlCQyxVQUFBLEVBQVlDLFNBQUEsUUFBaUI7QUFDdkUsU0FBU0MsV0FBQSxRQUFtQjtBQUM1QixTQUFTQyxvQkFBQSxRQUE0QjtBQUNyQyxTQUFTQyxjQUFBLFFBQXNCO0FBQy9CLFNBQVNDLGdCQUFBLEVBQWtCQyxvQkFBQSxRQUE0QjtBQUFBLElBQUFDLFlBQUE7QUFBQSxTQUFBQyxNQUFBLElBQUFDLE9BQUE7QUFFdkQsU0FBU0MsbUJBQW1CQyxLQUFBLEVBQWdCQyxTQUFBLEVBQXdDO0VBQ25GLElBQUk7SUFDSCxJQUFJUCxnQkFBQSxDQUFpQk0sS0FBSyxHQUFHO01BQzVCTCxvQkFBQSxDQUFxQjtRQUFFSyxLQUFBO1FBQU9FLGNBQUEsRUFBZ0JELFNBQUEsRUFBV0M7TUFBZSxDQUFDO01BRXpFO0lBQ0Q7RUFDRCxRQUFRO0lBQ1BDLFdBQUEsQ0FBWUgsS0FBSztJQUVqQjtFQUNEO0VBRUFHLFdBQUEsQ0FBWUgsS0FBSztBQUNsQjtBQUFBO0FBQUE7QUFJQSxTQUFTSSxhQUFhSixLQUFBLEVBQWdCO0VBQ3JDLElBQUlLLE1BQUEsQ0FBQUMsSUFBQSxDQUFZQyxHQUFBLENBQUlDLEdBQUEsSUFBTyxFQUFFaEIsb0JBQUEsQ0FBcUJRLEtBQUssS0FBS0EsS0FBQSxDQUFNUyxNQUFBLEdBQVMsTUFBTTtJQUNoRkMsTUFBQSxDQUFPQyxhQUFBLENBQWMsSUFBSUMsS0FBQSxDQUFNLHNCQUFzQixDQUFDO0VBQ3ZEO0FBQ0Q7QUFBQTtBQUFBO0FBSUEsU0FBU0Msd0JBQXdCO0VBQUVDO0FBQUEsR0FBcUM7RUFBQUMsRUFBQTtFQUN2RXpCLFNBQUEsT0FBZ0I7SUFDZixNQUFNO01BQUUwQix1QkFBQSxFQUF5QkM7SUFBQSxJQUFXUCxNQUFBO0lBRTVDUSxNQUFBLENBQU9DLE1BQUEsQ0FBT0YsTUFBQSxFQUFRRyxLQUFBLENBQU1DLE1BQUEsSUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDQyxPQUFBLENBQVFsQixZQUFZO0VBQy9ELEdBQUcsRUFBRTtFQUVMLE9BQU9VLFFBQUE7QUFDUjtBQUFBQyxFQUFBLENBUlNGLHVCQUFBO0FBQUFVLEVBQUEsR0FBQVYsdUJBQUE7QUFVVHpCLGVBQUEsT0FBc0I7RUFDckJHLFdBQUEsQ0FDQ2lDLFFBQUEsRUFDQSxlQUFBMUIsT0FBQSxDQUFDZSx1QkFBQSxFQUFEO0lBQUFDLFFBQUEsRUFDQyxlQUFBaEIsT0FBQSxDQUFDVCxVQUFBLEVBQUQ7TUFBQXlCLFFBQUEsRUFDQyxlQUFBaEIsT0FBQSxDQUFDTCxjQUFBLEVBQUQ7UUFBZ0JnQyxPQUFBLEVBQVNyQjtNQUFlO1FBQUFzQixRQUFBLEVBQUE5QixZQUFBO1FBQUErQixVQUFBO1FBQUFDLFlBQUE7O0lBQzdCO01BQUFGLFFBQUEsRUFBQTlCLFlBQUE7TUFBQStCLFVBQUE7TUFBQUMsWUFBQTs7RUFDWTtJQUFBRixRQUFBLEVBQUE5QixZQUFBO0lBQUErQixVQUFBO0lBQUFDLFlBQUE7WUFDekI7SUFBRTdCO0VBQW1CLENBQ3RCO0FBQ0QsQ0FBQztBQUFBLElBQUF3QixFQUFBO0FBQUFNLFlBQUEsQ0FBQU4sRUFBQSIsIm5hbWVzIjpbInN0YXJ0VHJhbnNpdGlvbiIsIlN0cmljdE1vZGUiLCJ1c2VFZmZlY3QiLCJoeWRyYXRlUm9vdCIsImlzUm91dGVFcnJvclJlc3BvbnNlIiwiSHlkcmF0ZWRSb3V0ZXIiLCJpc0h5ZHJhdGlvbkVycm9yIiwicmVwb3J0SHlkcmF0aW9uRXJyb3IiLCJfanN4RmlsZU5hbWUiLCJqc3hERVYiLCJfanN4REVWIiwib25SZWNvdmVyYWJsZUVycm9yIiwiZXJyb3IiLCJlcnJvckluZm8iLCJjb21wb25lbnRTdGFjayIsInJlcG9ydEVycm9yIiwib25Sb3V0ZUVycm9yIiwiaW1wb3J0IiwibWV0YSIsImVudiIsIkRFViIsInN0YXR1cyIsIndpbmRvdyIsImRpc3BhdGNoRXZlbnQiLCJFdmVudCIsIlJlcG9ydFNlcnZlclJvdXRlRXJyb3JzIiwiY2hpbGRyZW4iLCJfcyIsIl9fcmVhY3RSb3V0ZXJEYXRhUm91dGVyIiwicm91dGVyIiwiT2JqZWN0IiwidmFsdWVzIiwic3RhdGUiLCJlcnJvcnMiLCJmb3JFYWNoIiwiX2MiLCJkb2N1bWVudCIsIm9uRXJyb3IiLCJmaWxlTmFtZSIsImxpbmVOdW1iZXIiLCJjb2x1bW5OdW1iZXIiLCIkUmVmcmVzaFJlZyQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiZW50cnkuY2xpZW50LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyB0eXBlIFJlYWN0Tm9kZSwgc3RhcnRUcmFuc2l0aW9uLCBTdHJpY3RNb2RlLCB1c2VFZmZlY3QgfSBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBoeWRyYXRlUm9vdCB9IGZyb20gJ3JlYWN0LWRvbS9jbGllbnQnO1xuaW1wb3J0IHsgaXNSb3V0ZUVycm9yUmVzcG9uc2UgfSBmcm9tICdyZWFjdC1yb3V0ZXInO1xuaW1wb3J0IHsgSHlkcmF0ZWRSb3V0ZXIgfSBmcm9tICdyZWFjdC1yb3V0ZXIvZG9tJztcbmltcG9ydCB7IGlzSHlkcmF0aW9uRXJyb3IsIHJlcG9ydEh5ZHJhdGlvbkVycm9yIH0gZnJvbSAndmlydHVhbDpob3Jpem9ucy1ydW50aW1lJztcblxuZnVuY3Rpb24gb25SZWNvdmVyYWJsZUVycm9yKGVycm9yOiB1bmtub3duLCBlcnJvckluZm86IHsgY29tcG9uZW50U3RhY2s/OiBzdHJpbmcgfSkge1xuXHR0cnkge1xuXHRcdGlmIChpc0h5ZHJhdGlvbkVycm9yKGVycm9yKSkge1xuXHRcdFx0cmVwb3J0SHlkcmF0aW9uRXJyb3IoeyBlcnJvciwgY29tcG9uZW50U3RhY2s6IGVycm9ySW5mbz8uY29tcG9uZW50U3RhY2sgfSk7XG5cblx0XHRcdHJldHVybjtcblx0XHR9XG5cdH0gY2F0Y2gge1xuXHRcdHJlcG9ydEVycm9yKGVycm9yKTtcblxuXHRcdHJldHVybjtcblx0fVxuXG5cdHJlcG9ydEVycm9yKGVycm9yKTtcbn1cblxuLy8gVGhlIHJvb3QgYm91bmRhcnkgcmVuZGVycyBub3RoaW5nIGluIHRoZSBwcmV2aWV3LCBzbyB0aGUgc2Vzc2lvbiBqb3VybmFsIHJlcG9ydHMgdGhlIGVycm9yIHRvIHRoZSBlZGl0b3IsXG4vLyB3aGljaCBzaG93cyBhIHRvYXN0LiBBIDR4eCByZXNwb25zZSByZW5kZXJzIGl0cyBvd24gbWVzc2FnZS5cbmZ1bmN0aW9uIG9uUm91dGVFcnJvcihlcnJvcjogdW5rbm93bikge1xuXHRpZiAoaW1wb3J0Lm1ldGEuZW52LkRFViAmJiAhKGlzUm91dGVFcnJvclJlc3BvbnNlKGVycm9yKSAmJiBlcnJvci5zdGF0dXMgPCA1MDApKSB7XG5cdFx0d2luZG93LmRpc3BhdGNoRXZlbnQobmV3IEV2ZW50KCdob3Jpem9uczpyb3V0ZS1lcnJvcicpKTtcblx0fVxufVxuXG4vLyBgb25FcnJvcmAgaGVhcnMgb25seSBlcnJvcnMgcmFpc2VkIGFmdGVyIGh5ZHJhdGlvbiwgc28gYSBwYWdlIHRoZSBzZXJ2ZXIgcmVuZGVyZWQgd2l0aCBhbiBlcnJvciByZXBvcnRzIGhlcmUuXG4vLyBJdCB3cmFwcyB0aGUgcm91dGVyIGluc3RlYWQgb2Ygc2l0dGluZyBiZXNpZGUgaXQ6IGEgcm9vdCBzaWJsaW5nIHdvdWxkIHNoaWZ0IGV2ZXJ5IGB1c2VJZGAgZnJvbSB0aGUgc2VydmVyJ3MuXG5mdW5jdGlvbiBSZXBvcnRTZXJ2ZXJSb3V0ZUVycm9ycyh7IGNoaWxkcmVuIH06IHsgY2hpbGRyZW46IFJlYWN0Tm9kZSB9KSB7XG5cdHVzZUVmZmVjdCgoKSA9PiB7XG5cdFx0Y29uc3QgeyBfX3JlYWN0Um91dGVyRGF0YVJvdXRlcjogcm91dGVyIH0gPSB3aW5kb3cgYXMgV2luZG93ICYgeyBfX3JlYWN0Um91dGVyRGF0YVJvdXRlcj86IHsgc3RhdGU6IHsgZXJyb3JzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGwgfSB9IH07XG5cblx0XHRPYmplY3QudmFsdWVzKHJvdXRlcj8uc3RhdGUuZXJyb3JzID8/IHt9KS5mb3JFYWNoKG9uUm91dGVFcnJvcik7XG5cdH0sIFtdKTtcblxuXHRyZXR1cm4gY2hpbGRyZW47XG59XG5cbnN0YXJ0VHJhbnNpdGlvbigoKSA9PiB7XG5cdGh5ZHJhdGVSb290KFxuXHRcdGRvY3VtZW50LFxuXHRcdDxSZXBvcnRTZXJ2ZXJSb3V0ZUVycm9ycz5cblx0XHRcdDxTdHJpY3RNb2RlPlxuXHRcdFx0XHQ8SHlkcmF0ZWRSb3V0ZXIgb25FcnJvcj17b25Sb3V0ZUVycm9yfSAvPlxuXHRcdFx0PC9TdHJpY3RNb2RlPlxuXHRcdDwvUmVwb3J0U2VydmVyUm91dGVFcnJvcnM+LFxuXHRcdHsgb25SZWNvdmVyYWJsZUVycm9yIH0sXG5cdCk7XG59KTtcbiJdLCJmaWxlIjoiL3dvcmtzcGFjZS9jd20vd2ViL3NyYy9lbnRyeS5jbGllbnQudHN4In0=