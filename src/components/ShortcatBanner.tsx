export default function ShortcatBanner() {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 p-8 md:p-12 text-white text-center">
      <h2 className="text-2xl md:text-3xl font-bold">
        Stream Short Anime on Shortcat
      </h2>
      <p className="mt-3 text-pink-100 max-w-lg mx-auto">
        Discover bite-sized romance anime perfect for your schedule. Quick
        episodes, big emotions.
      </p>
      <a
        href="https://apps.apple.com/fr/app/shortcat-stream-short-anime/id6756181744"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 bg-white text-pink-600 font-semibold px-6 py-3 rounded-full hover:bg-pink-50 transition-colors"
      >
        Download Shortcat
      </a>
    </section>
  );
}
