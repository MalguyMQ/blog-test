import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "news",
  "News",
  "The latest announcements, release dates, and industry news in the romance anime world."
);

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);
  const { articles, total } = await getArticlesByCategory("news", page);

  return (
    <CategoryPage
      category="news"
      articles={articles}
      total={total}
      page={page}
    />
  );
}
