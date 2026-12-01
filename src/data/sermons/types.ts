export type SermonParagraph = { n: number; text: string };

export type Sermon = {
  slug: string;
  number: number;
  title: string;
  preachedOn: string;
  preachedAt: string;
  sourceUrl: string;
  officialUrl: string;
  paragraphs: SermonParagraph[];
};
