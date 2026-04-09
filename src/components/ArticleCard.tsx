import Link from "next/link";
import type { ArticleCard as ArticleCardType } from "@/lib/types";

const categoryLabels: Record<string, string> = {
  anime: "Anime",
  review: "Review",
  guide: "Guide",
  news: "News",
};

const categoryColors: Record<string, string> = {
  anime: "bg-pink-50 text-pink-600",
  review: "bg-purple-50 text-purple-600",
  guide: "bg-blue-50 text-blue-600",
  news: "bg-amber-50 text-amber-600",
};

export default function ArticleCard({ article }: { article: ArticleCardType }) {
  const href = `/${article.category}/${article.slug}`;
  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group">
      <Link href={href} className="block">
        <div className="aspect-[16/10] rounded-xl bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 mb-4 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-4xl opacity-30 group-hover:scale-105 transition-transform duration-300">
            &#x2764;
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span
            className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
              categoryColors[article.category] || "bg-gray-50 text-gray-600"
            }`}
          >
            {categoryLabels[article.category] || article.category}
          </span>
          <span className="text-xs text-gray-400">{date}</span>
        </div>

        <h3 className="font-semibold text-gray-900 group-hover:text-pink-600 transition-colors line-clamp-2 mb-1.5">
          {article.title}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2">{article.excerpt}</p>

        <div className="mt-3 flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-300 to-purple-300" />
          <span className="text-xs text-gray-500">{article.author.name}</span>
        </div>
      </Link>
    </article>
  );
}
