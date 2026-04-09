export type Category = "anime" | "review" | "guide" | "news";

export interface Author {
  name: string;
  slug: string;
  image?: string;
}

export interface Article {
  _id: string;
  title: string;
  slug: string;
  category: Category;
  excerpt: string;
  heroImage?: string;
  author: Author;
  publishedAt: string;
  tags: string[];
  body: PortableTextBlock[];
  relatedArticles?: ArticleCard[];
  featured?: boolean;
  shortcatAnimeId?: string;
  shortcatUpcoming?: boolean;
}

export interface ArticleCard {
  _id: string;
  title: string;
  slug: string;
  category: Category;
  excerpt: string;
  heroImage?: string;
  author: Author;
  publishedAt: string;
  tags: string[];
}

// Portable Text block type (simplified)
export interface PortableTextBlock {
  _type: string;
  _key: string;
  children?: Array<{
    _type: string;
    _key: string;
    text: string;
    marks?: string[];
  }>;
  style?: string;
  markDefs?: Array<{
    _type: string;
    _key: string;
    href?: string;
  }>;
}
