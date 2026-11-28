import type { Metadata } from "next";

import type { Post } from "@/interfaces/post";
import {
  AUTHOR_NAME,
  FACEBOOK_URL,
  OFFICIAL_URL,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/constants";
import { countWords } from "@/lib/utils";

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function postUrl(slug: string) {
  return absoluteUrl(`/posts/${slug}/`);
}

export function categoryUrl(slug: string) {
  return absoluteUrl(`/categories/${slug}/`);
}

const socialImage = {
  url: absoluteUrl(OG_IMAGE),
  width: 970,
  height: 970,
  alt: `${SITE_NAME} — extraits du Message de Kacou Philippe`,
};

const defaultRobots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export function buildPostMetadata(post: Post): Metadata {
  const url = postUrl(post.slug);
  const title = post.seoTitle || post.title;

  return {
    title: { absolute: title },
    description: post.excerpt,
    keywords: post.keywords,
    authors: [{ name: post.author.name || AUTHOR_NAME }],
    category: post.category,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title,
      description: post.excerpt,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      publishedTime: post.date,
      modifiedTime: post.date,
      section: post.category,
      tags: post.keywords,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
      images: [absoluteUrl(OG_IMAGE)],
    },
    robots: defaultRobots,
    other: {
      "article:author": post.author.name,
      "article:section": post.category,
    },
  };
}

export function buildCategoryMetadata(
  label: string,
  description: string,
  slug: string,
): Metadata {
  const url = categoryUrl(slug);
  const title = `${label} — articles et extraits`;

  return {
    title,
    description,
    keywords: [...SITE_KEYWORDS, label],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(OG_IMAGE)],
    },
    robots: defaultRobots,
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = SITE_KEYWORDS,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(OG_IMAGE)],
    },
    robots: defaultRobots,
  };
}

export function postJsonLd(post: Post) {
  const url = postUrl(post.slug);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: post.title,
    description: post.excerpt,
    inLanguage: "fr-FR",
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author.name,
      url: OFFICIAL_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(OG_IMAGE),
      },
    },
    image: [absoluteUrl(OG_IMAGE)],
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount: countWords(post.content),
    timeRequired: `PT${post.readingTime}M`,
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_URL}/#blog`,
      name: SITE_NAME,
    },
    about: {
      "@type": "Thing",
      name: post.category,
    },
    citation: post.source
      ? {
          "@type": "CreativeWork",
          name: `${post.source.sermon}${
            post.source.title ? ` — ${post.source.title}` : ""
          }`,
          url: post.source.url,
        }
      : undefined,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".article-title", ".article-excerpt"],
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqJsonLd(faq: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: SITE_TITLE,
    description: SITE_DESCRIPTION,
    inLanguage: "fr-FR",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl(OG_IMAGE),
    description: SITE_DESCRIPTION,
    sameAs: [FACEBOOK_URL, OFFICIAL_URL],
  };
}

export function blogJsonLd(posts: Post[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/#blog`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "fr-FR",
    url: `${SITE_URL}/blogs/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    blogPost: posts.slice(0, 12).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: postUrl(post.slug),
      datePublished: post.date,
      description: post.excerpt,
    })),
  };
}

export function collectionJsonLd({
  name,
  description,
  url,
  posts,
}: {
  name: string;
  description: string;
  url: string;
  posts: Post[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    inLanguage: "fr-FR",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: postUrl(post.slug),
        name: post.title,
      })),
    },
  };
}

export function aboutJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `À propos de ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/a-propos/`,
    inLanguage: "fr-FR",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@type": "Thing",
      name: "Le Message de Matthieu 25:6",
      sameAs: OFFICIAL_URL,
    },
  };
}

export function videoJsonLd(video: {
  slug: string;
  title: string;
  description: string;
  poster: string;
  src: string;
  publishedAt: string;
  durationSeconds: number;
  articleSlug: string;
  articleTitle: string;
  keywords: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${SITE_URL}/videos/#${video.slug}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absoluteUrl(video.poster)],
    uploadDate: video.publishedAt,
    duration: `PT${video.durationSeconds}S`,
    contentUrl: absoluteUrl(video.src),
    inLanguage: "fr-FR",
    isPartOf: {
      "@id": `${SITE_URL}/videos/#webpage`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    about: {
      "@type": "Article",
      name: video.articleTitle,
      url: absoluteUrl(`/posts/${video.articleSlug}/`),
    },
    keywords: video.keywords.join(", "),
  };
}

export function videoCollectionJsonLd(videos: Array<{
  slug: string;
  title: string;
  description: string;
  poster: string;
  src: string;
  publishedAt: string;
  durationSeconds: number;
  articleSlug: string;
  articleTitle: string;
  keywords: string[];
}>) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/videos/#webpage`,
    name: "Vidéos courtes",
    description:
      "Des vidéos courtes en motion design pour découvrir les extraits du Message du prophète Kacou Philippe et lire les articles de Media Chrétien.",
    url: `${SITE_URL}/videos/`,
    inLanguage: "fr-FR",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: videos.length,
      itemListElement: videos.map((video, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/videos/#${video.slug}`,
        name: video.title,
      })),
    },
  };
}
