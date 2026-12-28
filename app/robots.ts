import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Canli yayina gecerken index iznini acin
  return { rules: { userAgent: "*", disallow: "/" } };
}
