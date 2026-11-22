import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://blogflow.ai";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/landing", "/login", "/register"],
        disallow: [
          "/api/",
          "/dashboard",
          "/generator",
          "/research",
          "/studio",
          "/analytics",
          "/integrations",
          "/approvals",
          "/automation",
          "/content",
          "/settings",
          "/websites",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
