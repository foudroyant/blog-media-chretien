import type { MetadataRoute } from "next";

import { getAllCategories, getAllPosts } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const categories = getAllCategories().filter((category) => category.count > 0);
  const latestDate = posts[0] ? new Date(posts[0].date) : new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blogs/`,
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/a-propos/`,
      lastModified: latestDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/mentions/`,
      lastModified: latestDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => {
    const categoryPosts = posts.filter(
      (post) => post.categorySlug === category.slug,
    );

    return {
      url: `${SITE_URL}/categories/${category.slug}/`,
      lastModified: categoryPosts[0]
        ? new Date(categoryPosts[0].date)
        : latestDate,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/posts/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}
