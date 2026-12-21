import { Suspense, lazy, useState } from "react";
import { chunk, loadBlogPost } from "./blogPostChunk";

const LazyPage = lazy(loadBlogPost);

export default function BlogPostRoute() {
  const [Page] = useState(() => chunk.Page ?? LazyPage);
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
      <Page />
    </Suspense>
  );
}
