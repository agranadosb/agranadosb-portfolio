import { index, type RouteConfig, route } from "@react-router/dev/routes";
// React Router loads routes.ts before the @/ alias exists, hence the relative imports.
// biome-ignore lint/style/noRestrictedImports: loaded before the @/ alias exists.
import { POSTS as EN_POSTS } from "../api/blog/en";
// biome-ignore lint/style/noRestrictedImports: loaded before the @/ alias exists.
import { POSTS as ES_POSTS } from "../api/blog/es";
// biome-ignore lint/style/noRestrictedImports: loaded before the @/ alias exists.
import { BLOG, CV } from "../config/site";

export default [
  index("routes/HomePage.tsx", { id: "home-en" }),
  route("es", "routes/HomePage.tsx", { id: "home-es" }),
  route(CV.en.path, "routes/CvDocument.ts", { id: "cv-en" }),
  route(CV.es.path, "routes/CvDocument.ts", { id: "cv-es" }),
  route(BLOG.en, "routes/BlogPage.tsx", { id: "blog-en" }),
  route(BLOG.es, "routes/BlogPage.tsx", { id: "blog-es" }),
  // A route per post, not one with a :slug, so an unknown post falls through to the not-found page.
  ...EN_POSTS.map((post) =>
    route(`${BLOG.en}/${post.slug}`, "routes/PostPage.tsx", { id: `post-en-${post.id}` }),
  ),
  ...ES_POSTS.map((post) =>
    route(`${BLOG.es}/${post.slug}`, "routes/PostPage.tsx", { id: `post-es-${post.id}` }),
  ),
  route("*", "routes/NotFoundPage.tsx"),
] satisfies RouteConfig;
