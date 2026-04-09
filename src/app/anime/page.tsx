import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "anime",
  "Anime",
  "Discover the best romance anime series, seasonal picks, and deep dives into the genre."
);

export default async function AnimePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);
  const { articles, total } = await getArticlesByCategory("anime", page);

  return (
    <CategoryPage
      category="anime"
      articles={articles}
      total={total}
      page={page}
    />
  );
}
