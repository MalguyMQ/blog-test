import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "anime",
  "Anime",
  "Discover the best romance anime series, seasonal picks, and deep dives into the genre."
);

export default async function AnimePage() {
  const { articles, total } = await getArticlesByCategory("anime", 1);

  return (
    <CategoryPage
      category="anime"
      articles={articles}
      total={total}
      page={1}
    />
  );
}
