import { notFound } from "next/navigation";
import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory, getCategoryPageCount } from "@/lib/queries";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const totalPages = await getCategoryPageCount("anime");
  const pages = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
  return pages.length > 0 ? pages : [{ page: "2" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Anime - Page ${page}`,
    description: "Discover the best romance anime series, seasonal picks, and deep dives into the genre.",
    alternates: { canonical: `/anime/page/${page}` },
  };
}

export default async function AnimePaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page: pageStr } = await params;
  const page = parseInt(pageStr, 10);
  if (isNaN(page) || page < 2) notFound();

  const { articles, total } = await getArticlesByCategory("anime", page);
  if (articles.length === 0) notFound();

  return (
    <CategoryPage
      category="anime"
      articles={articles}
      total={total}
      page={page}
    />
  );
}
