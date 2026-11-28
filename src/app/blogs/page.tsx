import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/app/_components/article-card";
import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { CategoryPill } from "@/app/_components/category-pill";
import { Container } from "@/app/_components/container";
import { JsonLd } from "@/app/_components/json-ld";
import { getAllCategories, getAllPosts, getArchive } from "@/lib/api";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  absoluteUrl,
  blogJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  collectionJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tous les articles",
  description:
    "Parcourez tous les extraits du Message du prophète Kacou Philippe : sainteté, consécration, dons spirituels, prophétie, vie de l'Église et espérance.",
  path: "/blogs/",
});

export default function BlogsPage() {
  const posts = getAllPosts();
  const archive = getArchive();
  const categories = getAllCategories().filter((category) => category.count > 0);

  return (
    <>
      <JsonLd
        data={[
          blogJsonLd(posts),
          collectionJsonLd({
            name: "Tous les articles",
            description: SITE_DESCRIPTION,
            url: `${SITE_URL}/blogs/`,
            posts,
          }),
          breadcrumbJsonLd([
            { name: "Accueil", url: SITE_URL },
            { name: "Tous les articles", url: `${SITE_URL}/blogs/` },
          ]),
        ]}
      />

      <section className="pb-10 pt-10 sm:pb-14 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Accueil", href: "/" },
              { name: "Tous les articles" },
            ]}
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
                Bibliothèque
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
                Tous les articles
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft">
                {posts.length} extraits du Message, classés par date et par
                thème. Chaque article traite d&apos;un seul point et cite sa
                prédication source.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="font-display text-6xl font-semibold leading-none text-forest lg:text-7xl">
                {posts.length}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
                extraits disponibles
              </p>
            </div>
          </div>

          <nav aria-label="Filtrer par thème" className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/blogs/"
              className="inline-flex items-center rounded-full bg-forest px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-paper"
            >
              Tous
            </Link>
            {categories.map((category) => (
              <CategoryPill
                key={category.slug}
                slug={category.slug}
                label={`${category.label} (${category.count})`}
                tone="outline"
              />
            ))}
          </nav>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="space-y-14">
            {archive.map((group) => (
              <section key={group.year} aria-labelledby={`annee-${group.year}`}>
                <div className="mb-6 flex items-end justify-between gap-4 border-b border-ink/10 pb-4">
                  <h2
                    id={`annee-${group.year}`}
                    className="font-display text-3xl font-semibold tracking-tight text-ink"
                  >
                    {group.year}
                  </h2>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
                    {group.posts.length} article
                    {group.posts.length > 1 ? "s" : ""}
                  </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.posts.map((post, index) => (
                    <ArticleCard
                      key={post.slug}
                      post={post}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {posts.length === 0 ? (
            <div className="rounded-3xl border border-ink/10 bg-cream p-10 text-center">
              <p className="font-display text-2xl text-ink">
                Aucun article pour le moment.
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                Les premiers extraits seront publiés prochainement.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-bold text-paper"
              >
                Retour à l&apos;accueil
              </Link>
            </div>
          ) : null}
        </Container>
      </section>

      <p className="sr-only">
        {SITE_NAME} — bibliothèque d&apos;extraits du Message de Kacou Philippe.
        Source officielle : {absoluteUrl("/")}
      </p>
    </>
  );
}
