import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "In-depth reviews of romance anime films and series. Honest takes, no spoilers.",
};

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
