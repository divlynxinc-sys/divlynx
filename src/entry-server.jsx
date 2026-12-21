import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { preloadBlogPost } from "./routes/blogPostChunk";

/** Await before the first render: article pages are loaded on demand. */
export const ready = preloadBlogPost();

/** Called by scripts/prerender.mjs once per route. */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

export { allPaths, metaForPath, jsonLdForPath, SITE_URL } from "./seo";
