import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "review",
  "Reviews",
  "In-depth reviews of romance anime films and series. Honest takes, no spoilers."
);

export default async function ReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);
  const { articles, total } = await getArticlesByCategory("review", page);

  return (
    <CategoryPage
      category="review"
      articles={articles}
      total={total}
      page={page}
    />
  );
}
