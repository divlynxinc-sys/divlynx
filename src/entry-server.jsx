import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { preloadBlogPost } from "./routes/blogPostChunk";
import { LocaleProvider, loadAllMessages } from "./i18n/index.js";
import { basenameFor, splitLocale } from "./i18n/locales";

/** Await before the first render: article pages are loaded on demand. */
export const ready = Promise.all([preloadBlogPost(), loadAllMessages()]);

/** Called by scripts/prerender.mjs once per route. */
export function render(url) {
  const { locale } = splitLocale(url);
  return renderToString(
    <StrictMode>
      <LocaleProvider locale={locale}>
        <StaticRouter basename={basenameFor(locale) || undefined} location={url}>
          <App />
        </StaticRouter>
      </LocaleProvider>
    </StrictMode>
  );
}

export { allPaths, alternatesFor, metaForPath, jsonLdForPath, SITE_URL } from "./seo";
export { findLocale } from "./i18n/locales";
