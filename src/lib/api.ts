import fs from "fs";
import matter from "gray-matter";
import { join } from "path";

import type { Category, Post } from "@/interfaces/post";
import { CATEGORIES } from "@/lib/constants";
import { getReadingTime } from "@/lib/utils";

const postsDirectory = join(process.cwd(), "_posts");

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }

  if (typeof value === "string") {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }

  return new Date().toISOString();
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): Post | null {
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = join(postsDirectory, `${realSlug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const author =
    typeof data.author === "string"
      ? { name: data.author }
      : { name: data.author?.name ?? "Kacou Philippe" };

  return {
    slug: realSlug,
    title: data.title ?? "Sans titre",
    seoTitle: data.seoTitle,
    excerpt: data.excerpt ?? "",
    date: normalizeDate(data.date),
    author,
    category: data.category ?? "Le Message",
    categorySlug: data.categorySlug ?? "message",
    scripture: data.scripture,
    source: data.source,
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    illustration: data.illustration ?? "default",
    featured: Boolean(data.featured),
    keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
    faq: Array.isArray(data.faq) ? data.faq : [],
    related: Array.isArray(data.related) ? data.related : [],
    content,
    readingTime: getReadingTime(content),
  };
}

export function getAllPosts(): Post[] {
  return getPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => Boolean(post))
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
}

export function getFeaturedPosts(limit = 3): Post[] {
  const posts = getAllPosts();
  const featured = posts.filter((post) => post.featured);

  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }

  const seen = new Set(featured.map((post) => post.slug));
  return [...featured, ...posts.filter((post) => !seen.has(post.slug))].slice(
    0,
    limit,
  );
}

export function getLatestPosts(limit = 6): Post[] {
  return getAllPosts().slice(0, limit);
}

export function getAllCategories(): Category[] {
  const posts = getAllPosts();

  return CATEGORIES.map((category) => ({
    ...category,
    count: posts.filter((post) => post.categorySlug === category.slug).length,
  }));
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return getAllPosts().filter((post) => post.categorySlug === categorySlug);
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const posts = getAllPosts().filter((item) => item.slug !== post.slug);
  const bySlug = new Map(posts.map((item) => [item.slug, item]));
  const related: Post[] = [];
  const seen = new Set<string>();

  for (const slug of post.related ?? []) {
    const item = bySlug.get(slug);
    if (item && !seen.has(item.slug)) {
      related.push(item);
      seen.add(item.slug);
    }
  }

  for (const item of posts) {
    if (related.length >= limit) break;
    if (item.categorySlug === post.categorySlug && !seen.has(item.slug)) {
      related.push(item);
      seen.add(item.slug);
    }
  }

  for (const item of posts) {
    if (related.length >= limit) break;
    if (!seen.has(item.slug)) {
      related.push(item);
      seen.add(item.slug);
    }
  }

  return related.slice(0, limit);
}

export function getAdjacentPosts(slug: string): {
  older?: Post;
  newer?: Post;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return {};
  }

  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

export function getArchive(): Array<{ year: string; posts: Post[] }> {
  const posts = getAllPosts();
  const groups = new Map<string, Post[]>();

  for (const post of posts) {
    const year = new Date(post.date).getUTCFullYear().toString();
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }

  return [...groups.entries()]
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([year, items]) => ({ year, posts: items }));
}
