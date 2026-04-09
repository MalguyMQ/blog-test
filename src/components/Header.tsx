"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { name: "Anime", href: "/anime" },
  { name: "Reviews", href: "/review" },
  { name: "Guides", href: "/guide" },
  { name: "News", href: "/news" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            SortieManga
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {categories.map((cat) => {
            const isActive = pathname.startsWith(cat.href);
            return (
              <Link
                key={cat.href}
                href={cat.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-pink-50 text-pink-600"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </nav>

        <a
          href="https://apps.apple.com/fr/app/shortcat-stream-short-anime/id6756181744"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-medium px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
        >
          Get Shortcat
        </a>
      </div>
    </header>
  );
}
