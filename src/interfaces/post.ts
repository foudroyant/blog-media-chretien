export type Author = {
  name: string;
};

export type SermonSource = {
  sermon: string;
  title?: string;
  date?: string;
  url: string;
  verses?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Post = {
  slug: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  date: string;
  author: Author;
  category: string;
  categorySlug: string;
  scripture?: string;
  source?: SermonSource;
  keywords: string[];
  illustration: string;
  featured?: boolean;
  keyPoints?: string[];
  faq?: FaqItem[];
  related?: string[];
  content: string;
  readingTime: number;
};

export type PostSummary = Omit<Post, "content" | "readingTime"> & {
  readingTime: number;
};

export type Category = {
  slug: string;
  label: string;
  description: string;
  count: number;
};
