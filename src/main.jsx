import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./css/fonts.css";
import "./index.css";
import App from "./App.jsx";
import { isPostPath, preloadBlogPost } from "./routes/blogPostChunk";
import { LocaleProvider, loadMessages } from "./i18n/index.js";
import { basenameFor, splitLocale } from "./i18n/locales";

const root = document.getElementById("root");

// The language comes from the address and stays fixed: switching it loads a new page.
const { locale, path } = splitLocale(window.location.pathname);

const tree = (
  <StrictMode>
    <LocaleProvider locale={locale}>
      <BrowserRouter basename={basenameFor(locale) || undefined}>
        <App />
      </BrowserRouter>
    </LocaleProvider>
  </StrictMode>
);

// Pages are prerendered at build time, so attach to the existing markup rather
// than throwing it away. Falls back to a fresh render in dev.
function start() {
  if (root.firstElementChild) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}

// A tab left open across a deploy asks for a file that no longer exists.
// Reload once to pick up the new version.
window.addEventListener("vite:preloadError", (event) => {
  const last = Number(sessionStorage.getItem("chunk-reload") || 0);
  if (Date.now() - last < 60000) return;
  event.preventDefault();
  sessionStorage.setItem("chunk-reload", String(Date.now()));
  window.location.reload();
});

// The page's language, and an article's text, must be here before React
// attaches. If either cannot be loaded, the prerendered page is still there to read.
Promise.all([loadMessages(locale), isPostPath(path) && preloadBlogPost()]).then(start, () => {});
