import type { MetadataRoute } from "next";
import { pages, posts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...pages.map((p) => p.path), "/blog", ...posts.map((p) => `/blog/${p.slug}`)].map((path) => ({ url: SITE_URL + path }));
}
