import type { Metadata } from "next";
import type { Article, Category } from "./types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sortiemanga.com";
export const SITE_NAME = "SortieManga";
export const SITE_TAGLINE = "Your Romance Anime Destination";
export const SITE_DESCRIPTION =
  "Your go-to source for romance anime reviews, guides, news, and recommendations. Stream short anime on Shortcat.";

export function articleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.heroImage || undefined,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
    },
    publisher: organizationJsonLd(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/${article.category}/${article.slug}`,
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.ico`,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: organizationJsonLd(),
  };
}

export function buildArticleMetadata(article: Article): Metadata {
  const url = `/${article.category}/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: article.heroImage ? [article.heroImage] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: article.heroImage ? [article.heroImage] : [],
    },
  };
}

export function buildCategoryMetadata(
  category: Category,
  title: string,
  description: string
): Metadata {
  const url = `/${category}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const categoryLabels: Record<string, string> = {
  anime: "Anime",
  review: "Reviews",
  guide: "Guides",
  news: "News",
};

export function articleBreadcrumbs(article: Article) {
  const categoryLabel = categoryLabels[article.category] || article.category;
  return breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: categoryLabel, url: `${SITE_URL}/${article.category}` },
    {
      name: article.title,
      url: `${SITE_URL}/${article.category}/${article.slug}`,
    },
  ]);
}
