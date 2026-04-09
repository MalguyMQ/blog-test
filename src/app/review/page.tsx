import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata = buildCategoryMetadata(
  "review",
  "Reviews",
  "In-depth reviews of romance anime films and series. Honest takes, no spoilers."
);

export default async function ReviewPage() {
  const { articles, total } = await getArticlesByCategory("review", 1);

  return (
    <CategoryPage
      category="review"
      articles={articles}
      total={total}
      page={1}
    />
  );
}
