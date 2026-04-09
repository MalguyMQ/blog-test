import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              SortieManga
            </span>
            <p className="mt-3 text-sm text-gray-500 max-w-md">
              Your go-to source for romance anime coverage. Reviews, guides,
              news, and recommendations for fans who love love stories.
            </p>
            <a
              href="https://apps.apple.com/fr/app/shortcat-stream-short-anime/id6756181744"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
              Stream on Shortcat
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-3">
              Categories
            </h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/anime" className="hover:text-gray-900">
                  Anime
                </Link>
              </li>
              <li>
                <Link href="/review" className="hover:text-gray-900">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/guide" className="hover:text-gray-900">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-gray-900">
                  News
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-3">
              Shortcat
            </h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a
                  href="https://apps.apple.com/fr/app/shortcat-stream-short-anime/id6756181744"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-900"
                >
                  Download App
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} SortieManga. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
