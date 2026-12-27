import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/root.tsx");import.meta.env = {"BASE_URL": "/", "DEV": true, "MODE": "development", "PROD": false, "SSR": false};const _jsxDEV = __vite__cjsImport10_react_jsxDevRuntime["jsxDEV"]; const _Fragment = __vite__cjsImport10_react_jsxDevRuntime["Fragment"];import RefreshRuntime from "/@id/__x00__virtual:react-router/hmr-runtime";const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;let $RefreshReg$ = () => {};function $RefreshSig$() {  const createSignature = $RefreshSig$.createSignature;  return createSignature ? createSignature() : (type) => type;}if (import.meta.hot && !inWebWorker) {  if (!window.__vite_plugin_react_preamble_installed__) {    throw new Error(      "React Router Vite plugin can't detect preamble. Something is wrong."    );  }  $RefreshReg$ = (type, id) => {    RefreshRuntime.register(type, "/workspace/cwm/web/src/root.tsx" + " " + id)  };  $RefreshSig$.createSignature = RefreshRuntime.createSignatureFunctionForTransform;}var _s = $RefreshSig$();
import { UNSAFE_withComponentProps as _UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps as _UNSAFE_withErrorBoundaryProps } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration, useRouteLoaderData } from "/node_modules/.vite/deps/react-router.js?v=60ac242b";
import stylesheet from "/src/index.css?t=1798329924911&url";
import { HorizonsPreviewScripts } from "/src/horizons-preview-scripts.tsx";
import { RegionProvider, SiteHeader } from "/src/components/site-header.tsx";
import { CookieBanner } from "/src/components/cookie-banner.tsx";
import { googleTagScript } from "/src/lib/analytics.ts";
import { SiteFooter } from "/src/components/site-footer.tsx";
var _jsxFileName = "/workspace/cwm/web/src/root.tsx";
import __vite__cjsImport10_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=60ac242b";
export const links = () => [{
  rel: "stylesheet",
  href: stylesheet,
  precedence: "default"
}, {
  rel: "icon",
  href: "/favicon.png",
  type: "image/png"
}, {
  rel: "preconnect",
  href: "https://fonts.googleapis.com"
}, {
  rel: "preconnect",
  href: "https://fonts.gstatic.com",
  crossOrigin: "anonymous"
}, {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Nunito+Sans:wght@400;500;600;700;800&display=swap"
}];
/**
* Publishes the site's public origin, which `seo()` reads to build canonical and
* `og:url` tags, and advertises the sitemap to crawlers that read response
* headers rather than HTML.
*
* A `meta` export can only reach server data through `matches`, and the `headers`
* export cannot see loader data at all, so both have to travel this way.
*/

/**
* A page route that exports `headers` replaces this one, so merge `parentHeaders`
* there rather than returning only that route's own headers.
*/

