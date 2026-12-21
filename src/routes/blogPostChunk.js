/** Article pages load on demand, so other pages do not download every article. */
export const loadBlogPost = () => import("./BlogPost");

/** Set once the page is loaded, so hydration and the prerenderer can use it at once. */
export const chunk = { Page: null };

export const preloadBlogPost = () => loadBlogPost().then((m) => { chunk.Page = m.default; });

export const isPostPath = (pathname) => /^\/blog\/[^/]+/.test(pathname);
