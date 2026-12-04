import type { MetadataRoute } from "next";

import { getAllCategories, getAllPosts } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";
import { VIDEOS } from "@/data/videos";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const categories = getAllCategories().filter((category) => category.count > 0);
  const latestDate = posts[0] ? new Date(posts[0].date) : new Date();
  const latestVideoDate = VIDEOS[0] ? new Date(VIDEOS[0].publishedAt) : latestDate;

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
    {
      url: `${SITE_URL}/videos/`,
      lastModified: latestVideoDate,
      changeFrequency: "weekly",
      priority: 0.8,
      videos: VIDEOS.map((video) => ({
        title: video.title,
        thumbnail_loc: absoluteUrl(video.poster),
        description: video.description,
        content_loc: absoluteUrl(video.src),
        duration: video.durationSeconds,
        publication_date: video.publishedAt,
        family_friendly: "yes" as const,
      })),
    },
    {
      url: `${SITE_URL}/partage/`,
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 0.8,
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