export function Layout({
  children
}) {
  _s();
  const gaId = useRouteLoaderData("root")?.gaId ?? "";
  return /* @__PURE__ */_jsxDEV("html", {
    lang: "en",
    suppressHydrationWarning: true,
    children: [/* @__PURE__ */_jsxDEV("head", {
      children: [/* @__PURE__ */_jsxDEV("meta", {
        charSet: "utf-8"
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 77,
        columnNumber: 5
      }, this), /* @__PURE__ */_jsxDEV("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 78,
        columnNumber: 5
      }, this), /* @__PURE__ */_jsxDEV(Meta, {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 79,
        columnNumber: 5
      }, this), /* @__PURE__ */_jsxDEV(Links, {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 80,
        columnNumber: 5
      }, this), gaId && /* @__PURE__ */_jsxDEV(_Fragment, {
        children: [/* @__PURE__ */_jsxDEV("script", {
          async: true,
          src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 82,
          columnNumber: 7
        }, this), /* @__PURE__ */_jsxDEV("script", {
          dangerouslySetInnerHTML: {
            __html: googleTagScript(gaId)
          }
        }, void 0, false, {
          fileName: _jsxFileName,
          lineNumber: 83,
          columnNumber: 7
        }, this)]
      }, void 0, true, {
        fileName: _jsxFileName,
        lineNumber: 81,
        columnNumber: 14
      }, this), /* @__PURE__ */_jsxDEV(HorizonsPreviewScripts, {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 87,
        columnNumber: 5
      }, this)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 76,
      columnNumber: 4
    }, this), /* @__PURE__ */_jsxDEV("body", {
      suppressHydrationWarning: true,
      children: [/* @__PURE__ */_jsxDEV("div", {
        id: "root",
        children
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 90,
        columnNumber: 5
      }, this), /* @__PURE__ */_jsxDEV(ScrollRestoration, {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 91,
        columnNumber: 5
      }, this), /* @__PURE__ */_jsxDEV(Scripts, {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 92,
        columnNumber: 5
      }, this)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 89,
      columnNumber: 4
    }, this)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 75,
    columnNumber: 5
  }, this);
}
_s(Layout, "HP+Y84T8RxtBxKrBpCtBHZ7kTOE=", false, function () {
  return [useRouteLoaderData];
});
_c = Layout;
export default _c3 = _UNSAFE_withComponentProps(_c2 = function App() {
  return /* @__PURE__ */_jsxDEV(RegionProvider, {
    children: [/* @__PURE__ */_jsxDEV("a", {
      href: "#main-content",
      className: "skip-link",
      "data-edit-id": "cwm/web/src/root.tsx:94:25",
      "data-edit-url-attr": "href",
      children: "Skip to content"
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 98,
      columnNumber: 26
    }, this), /* @__PURE__ */_jsxDEV(SiteHeader, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 98,
      columnNumber: 159
    }, this), /* @__PURE__ */_jsxDEV("div", {
      id: "main-content",
      children: /* @__PURE__ */_jsxDEV(Outlet, {}, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 98,
        columnNumber: 196
      }, this)
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 98,
      columnNumber: 173
    }, this), /* @__PURE__ */_jsxDEV(SiteFooter, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 98,
      columnNumber: 212
    }, this), /* @__PURE__ */_jsxDEV(CookieBanner, {}, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 98,
      columnNumber: 226
    }, this)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 98,
    columnNumber: 10
  }, this);
});
export const ErrorBoundary = _UNSAFE_withErrorBoundaryProps(_c4 = function ErrorBoundary({
  error
}) {
  const isClientErrorResponse = isRouteErrorResponse(error) && error.status < 500;
  if (import.meta.env.DEV && !isClientErrorResponse) {
    return null;
  }
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "Page not found" : "Something went wrong";
    details = error.status === 404 ? "The page you asked for is not here. It may have moved, or the link may be mistyped." : error.statusText || details;
  }
  return /* @__PURE__ */_jsxDEV("main", {
    className: "section information-page",
    children: [/* @__PURE__ */_jsxDEV("span", {
      className: "eyebrow",
      "data-edit-id": "cwm/web/src/root.tsx:116:4",
      children: "COOK WITH ME"
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 114,
      columnNumber: 4
    }, this), /* @__PURE__ */_jsxDEV("h1", {
      "data-edit-assisted-id": "cwm/web/src/root.tsx:117:4",
      children: message
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 115,
      columnNumber: 4
    }, this), /* @__PURE__ */_jsxDEV("p", {
      "data-edit-assisted-id": "cwm/web/src/root.tsx:118:4",
      children: details
    }, void 0, false, {
      fileName: _jsxFileName,
      lineNumber: 116,
      columnNumber: 4
    }, this), /* @__PURE__ */_jsxDEV("div", {
      className: "empty-state-actions",
      style: {
        justifyContent: "flex-start"
      },
      children: [/* @__PURE__ */_jsxDEV(Link, {
        className: "button",
        to: "/ingredients",
        "data-edit-id": "cwm/web/src/root.tsx:120:5",
        "data-edit-url-attr": "to",
        children: "Find an ingredient swap"
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 120,
        columnNumber: 5
      }, this), /* @__PURE__ */_jsxDEV(Link, {
        className: "text-link",
        to: "/meals",
        "data-edit-id": "cwm/web/src/root.tsx:121:5",
        "data-edit-url-attr": "to",
        children: "Browse all meals"
      }, void 0, false, {
        fileName: _jsxFileName,
        lineNumber: 121,
        columnNumber: 5
      }, this)]
    }, void 0, true, {
      fileName: _jsxFileName,
      lineNumber: 117,
      columnNumber: 4
    }, this)]
  }, void 0, true, {
    fileName: _jsxFileName,
    lineNumber: 113,
    columnNumber: 10
  }, this);
});
_c5 = ErrorBoundary;
var _c, _c2, _c3, _c4, _c5;
$RefreshReg$(_c, "Layout");
$RefreshReg$(_c2, "%default%$_UNSAFE_withComponentProps");
$RefreshReg$(_c3, "%default%");
$RefreshReg$(_c4, "ErrorBoundary$_UNSAFE_withErrorBoundaryProps");
$RefreshReg$(_c5, "ErrorBoundary");
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("/workspace/cwm/web/src/root.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      "root" && window.__reactRouterRouteModuleUpdates.set("root", nextExports);
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports, ["clientAction","clientLoader","clientMiddleware","handle","meta","links","shouldRevalidate"]);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
//# sourceMappingURL=data:application/json;base64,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QUFBO01BQUFDLFlBQUE7SUFBQSxVQUNmLGVBQUFsQixPQUFBLENBQUMsT0FBRDtNQUFLOEIsU0FBQSxFQUFVO01BQXNCYSxLQUFBLEVBQU87UUFBRUMsZ0JBQWdCO01BQWE7Z0JBQTNFLENBQ0MsZUFBQTVDLE9BQUEsQ0FBQ2hCLElBQUEsRUFBRDtRQUFNOEMsU0FBQSxFQUFVO1FBQVNlLEVBQUEsRUFBRztRQUFjO1FBQUE7a0JBQUM7TUFBNkI7UUFBQTdCLFFBQUEsRUFBQWxCLFlBQUE7UUFBQW1CLFVBQUE7UUFBQUMsWUFBQTtnQkFDeEUsZUFBQWxCLE9BQUEsQ0FBQ2hCLElBQUEsRUFBRDtRQUFNOEMsU0FBQSxFQUFVO1FBQVllLEVBQUEsRUFBRztRQUFRO1FBQUE7a0JBQUM7TUFBc0I7UUFBQTdCLFFBQUEsRUFBQWxCLFlBQUE7UUFBQW1CLFVBQUE7UUFBQUMsWUFBQTtjQUMxRDtJQUFBO01BQUFGLFFBQUEsRUFBQWxCLFlBQUE7TUFBQW1CLFVBQUE7TUFBQUMsWUFBQTtJQUFBO0VBQ0E7SUFBQUYsUUFBQSxFQUFBbEIsWUFBQTtJQUFBbUIsVUFBQTtJQUFBQyxZQUFBO0VBQUE7QUFFUjtBQUFBNEIsR0FBQSxHQTVCQWYsYUFBQTtBQUFBLElBQUFnQixFQUFBLEVBQUFuQixHQUFBLEVBQUFGLEdBQUEsRUFBQU8sR0FBQSxFQUFBYSxHQUFBO0FBQUFFLFlBQUEsQ0FBQUQsRUFBQTtBQUFBQyxZQUFBLENBQUFwQixHQUFBO0FBQUFvQixZQUFBLENBQUF0QixHQUFBO0FBQUFzQixZQUFBLENBQUFmLEdBQUE7QUFBQWUsWUFBQSxDQUFBRixHQUFBIiwibmFtZXMiOlsiaXNSb3V0ZUVycm9yUmVzcG9uc2UiLCJMaW5rIiwiTGlua3MiLCJNZXRhIiwiT3V0bGV0IiwiU2NyaXB0cyIsIlNjcm9sbFJlc3RvcmF0aW9uIiwidXNlUm91dGVMb2FkZXJEYXRhIiwic3R5bGVzaGVldCIsIkhvcml6b25zUHJldmlld1NjcmlwdHMiLCJSZWdpb25Qcm92aWRlciIsIlNpdGVIZWFkZXIiLCJDb29raWVCYW5uZXIiLCJnb29nbGVUYWdTY3JpcHQiLCJTaXRlRm9vdGVyIiwiX2pzeEZpbGVOYW1lIiwianN4REVWIiwiX2pzeERFViIsIkZyYWdtZW50IiwiX0ZyYWdtZW50IiwibGlua3MiLCJyZWwiLCJocmVmIiwicHJlY2VkZW5jZSIsInR5cGUiLCJjcm9zc09yaWdpbiIsIkxheW91dCIsImNoaWxkcmVuIiwiX3MiLCJnYUlkIiwibGFuZyIsInN1cHByZXNzSHlkcmF0aW9uV2FybmluZyIsImNoYXJTZXQiLCJmaWxlTmFtZSIsImxpbmVOdW1iZXIiLCJjb2x1bW5OdW1iZXIiLCJuYW1lIiwiY29udGVudCIsImFzeW5jIiwic3JjIiwiZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUwiLCJfX2h0bWwiLCJpZCIsIl9jMyIsIl9VTlNBRkVfd2l0aENvbXBvbmVudFByb3BzIiwiX2MyIiwiQXBwIiwiY2xhc3NOYW1lIiwiRXJyb3JCb3VuZGFyeSIsIl9VTlNBRkVfd2l0aEVycm9yQm91bmRhcnlQcm9wcyIsIl9jNCIsImVycm9yIiwiaXNDbGllbnRFcnJvclJlc3BvbnNlIiwic3RhdHVzIiwiaW1wb3J0IiwiZW52IiwiREVWIiwibWVzc2FnZSIsImRldGFpbHMiLCJzdGF0dXNUZXh0Iiwic3R5bGUiLCJqdXN0aWZ5Q29udGVudCIsInRvIiwiX2M1IiwiX2MiLCIkUmVmcmVzaFJlZyQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsicm9vdC50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcblx0ZGF0YSxcblx0aXNSb3V0ZUVycm9yUmVzcG9uc2UsXG5cdExpbmssXG5cdExpbmtzLFxuXHRNZXRhLFxuXHRPdXRsZXQsXG5cdFNjcmlwdHMsXG5cdFNjcm9sbFJlc3RvcmF0aW9uLFxuXHR1c2VSb3V0ZUxvYWRlckRhdGEsXG59IGZyb20gJ3JlYWN0LXJvdXRlcic7XG5pbXBvcnQgdHlwZSB7IFJvdXRlIH0gZnJvbSAnLi8rdHlwZXMvcm9vdCc7XG5pbXBvcnQgc3R5bGVzaGVldCBmcm9tICdAL2luZGV4LmNzcz91cmwnO1xuaW1wb3J0IHsgc2l0ZU9yaWdpbiB9IGZyb20gJ0AvbGliL3NpdGUtb3JpZ2luLnNlcnZlcic7XG5pbXBvcnQgeyBIb3Jpem9uc1ByZXZpZXdTY3JpcHRzIH0gZnJvbSAnLi9ob3Jpem9ucy1wcmV2aWV3LXNjcmlwdHMnO1xuaW1wb3J0IHsgUmVnaW9uUHJvdmlkZXIsIFNpdGVIZWFkZXIgfSBmcm9tICdAL2NvbXBvbmVudHMvc2l0ZS1oZWFkZXInO1xuaW1wb3J0IHsgQ29va2llQmFubmVyIH0gZnJvbSAnQC9jb21wb25lbnRzL2Nvb2tpZS1iYW5uZXInO1xuaW1wb3J0IHsgZ29vZ2xlVGFnU2NyaXB0IH0gZnJvbSAnQC9saWIvYW5hbHl0aWNzJztcbmltcG9ydCB7IFNpdGVGb290ZXIgfSBmcm9tICdAL2NvbXBvbmVudHMvc2l0ZS1mb290ZXInO1xuXG5leHBvcnQgY29uc3QgbGlua3M6IFJvdXRlLkxpbmtzRnVuY3Rpb24gPSAoKSA9PiBbXG5cdHsgcmVsOiAnc3R5bGVzaGVldCcsIGhyZWY6IHN0eWxlc2hlZXQsIHByZWNlZGVuY2U6ICdkZWZhdWx0JyB9LFxuXHR7IHJlbDogJ2ljb24nLCBocmVmOiAnL2Zhdmljb24ucG5nJywgdHlwZTogJ2ltYWdlL3BuZycgfSxcblx0eyByZWw6ICdwcmVjb25uZWN0JywgaHJlZjogJ2h0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20nIH0sXG5cdHtcblx0XHRyZWw6ICdwcmVjb25uZWN0Jyxcblx0XHRocmVmOiAnaHR0cHM6Ly9mb250cy5nc3RhdGljLmNvbScsXG5cdFx0Y3Jvc3NPcmlnaW46ICdhbm9ueW1vdXMnLFxuXHR9LFxuXHR7XG5cdFx0cmVsOiAnc3R5bGVzaGVldCcsXG5cdFx0aHJlZjogJ2h0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20vY3NzMj9mYW1pbHk9QmFybG93K0NvbmRlbnNlZDp3Z2h0QDUwMDs2MDA7NzAwJmZhbWlseT1OdW5pdG8rU2Fuczp3Z2h0QDQwMDs1MDA7NjAwOzcwMDs4MDAmZGlzcGxheT1zd2FwJyxcblx0fSxcbl07XG5cbi8qKlxuICogUHVibGlzaGVzIHRoZSBzaXRlJ3MgcHVibGljIG9yaWdpbiwgd2hpY2ggYHNlbygpYCByZWFkcyB0byBidWlsZCBjYW5vbmljYWwgYW5kXG4gKiBgb2c6dXJsYCB0YWdzLCBhbmQgYWR2ZXJ0aXNlcyB0aGUgc2l0ZW1hcCB0byBjcmF3bGVycyB0aGF0IHJlYWQgcmVzcG9uc2VcbiAqIGhlYWRlcnMgcmF0aGVyIHRoYW4gSFRNTC5cbiAqXG4gKiBBIGBtZXRhYCBleHBvcnQgY2FuIG9ubHkgcmVhY2ggc2VydmVyIGRhdGEgdGhyb3VnaCBgbWF0Y2hlc2AsIGFuZCB0aGUgYGhlYWRlcnNgXG4gKiBleHBvcnQgY2Fubm90IHNlZSBsb2FkZXIgZGF0YSBhdCBhbGwsIHNvIGJvdGggaGF2ZSB0byB0cmF2ZWwgdGhpcyB3YXkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBsb2FkZXIoeyByZXF1ZXN0IH06IFJvdXRlLkxvYWRlckFyZ3MpIHtcblx0Y29uc3Qgb3JpZ2luID0gc2l0ZU9yaWdpbihyZXF1ZXN0KTtcblx0Ly8gUHJlc2VudCBvbmx5IHdoZW4gdGhlIGRlcGxveW1lbnQgaGFzIGEgbWVhc3VyZW1lbnQgSUQsIHNvIHRoZSB0YWcgaXMgZGFya1xuXHQvLyB1bnRpbCB0aGUgSUQgYXJyaXZlcyBhbmQgbm90aGluZyBjaGFuZ2VzIG9uIHRoZSBsaXZlIHNpdGUgYmVmb3JlIHRoZW4uXG5cdGNvbnN0IGdhSWQgPSBwcm9jZXNzLmVudi5HQV9NRUFTVVJFTUVOVF9JRD8udHJpbSgpID8/ICcnO1xuXG5cdHJldHVybiBkYXRhKFxuXHRcdHsgb3JpZ2luLCBnYUlkIH0sXG5cdFx0eyBoZWFkZXJzOiB7IExpbms6IGA8JHtvcmlnaW59L3NpdGVtYXAueG1sPjsgcmVsPVwic2l0ZW1hcFwiOyB0eXBlPVwiYXBwbGljYXRpb24veG1sXCIsIDwke29yaWdpbn0vbGxtcy50eHQ+OyByZWw9XCJkZXNjcmliZWRieVwiOyB0eXBlPVwidGV4dC9wbGFpblwiYCB9IH0sXG5cdCk7XG59XG5cbi8qKlxuICogQSBwYWdlIHJvdXRlIHRoYXQgZXhwb3J0cyBgaGVhZGVyc2AgcmVwbGFjZXMgdGhpcyBvbmUsIHNvIG1lcmdlIGBwYXJlbnRIZWFkZXJzYFxuICogdGhlcmUgcmF0aGVyIHRoYW4gcmV0dXJuaW5nIG9ubHkgdGhhdCByb3V0ZSdzIG93biBoZWFkZXJzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gaGVhZGVycyh7IGxvYWRlckhlYWRlcnMgfTogUm91dGUuSGVhZGVyc0FyZ3MpIHtcblx0cmV0dXJuIGxvYWRlckhlYWRlcnM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBMYXlvdXQoeyBjaGlsZHJlbiB9OiB7IGNoaWxkcmVuOiBSZWFjdC5SZWFjdE5vZGUgfSkge1xuXHRjb25zdCBnYUlkID0gKHVzZVJvdXRlTG9hZGVyRGF0YSgncm9vdCcpIGFzIHsgZ2FJZD86IHN0cmluZyB9IHwgdW5kZWZpbmVkKT8uZ2FJZCA/PyAnJztcblxuXHRyZXR1cm4gKFxuXHRcdC8vIHN1cHByZXNzSHlkcmF0aW9uV2FybmluZyBhYnNvcmJzIGF0dHJpYnV0ZXMgaW5qZWN0ZWQgYnkgYnJvd3NlciBleHRlbnNpb25zXG5cdFx0Ly8gYW5kIHRoZW1lIHNjcmlwdHMgYmVmb3JlIGh5ZHJhdGlvbjsgYXR0cmlidXRlLW9ubHksIG9uZSBlbGVtZW50IGRlZXAuIEtlZXAgYm90aC5cblx0XHQ8aHRtbCBsYW5nPVwiZW5cIiBzdXBwcmVzc0h5ZHJhdGlvbldhcm5pbmc+XG5cdFx0XHQ8aGVhZD5cblx0XHRcdFx0PG1ldGEgY2hhclNldD1cInV0Zi04XCIgLz5cblx0XHRcdFx0PG1ldGEgbmFtZT1cInZpZXdwb3J0XCIgY29udGVudD1cIndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xXCIgLz5cblx0XHRcdFx0PE1ldGEgLz5cblx0XHRcdFx0PExpbmtzIC8+XG5cdFx0XHRcdHtnYUlkICYmIChcblx0XHRcdFx0XHQ8PlxuXHRcdFx0XHRcdFx0PHNjcmlwdCBhc3luYyBzcmM9e2BodHRwczovL3d3dy5nb29nbGV0YWdtYW5hZ2VyLmNvbS9ndGFnL2pzP2lkPSR7Z2FJZH1gfSAvPlxuXHRcdFx0XHRcdFx0PHNjcmlwdCBkYW5nZXJvdXNseVNldElubmVySFRNTD17eyBfX2h0bWw6IGdvb2dsZVRhZ1NjcmlwdChnYUlkKSB9fSAvPlxuXHRcdFx0XHRcdDwvPlxuXHRcdFx0XHQpfVxuXHRcdFx0XHQ8SG9yaXpvbnNQcmV2aWV3U2NyaXB0cyAvPlxuXHRcdFx0PC9oZWFkPlxuXHRcdFx0PGJvZHkgc3VwcHJlc3NIeWRyYXRpb25XYXJuaW5nPlxuXHRcdFx0XHQ8ZGl2IGlkPVwicm9vdFwiPntjaGlsZHJlbn08L2Rpdj5cblx0XHRcdFx0PFNjcm9sbFJlc3RvcmF0aW9uIC8+XG5cdFx0XHRcdDxTY3JpcHRzIC8+XG5cdFx0XHQ8L2JvZHk+XG5cdFx0PC9odG1sPlxuXHQpO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcHAoKSB7XG5cdHJldHVybiA8UmVnaW9uUHJvdmlkZXI+PGEgaHJlZj1cIiNtYWluLWNvbnRlbnRcIiBjbGFzc05hbWU9XCJza2lwLWxpbmtcIj5Ta2lwIHRvIGNvbnRlbnQ8L2E+PFNpdGVIZWFkZXIgLz48ZGl2IGlkPVwibWFpbi1jb250ZW50XCI+PE91dGxldCAvPjwvZGl2PjxTaXRlRm9vdGVyIC8+PENvb2tpZUJhbm5lciAvPjwvUmVnaW9uUHJvdmlkZXI+O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gRXJyb3JCb3VuZGFyeSh7IGVycm9yIH06IFJvdXRlLkVycm9yQm91bmRhcnlQcm9wcykge1xuXHRjb25zdCBpc0NsaWVudEVycm9yUmVzcG9uc2UgPSBpc1JvdXRlRXJyb3JSZXNwb25zZShlcnJvcikgJiYgZXJyb3Iuc3RhdHVzIDwgNTAwO1xuXG5cdGlmIChpbXBvcnQubWV0YS5lbnYuREVWICYmICFpc0NsaWVudEVycm9yUmVzcG9uc2UpIHtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXG5cdGxldCBtZXNzYWdlID0gJ09vcHMhJztcblx0bGV0IGRldGFpbHMgPSAnQW4gdW5leHBlY3RlZCBlcnJvciBvY2N1cnJlZC4nO1xuXG5cdGlmIChpc1JvdXRlRXJyb3JSZXNwb25zZShlcnJvcikpIHtcblx0XHRtZXNzYWdlID0gZXJyb3Iuc3RhdHVzID09PSA0MDQgPyAnUGFnZSBub3QgZm91bmQnIDogJ1NvbWV0aGluZyB3ZW50IHdyb25nJztcblx0XHRkZXRhaWxzID0gZXJyb3Iuc3RhdHVzID09PSA0MDRcblx0XHRcdD8gJ1RoZSBwYWdlIHlvdSBhc2tlZCBmb3IgaXMgbm90IGhlcmUuIEl0IG1heSBoYXZlIG1vdmVkLCBvciB0aGUgbGluayBtYXkgYmUgbWlzdHlwZWQuJ1xuXHRcdFx0OiBlcnJvci5zdGF0dXNUZXh0IHx8IGRldGFpbHM7XG5cdH1cblxuXHRyZXR1cm4gKFxuXHRcdDxtYWluIGNsYXNzTmFtZT1cInNlY3Rpb24gaW5mb3JtYXRpb24tcGFnZVwiPlxuXHRcdFx0PHNwYW4gY2xhc3NOYW1lPVwiZXllYnJvd1wiPkNPT0sgV0lUSCBNRTwvc3Bhbj5cblx0XHRcdDxoMT57bWVzc2FnZX08L2gxPlxuXHRcdFx0PHA+e2RldGFpbHN9PC9wPlxuXHRcdFx0PGRpdiBjbGFzc05hbWU9XCJlbXB0eS1zdGF0ZS1hY3Rpb25zXCIgc3R5bGU9e3sganVzdGlmeUNvbnRlbnQ6ICdmbGV4LXN0YXJ0JyB9fT5cblx0XHRcdFx0PExpbmsgY2xhc3NOYW1lPVwiYnV0dG9uXCIgdG89XCIvaW5ncmVkaWVudHNcIj5GaW5kIGFuIGluZ3JlZGllbnQgc3dhcDwvTGluaz5cblx0XHRcdFx0PExpbmsgY2xhc3NOYW1lPVwidGV4dC1saW5rXCIgdG89XCIvbWVhbHNcIj5Ccm93c2UgYWxsIG1lYWxzPC9MaW5rPlxuXHRcdFx0PC9kaXY+XG5cdFx0PC9tYWluPlxuXHQpO1xufVxuIl0sImZpbGUiOiIvd29ya3NwYWNlL2N3bS93ZWIvc3JjL3Jvb3QudHN4In0=