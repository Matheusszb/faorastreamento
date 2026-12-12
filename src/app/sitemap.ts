import type { MetadataRoute } from "next";
import { company } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!company.siteUrl) return [];
  return [
    { url: company.siteUrl, changeFrequency: "monthly", priority: 1 },
    {
      url: `${company.siteUrl}/privacidade`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
