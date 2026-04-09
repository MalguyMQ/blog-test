import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "./sanity";
import type { Article, ArticleCard, Category } from "./types";
import { seedArticles, getArticleCard } from "./seed-data";

const USE_SEED_DATA = !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === "placeholder";

export async function getLatestArticles(limit = 10): Promise<ArticleCard[]> {
  "use cache";
  cacheLife("blog");
  cacheTag("articles", "latest");

  if (USE_SEED_DATA) {
    return seedArticles.slice(0, limit).map(getArticleCard);
  }

  return sanityClient.fetch(
    `*[_type == "article"] | order(publishedAt desc)[0...$limit] {
      _id, title, "slug": slug.current, category, excerpt,
      "heroImage": heroImage.asset->url,
      "author": author->{name, "slug": slug.current, "image": image.asset->url},
      publishedAt, tags
    }`,
    { limit }
  );
}

export async function getFeaturedArticles(): Promise<ArticleCard[]> {
  "use cache";
  cacheLife("blog");
  cacheTag("articles", "featured");

  if (USE_SEED_DATA) {
    return seedArticles.filter((a) => a.featured).map(getArticleCard);
  }

  return sanityClient.fetch(
    `*[_type == "article" && featured == true] | order(publishedAt desc)[0...5] {
      _id, title, "slug": slug.current, category, excerpt,
      "heroImage": heroImage.asset->url,
      "author": author->{name, "slug": slug.current, "image": image.asset->url},
      publishedAt, tags
    }`
  );
}

export async function getArticlesByCategory(
  category: Category,
  page = 1,
  perPage = 9
): Promise<{ articles: ArticleCard[]; total: number }> {
  "use cache";
  cacheLife("blog");
  cacheTag("articles", `category-${category}`);

  if (USE_SEED_DATA) {
    const filtered = seedArticles.filter((a) => a.category === category);
    const start = (page - 1) * perPage;
    return {
      articles: filtered.slice(start, start + perPage).map(getArticleCard),
      total: filtered.length,
    };
  }

  const start = (page - 1) * perPage;
  const end = start + perPage;

  const [articles, total] = await Promise.all([
    sanityClient.fetch(
      `*[_type == "article" && category == $category] | order(publishedAt desc)[$start...$end] {
        _id, title, "slug": slug.current, category, excerpt,
        "heroImage": heroImage.asset->url,
        "author": author->{name, "slug": slug.current, "image": image.asset->url},
        publishedAt, tags
      }`,
      { category, start, end }
    ),
    sanityClient.fetch(
      `count(*[_type == "article" && category == $category])`,
      { category }
    ),
  ]);

  return { articles, total };
}

export async function getArticleBySlug(
  slug: string,
  category: Category
): Promise<Article | null> {
  "use cache";
  cacheLife("blog");
  cacheTag("articles", `article-${category}-${slug}`);

  if (USE_SEED_DATA) {
    return (
      seedArticles.find((a) => a.slug === slug && a.category === category) ??
      null
    );
  }

  return sanityClient.fetch(
    `*[_type == "article" && slug.current == $slug && category == $category][0] {
      _id, title, "slug": slug.current, category, excerpt,
      "heroImage": heroImage.asset->url,
      "author": author->{name, "slug": slug.current, "image": image.asset->url},
      publishedAt, tags, body,
      "relatedArticles": relatedArticles[]->{
        _id, title, "slug": slug.current, category, excerpt,
        "heroImage": heroImage.asset->url,
        "author": author->{name, "slug": slug.current, "image": image.asset->url},
        publishedAt, tags
      }
    }`,
    { slug, category }
  );
}

export async function getAllArticleSlugs(): Promise<
  Array<{ slug: string; category: Category }>
> {
  "use cache";
  cacheLife("blog");
  cacheTag("articles", "slugs");

  if (USE_SEED_DATA) {
    return seedArticles.map((a) => ({ slug: a.slug, category: a.category }));
  }

  return sanityClient.fetch(
    `*[_type == "article"] { "slug": slug.current, category }`
  );
}

export async function getCategoryPageCount(
  category: Category,
  perPage = 9
): Promise<number> {
  "use cache";
  cacheLife("blog");
  cacheTag("articles", `category-${category}-count`);

  if (USE_SEED_DATA) {
    const filtered = seedArticles.filter((a) => a.category === category);
    return Math.ceil(filtered.length / perPage);
  }

  const total = await sanityClient.fetch(
    `count(*[_type == "article" && category == $category])`,
    { category }
  );
  return Math.ceil(total / perPage);
}
