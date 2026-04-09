import Link from "next/link";
import type { ArticleCard } from "@/lib/types";

export default function FeaturedArticle({
  article,
}: {
  article: ArticleCard;
}) {
  const href = `/${article.category}/${article.slug}`;
  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={href} className="group block">
      <article className="grid md:grid-cols-2 gap-6 items-center">
        <div className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-pink-200 via-purple-100 to-blue-200 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-6xl opacity-30 group-hover:scale-105 transition-transform duration-500">
            &#x2764;
          </div>
        </div>

        <div className="py-2">
          <span className="text-xs font-medium text-pink-600 uppercase tracking-wide">
            Featured
          </span>
          <h2 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-pink-600 transition-colors">
            {article.title}
          </h2>
          <p className="mt-3 text-gray-500 line-clamp-3">{article.excerpt}</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-300 to-purple-300" />
            <div>
              <span className="text-sm font-medium text-gray-900">
                {article.author.name}
              </span>
              <span className="text-sm text-gray-400 ml-2">{date}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
