import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://dineshjangir.vercel.app";

  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
