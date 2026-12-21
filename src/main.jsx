import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { isPostPath, preloadBlogPost } from "./routes/blogPostChunk";

const root = document.getElementById("root");

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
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

// Articles need their text before React attaches. If it cannot be loaded, the
// prerendered article is still there to read.
if (isPostPath(window.location.pathname)) preloadBlogPost().then(start, () => {});
else start();
