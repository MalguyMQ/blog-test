import { notFound } from "next/navigation";
import CategoryPage from "@/components/CategoryPage";
import { getArticlesByCategory, getCategoryPageCount } from "@/lib/queries";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const totalPages = await getCategoryPageCount("news");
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
    title: `News - Page ${page}`,
    description: "The latest announcements, release dates, and industry news in the romance anime world.",
    alternates: { canonical: `/news/page/${page}` },
  };
}

export default async function NewsPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page: pageStr } = await params;
  const page = parseInt(pageStr, 10);
  if (isNaN(page) || page < 2) notFound();

  const { articles, total } = await getArticlesByCategory("news", page);
  if (articles.length === 0) notFound();

  return (
    <CategoryPage
      category="news"
      articles={articles}
      total={total}
      page={page}
    />
  );
}
