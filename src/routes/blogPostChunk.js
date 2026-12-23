import { loadBodies } from "../i18n/index.js";
import { splitLocale } from "../i18n/locales";

/* The language being read. The prerenderer has every language's articles
   loaded already (loadAllMessages), so it only needs the page code. */
const readingLocale = () => (typeof window === "undefined" ? "en" : splitLocale(window.location.pathname).locale);

/** Article pages load on demand, so other pages do not download every article. */
export const loadBlogPost = () =>
  Promise.all([import("./BlogPost"), loadBodies(readingLocale())]).then(([page]) => page);

/** Set once the page is loaded, so hydration and the prerenderer can use it at once. */
export const chunk = { Page: null };

export const preloadBlogPost = () => loadBlogPost().then((m) => { chunk.Page = m.default; });

export const isPostPath = (pathname) => /^\/blog\/[^/]+/.test(pathname);
