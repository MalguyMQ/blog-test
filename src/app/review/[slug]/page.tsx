import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import { getArticleBySlug, getAllArticleSlugs } from "@/lib/queries";
import { buildArticleMetadata, articleJsonLd, articleBreadcrumbs } from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs
    .filter((s) => s.category === "review")
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "review");
  if (!article) return { title: "Not Found" };
  return buildArticleMetadata(article);
}

export default async function ReviewArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, "review");
  if (!article) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleBreadcrumbs(article)) }}
      />
      <ArticlePage article={article} />
    </>
  );
}
