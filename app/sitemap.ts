import type { MetadataRoute } from "next";
import headshot from "@/assets/hazam-liaqat.jpg";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}${headshot.src}`],
    },
  ];
}
