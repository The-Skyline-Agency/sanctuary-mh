import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* Crawling stays open so that search engines can read the noindex tag set in the layout before launch */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
