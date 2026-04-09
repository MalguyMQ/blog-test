import type { MetadataRoute } from "next";
import { getAllArticleSlugs } from "@/lib/queries";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllArticleSlugs();

  const articleUrls: MetadataRoute.Sitemap = slugs.map((s) => ({
    url: `${SITE_URL}/${s.category}/${s.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const categories = ["anime", "review", "guide", "news"];
  const categoryUrls: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${SITE_URL}/${cat}`,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    ...categoryUrls,
    ...articleUrls,
  ];
}
