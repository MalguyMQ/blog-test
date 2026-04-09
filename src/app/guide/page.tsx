import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Watch orders, beginner guides, and curated recommendations for romance anime fans.",
};

export default async function GuidePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);
  const { articles, total } = await getArticlesByCategory("guide", page);

  return (
    <CategoryPage
      category="guide"
      articles={articles}
      total={total}
      page={page}
    />
  );
}
