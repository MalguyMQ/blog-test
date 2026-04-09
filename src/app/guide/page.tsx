import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "guide",
  "Guides",
  "Watch orders, beginner guides, and curated recommendations for romance anime fans."
);

export default async function GuidePage() {
  const { articles, total } = await getArticlesByCategory("guide", 1);

  return (
    <CategoryPage
      category="guide"
      articles={articles}
      total={total}
      page={1}
    />
  );
}
