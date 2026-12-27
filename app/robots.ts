import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Login and signup pages carry a noindex tag. Google has to be able to read them to see it, so they are not blocked here.
      disallow: ["/api/", "/dashboard", "/invite/", "/reset/", "/auth/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
