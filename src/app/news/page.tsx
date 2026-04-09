import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "news",
  "News",
  "The latest announcements, release dates, and industry news in the romance anime world."
);

export default async function NewsPage() {
  const { articles, total } = await getArticlesByCategory("news", 1);

  return (
    <CategoryPage
      category="news"
      articles={articles}
      total={total}
      page={1}
    />
  );
}
