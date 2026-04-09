import ArticleCard from "@/components/ArticleCard";
import ShortcatBanner from "@/components/ShortcatBanner";
import type { ArticleCard as ArticleCardType, Category } from "@/lib/types";
import Link from "next/link";

const categoryMeta: Record<
  Category,
  { title: string; description: string }
> = {
  anime: {
    title: "Anime",
    description:
      "Discover the best romance anime series, seasonal picks, and deep dives into the genre.",
  },
  review: {
    title: "Reviews",
    description:
      "In-depth reviews of romance anime films and series. Honest takes, no spoilers.",
  },
  guide: {
    title: "Guides",
    description:
      "Watch orders, beginner guides, and curated recommendations for romance anime fans.",
  },
  news: {
    title: "News",
    description:
      "The latest announcements, release dates, and industry news in the romance anime world.",
  },
};

export default function CategoryPage({
  category,
  articles,
  total,
  page,
}: {
  category: Category;
  articles: ArticleCardType[];
  total: number;
  page: number;
}) {
  const meta = categoryMeta[category];
  const perPage = 9;
  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {meta.title}
        </h1>
        <p className="mt-2 text-gray-500 max-w-xl">{meta.description}</p>
      </header>

      {articles.length === 0 ? (
        <p className="text-gray-400 text-center py-20">
          No articles yet. Check back soon!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {articles.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="flex justify-center gap-2 mb-12">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? `/${category}` : `/${category}/page/${p}`}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                p === page
                  ? "bg-pink-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}

      <ShortcatBanner />
    </div>
  );
}
