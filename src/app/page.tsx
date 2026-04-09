import ArticleCard from "@/components/ArticleCard";
import FeaturedArticle from "@/components/FeaturedArticle";
import ShortcatBanner from "@/components/ShortcatBanner";
import { getLatestArticles, getFeaturedArticles } from "@/lib/queries";
import Link from "next/link";

const categories = [
  { name: "Anime", href: "/anime", color: "from-pink-400 to-pink-600" },
  { name: "Reviews", href: "/review", color: "from-purple-400 to-purple-600" },
  { name: "Guides", href: "/guide", color: "from-blue-400 to-blue-600" },
  { name: "News", href: "/news", color: "from-amber-400 to-amber-600" },
];

export default async function HomePage() {
  const [featured, latest] = await Promise.all([
    getFeaturedArticles(),
    getLatestArticles(9),
  ]);

  const heroArticle = featured[0];
  const remainingLatest = latest.filter((a) => a._id !== heroArticle?._id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Featured Hero */}
      {heroArticle && (
        <section className="mb-12">
          <FeaturedArticle article={heroArticle} />
        </section>
      )}

      {/* Category Navigation */}
      <section className="mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`bg-gradient-to-r ${cat.color} text-white text-center py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Latest Articles</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {remainingLatest.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      </section>

      {/* Shortcat CTA */}
      <section className="mb-12">
        <ShortcatBanner />
      </section>
    </div>
  );
}
