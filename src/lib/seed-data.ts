import type { Article, ArticleCard } from "./types";

const sampleBody = [
  {
    _type: "block",
    _key: "1",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "1a",
        text: "Romance anime has always held a special place in the hearts of fans worldwide. From the bittersweet tales of unrequited love to the heartwarming stories of couples finding their way to each other, the genre continues to evolve and captivate audiences.",
      },
    ],
  },
  {
    _type: "block",
    _key: "2",
    style: "h2",
    children: [
      {
        _type: "span",
        _key: "2a",
        text: "What Makes Romance Anime Special",
      },
    ],
  },
  {
    _type: "block",
    _key: "3",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "3a",
        text: "Unlike live-action romance, anime has the unique ability to express emotions through stylized visuals — from cherry blossoms falling during confession scenes to dramatic lighting that captures the intensity of a first kiss. The medium allows creators to externalize internal emotions in ways that feel both fantastical and deeply relatable.",
      },
    ],
  },
  {
    _type: "block",
    _key: "4",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "4a",
        text: "Whether you're a seasoned otaku or new to anime, romance titles offer an accessible gateway into Japanese animation. They explore universal themes of connection, vulnerability, and growth that transcend cultural boundaries.",
      },
    ],
  },
  {
    _type: "block",
    _key: "5",
    style: "h2",
    children: [
      {
        _type: "span",
        _key: "5a",
        text: "Streaming on Shortcat",
      },
    ],
  },
  {
    _type: "block",
    _key: "6",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "6a",
        text: "For fans who prefer short-form anime content, Shortcat offers a curated selection of romance anime shorts perfect for quick viewing sessions. Download the app today and discover your next favorite love story.",
      },
    ],
  },
];

export const seedArticles: Article[] = [
  {
    _id: "1",
    title: "Top 10 Romance Anime of Spring 2026 You Can't Miss",
    slug: "top-10-romance-anime-spring-2026",
    category: "anime",
    excerpt:
      "From highly anticipated sequels to stunning original series, here are the romance anime that will define this season.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Sakura Tanaka", slug: "sakura-tanaka" },
    publishedAt: "2026-04-08T10:00:00Z",
    tags: ["spring 2026", "seasonal", "recommendations"],
    body: sampleBody,
    featured: true,
    shortcatAnimeId: "tonikawa",
  },
  {
    _id: "2",
    title: "My Happy Marriage Season 3: Everything We Know",
    slug: "my-happy-marriage-season-3-preview",
    category: "news",
    excerpt:
      "The beloved historical romance anime returns with a third season. Here's the latest on release dates, cast, and story details.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Hiro Nakamura", slug: "hiro-nakamura" },
    publishedAt: "2026-04-07T14:00:00Z",
    tags: ["my happy marriage", "season 3", "news", "upcoming"],
    body: sampleBody,
    featured: true,
    shortcatAnimeId: "my-happy-marriage",
    shortcatUpcoming: true,
  },
  {
    _id: "3",
    title: "Horimiya: The Complete Rewatch Guide",
    slug: "horimiya-complete-rewatch-guide",
    category: "guide",
    excerpt:
      "Planning a Horimiya rewatch? This guide covers essential episodes, hidden details you might have missed, and the best watch order.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Yuki Aomori", slug: "yuki-aomori" },
    publishedAt: "2026-04-06T09:00:00Z",
    tags: ["horimiya", "watch guide", "rewatch"],
    body: sampleBody,
    shortcatAnimeId: "horimiya",
  },
  {
    _id: "4",
    title: "Why 'Your Name' Still Defines Modern Romance Anime",
    slug: "your-name-defines-modern-romance-anime",
    category: "review",
    excerpt:
      "Nearly a decade later, Makoto Shinkai's masterpiece continues to influence every romance anime that follows. Here's why it endures.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Sakura Tanaka", slug: "sakura-tanaka" },
    publishedAt: "2026-04-05T11:00:00Z",
    tags: ["your name", "makoto shinkai", "film", "classic"],
    body: sampleBody,
    featured: true,
  },
  {
    _id: "5",
    title: "Short Anime Romance: Best Series Under 12 Episodes",
    slug: "best-short-romance-anime-under-12-episodes",
    category: "anime",
    excerpt:
      "Don't have time for a 24-episode commitment? These compact romance anime deliver complete, satisfying love stories in 12 episodes or fewer.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Hiro Nakamura", slug: "hiro-nakamura" },
    publishedAt: "2026-04-04T16:00:00Z",
    tags: ["short anime", "recommendations", "shortcat"],
    body: sampleBody,
    shortcatAnimeId: "short-romance-collection",
  },
  {
    _id: "6",
    title: "Fruits Basket vs Kamisama Kiss: Which Supernatural Romance Wins?",
    slug: "fruits-basket-vs-kamisama-kiss",
    category: "review",
    excerpt:
      "Two iconic supernatural romance anime go head to head. We compare story, characters, animation, and emotional impact.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Yuki Aomori", slug: "yuki-aomori" },
    publishedAt: "2026-04-03T12:00:00Z",
    tags: ["fruits basket", "kamisama kiss", "versus", "supernatural"],
    body: sampleBody,
  },
  {
    _id: "7",
    title: "A Beginner's Guide to Shoujo Romance Anime",
    slug: "beginners-guide-shoujo-romance",
    category: "guide",
    excerpt:
      "New to shoujo? Start here. We break down the subgenre, its tropes, and the must-watch titles for newcomers.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Sakura Tanaka", slug: "sakura-tanaka" },
    publishedAt: "2026-04-02T08:00:00Z",
    tags: ["shoujo", "beginner", "guide"],
    body: sampleBody,
  },
  {
    _id: "8",
    title: "Studio Ghibli Announces New Romance Film for 2027",
    slug: "studio-ghibli-new-romance-film-2027",
    category: "news",
    excerpt:
      "Studio Ghibli has confirmed a new original romance feature film slated for summer 2027. Early details suggest a modern Tokyo setting.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Hiro Nakamura", slug: "hiro-nakamura" },
    publishedAt: "2026-04-01T10:00:00Z",
    tags: ["studio ghibli", "film", "announcement"],
    body: sampleBody,
  },
  {
    _id: "9",
    title: "The Evolution of Confession Scenes in Anime",
    slug: "evolution-of-confession-scenes",
    category: "anime",
    excerpt:
      "From awkward rooftop confessions to cinematic declarations of love, we trace how anime has redefined the confession trope over 30 years.",
    heroImage: "/images/placeholder-hero.jpg",
    author: { name: "Yuki Aomori", slug: "yuki-aomori" },
    publishedAt: "2026-03-30T14:00:00Z",
    tags: ["analysis", "tropes", "confession"],
    body: sampleBody,
  },
];

export function getArticleCard(article: Article): ArticleCard {
  const { body, relatedArticles, featured, shortcatAnimeId, shortcatUpcoming, ...card } = article;
  return card;
}
