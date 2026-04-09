import Link from "next/link";
import ArticleBody from "@/components/ArticleBody";
import ArticleCard from "@/components/ArticleCard";
import DownloadBanner from "@/components/cta/DownloadBanner";
import AnimeDeepLink from "@/components/cta/AnimeDeepLink";
import WatchlistButton from "@/components/cta/WatchlistButton";
import NotifyButton from "@/components/cta/NotifyButton";
import SmartBanner from "@/components/cta/SmartBanner";
import ScrollTracker from "@/components/ScrollTracker";
import type { Article, Category } from "@/lib/types";

const categoryLabels: Record<Category, string> = {
  anime: "Anime",
  review: "Reviews",
  guide: "Guides",
  news: "News",
};

export default function ArticlePage({ article }: { article: Article }) {
  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const hasAnime = !!article.shortcatAnimeId;
  const isUpcoming =
    article.shortcatUpcoming ||
    article.tags.some((t) => t === "upcoming" || t === "new-season");
  const animeTitle = article.title.split(":")[0].trim();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-gray-600">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/${article.category}`}
          className="hover:text-gray-600"
        >
          {categoryLabels[article.category]}
        </Link>
        <span>/</span>
        <span className="text-gray-600 truncate">{article.title}</span>
      </nav>

      {/* Hero Image */}
      <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-pink-200 via-purple-100 to-blue-200 mb-8 overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-6xl opacity-30">
          &#x2764;
        </div>
      </div>

      {/* Article Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Link
            href={`/${article.category}`}
            className="text-xs font-medium text-pink-600 uppercase tracking-wide hover:text-pink-700"
          >
            {categoryLabels[article.category]}
          </Link>
          <span className="text-gray-300">|</span>
          <time className="text-sm text-gray-400">{date}</time>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          {article.title}
        </h1>

        <p className="mt-4 text-lg text-gray-500">{article.excerpt}</p>

        <div className="mt-6 flex items-center gap-3 pb-6 border-b border-gray-100">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-purple-300" />
          <div>
            <p className="font-medium text-gray-900">{article.author.name}</p>
          </div>
        </div>
      </header>

      {/* Article Body with inline CTA */}
      <article className="mb-12">
        <ArticleBody
          body={article.body}
          inlineCta={
            hasAnime ? (
              <AnimeDeepLink
                animeSlug={article.shortcatAnimeId!}
                animeTitle={animeTitle}
                articleSlug={article.slug}
                placement="inline"
              />
            ) : undefined
          }
        />
      </article>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-12 pb-8 border-b border-gray-100">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Post-article CTAs */}
      <div className="mb-12 space-y-4">
        {hasAnime && (
          <AnimeDeepLink
            animeSlug={article.shortcatAnimeId!}
            animeTitle={animeTitle}
            articleSlug={article.slug}
            placement="post_article"
          />
        )}
        <div className="flex flex-wrap gap-3 justify-center">
          {hasAnime && (
            <WatchlistButton
              animeSlug={article.shortcatAnimeId!}
              animeTitle={animeTitle}
              articleSlug={article.slug}
              placement="post_article"
            />
          )}
          {isUpcoming && (
            <NotifyButton
              animeTitle={hasAnime ? animeTitle : undefined}
              articleSlug={article.slug}
              placement="post_article"
            />
          )}
        </div>
      </div>

      {/* Scroll & read tracking */}
      <ScrollTracker articleSlug={article.slug} />

      {/* Sticky banners */}
      <DownloadBanner articleSlug={article.slug} />
      <SmartBanner articleSlug={article.slug} />

      {/* Related Articles */}
      {article.relatedArticles && article.relatedArticles.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {article.relatedArticles.map((related) => (
              <ArticleCard key={related._id} article={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
