import type { MetadataRoute } from "next";
import { appUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const base = appUrl();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/desk", "/admin", "/api"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
