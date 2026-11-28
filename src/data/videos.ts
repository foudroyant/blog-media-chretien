export type VideoItem = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  src: string;
  poster: string;
  durationLabel: string;
  durationSeconds: number;
  publishedAt: string;
  width: number;
  height: number;
  articleSlug: string;
  articleTitle: string;
  sourceLabel: string;
  sourceUrl: string;
  officialUrl: string;
  keywords: string[];
  featured: boolean;
};

export const VIDEOS: VideoItem[] = [
  {
    slug: "har-meguiddo",
    title: "Har Meguiddo : la montagne de la consécration",
    seoTitle: "Har Meguiddo — la montagne de la consécration | Vidéo",
    description:
      "30 secondes pour entrer dans Har Meguiddo : le combat d'Armageddon, la montagne de la consécration. Extrait de Kacou 181, avec lien vers le Message complet.",
    src: "/videos/har-meguiddo.mp4",
    poster: "/videos/har-meguiddo-poster.jpg",
    durationLabel: "30 s",
    durationSeconds: 30,
    publishedAt: "2026-11-28T18:00:00.000Z",
    width: 1080,
    height: 1350,
    articleSlug: "har-meguiddo-montagne-de-la-consecration",
    articleTitle: "Har Meguiddo : la montagne de la consécration",
    sourceLabel: "Kacou 181",
    sourceUrl: "https://www.philippekacou.org/fr-fr/sermons/181",
    officialUrl: "https://www.philippekacou.org",
    keywords: [
      "Har Meguiddo",
      "Armageddon",
      "montagne de la consécration",
      "Kacou 181",
      "Media Chrétien",
    ],
    featured: true,
  },
];

export function getAllVideos() {
  return VIDEOS;
}

export function getFeaturedVideo() {
  return VIDEOS.find((video) => video.featured) ?? VIDEOS[0];
}

export function getVideoBySlug(slug: string) {
  return VIDEOS.find((video) => video.slug === slug);
}

export function getVideoByArticleSlug(articleSlug: string) {
  return VIDEOS.find((video) => video.articleSlug === articleSlug);
}
