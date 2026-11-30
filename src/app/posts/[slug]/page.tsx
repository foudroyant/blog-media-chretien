import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleArtwork } from "@/app/_components/article-artwork";
import { ArticleBody } from "@/app/_components/article-body";
import { ArticleCard } from "@/app/_components/article-card";
import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { CategoryPill } from "@/app/_components/category-pill";
import { Container } from "@/app/_components/container";
import { Faq } from "@/app/_components/faq";
import { JsonLd } from "@/app/_components/json-ld";
import { ReadingProgress } from "@/app/_components/reading-progress";
import { SectionHeading } from "@/app/_components/section-heading";
import { VideoFeature } from "@/app/_components/video-feature";
import { ShareLinks } from "@/app/_components/share-links";
import {
  getAllPosts,
  getAdjacentPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/api";
import { getCategory, OFFICIAL_URL, SITE_URL } from "@/lib/constants";
import { getVideosByArticleSlug } from "@/data/videos";
import markdownToHtml from "@/lib/markdown";
import {
  breadcrumbJsonLd,
  buildPostMetadata,
  faqJsonLd,
  postJsonLd,
  postUrl,
} from "@/lib/seo";
import { formatDate, formatLooseDate } from "@/lib/utils";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return buildPostMetadata(post);
}

export default async function PostPage(props: Params) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const content = await markdownToHtml(post.content);
  const related = getRelatedPosts(post, 3);
  const { older, newer } = getAdjacentPosts(post.slug);
  const category = getCategory(post.categorySlug);
  const videos = getVideosByArticleSlug(post.slug);
  const url = postUrl(post.slug);

  const breadcrumbs = [
    { name: "Accueil", href: "/", url: SITE_URL },
    { name: "Tous les articles", href: "/blogs/", url: `${SITE_URL}/blogs/` },
    {
      name: post.category,
      href: `/categories/${post.categorySlug}/`,
      url: `${SITE_URL}/categories/${post.categorySlug}/`,
    },
    { name: post.title, url },
  ];

  const jsonLd = [
    postJsonLd(post),
    breadcrumbJsonLd(breadcrumbs),
    ...(post.faq?.length ? [faqJsonLd(post.faq)] : []),
  ];

  return (
    <article>
      <ReadingProgress />
      <JsonLd data={jsonLd} />

      <Container>
        <div className="pt-8">
          <Breadcrumbs
            items={[
              { name: "Accueil", href: "/" },
              { name: "Tous les articles", href: "/blogs/" },
              {
                name: post.category,
                href: `/categories/${post.categorySlug}/`,
              },
              { name: post.title },
            ]}
          />
        </div>

        <header className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryPill
              slug={post.categorySlug}
              label={post.category}
              tone="solid"
            />
            {post.source ? (
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                {post.source.sermon}
              </span>
            ) : null}
            <span className="h-1 w-1 rounded-full bg-ink/20" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
              {post.readingTime} min de lecture
            </span>
          </div>

          <h1 className="article-title mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.7rem]">
            {post.title}
          </h1>

          <p className="article-excerpt mt-6 max-w-3xl text-lg leading-8 text-ink-soft sm:text-xl sm:leading-9">
            {post.excerpt}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/10 pt-5 text-xs text-ink-soft">
            <span className="font-semibold text-ink">{post.author.name}</span>
            <span className="hidden h-1 w-1 rounded-full bg-ink/20 sm:block" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.scripture ? (
              <>
                <span className="hidden h-1 w-1 rounded-full bg-ink/20 sm:block" />
                <span className="italic">{post.scripture}</span>
              </>
            ) : null}
          </div>
        </header>

        <div className="mx-auto mt-9 max-w-5xl overflow-hidden rounded-4xl shadow-soft sm:mt-12">
          <div className="aspect-[16/10]">
            <ArticleArtwork
              variant={post.illustration}
              label={post.source?.sermon ?? post.category}
              reference={post.scripture}
              showNumber={false}
            />
          </div>
        </div>

        {videos.length ? (
          <div className="mx-auto max-w-5xl">
            {videos.map((video) => (
              <VideoFeature key={video.slug} video={video} />
            ))}
          </div>
        ) : null}

        <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <ArticleBody html={content} />

            {post.keyPoints?.length ? (
              <section aria-labelledby="points-cles" className="mt-16">
                <div className="flex items-end justify-between gap-4 border-b border-ink/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                      Points clés
                    </p>
                    <h2
                      id="points-cles"
                      className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink"
                    >
                      Ce que dit cet extrait
                    </h2>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                    {post.keyPoints.length} repères
                  </span>
                </div>

                <ul className="mt-5 grid gap-3">
                  {post.keyPoints.map((point, index) => (
                    <li
                      key={point}
                      className="relative rounded-2xl border border-ink/10 bg-cream p-5 pl-14"
                    >
                      <span className="absolute left-5 top-5 font-mono text-xs font-bold text-clay">
                        0{index + 1}
                      </span>
                      <p className="font-display text-lg leading-snug text-ink sm:text-xl">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {post.faq?.length ? (
              <section aria-labelledby="faq" className="mt-16">
                <div className="mb-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                    Questions fréquentes
                  </p>
                  <h2
                    id="faq"
                    className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink"
                  >
                    Comprendre l&apos;essentiel
                  </h2>
                </div>
                <Faq items={post.faq} />
              </section>
            ) : null}

            <section className="mt-16 rounded-3xl border border-forest/20 bg-forest/[0.045] p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                Source de cet extrait
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {post.source
                  ? `${post.source.sermon}${
                      post.source.title ? ` — ${post.source.title}` : ""
                    }`
                  : "Message du prophète Kacou Philippe"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
                Le texte ci-dessus est repris tel quel, sans interprétation.
                {post.source?.verses
                  ? ` Extraits numérotés ${post.source.verses}.`
                  : ""}{" "}
                Pour lire la prédication complète et son contexte, consultez le
                site officiel.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {post.source ? (
                  <a
                    href={post.source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-bold text-paper transition hover:bg-forest-deep"
                  >
                    Lire la prédication complète
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M7 17L17 7M9 7h8v8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ) : null}
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-5 py-2.5 text-xs font-bold text-forest transition hover:border-forest"
                >
                  philippekacou.org
                </a>
              </div>
            </section>

            <div className="mt-10 flex flex-col gap-5 border-t border-ink/10 pt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-soft">
                Partager cet extrait
              </p>
              <ShareLinks url={url} title={post.title} />
            </div>

            <nav
              aria-label="Navigation entre les articles"
              className="mt-12 grid gap-4 border-t border-ink/10 pt-8 sm:grid-cols-2"
            >
              {older ? (
                <Link
                  href={`/posts/${older.slug}/`}
                  className="group rounded-2xl border border-ink/10 bg-cream p-5 transition hover:border-forest"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                    Extrait précédent
                  </span>
                  <span className="mt-2 block font-display text-lg font-semibold leading-tight text-ink transition group-hover:text-forest">
                    {older.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {newer ? (
                <Link
                  href={`/posts/${newer.slug}/`}
                  className="group rounded-2xl border border-ink/10 bg-cream p-5 text-right transition hover:border-forest sm:text-right"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                    Extrait suivant
                  </span>
                  <span className="mt-2 block font-display text-lg font-semibold leading-tight text-ink transition group-hover:text-forest">
                    {newer.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-ink/10 bg-cream p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest">
                  En bref
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                      Thème
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {category?.label ?? post.category}
                    </dd>
                  </div>
                  {post.source ? (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                        Prédication
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {post.source.sermon}
                      </dd>
                      {post.source.title ? (
                        <dd className="mt-1 text-ink-soft">
                          {post.source.title}
                        </dd>
                      ) : null}
                      {post.source.date ? (
                        <dd className="mt-1 text-ink-soft">
                          {formatLooseDate(post.source.date)}
                        </dd>
                      ) : null}
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                      Publication
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                      Lecture
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {post.readingTime} minute
                      {post.readingTime > 1 ? "s" : ""}
                    </dd>
                  </div>
                </dl>

                {post.keywords.length ? (
                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                      Mots-clés
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {post.keywords.map((keyword) => (
                        <li
                          key={keyword}
                          className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 text-[10px] font-medium text-ink-soft"
                        >
                          {keyword}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border border-forest/20 bg-forest p-6 text-paper">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-soft">
                  Texte original
                </p>
                <p className="mt-3 text-sm leading-7 text-paper/80">
                  Retrouvez l&apos;intégralité du Message, les prédications et
                  les enseignements sur le site officiel.
                </p>
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-paper underline decoration-paper/30 underline-offset-4 transition hover:decoration-paper"
                >
                  Visiter philippekacou.org
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M7 17L17 7M9 7h8v8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {related.length ? (
        <section className="mt-20 border-t border-ink/10 pt-12">
          <Container>
            <SectionHeading
              eyebrow="À lire aussi"
              title="Poursuivre la lecture"
              description="D'autres extraits sur le même thème ou dans la même veine."
              href={`/categories/${post.categorySlug}/`}
              linkLabel={`Tout le thème ${post.category}`}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <ArticleCard key={item.slug} post={item} index={index} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
