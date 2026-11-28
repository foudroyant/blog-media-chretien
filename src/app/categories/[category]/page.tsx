import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/app/_components/article-card";
import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { CategoryPill } from "@/app/_components/category-pill";
import { Container } from "@/app/_components/container";
import { JsonLd } from "@/app/_components/json-ld";
import { getAllCategories, getPostsByCategory } from "@/lib/api";
import { CATEGORIES, getCategory, SITE_URL } from "@/lib/constants";
import {
  breadcrumbJsonLd,
  buildCategoryMetadata,
  categoryUrl,
  collectionJsonLd,
} from "@/lib/seo";

type Params = {
  params: Promise<{
    category: string;
  }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { category } = await props.params;
  const definition = getCategory(category);

  if (!definition) {
    return {};
  }

  return buildCategoryMetadata(
    definition.label,
    definition.description,
    definition.slug,
  );
}

export default async function CategoryPage(props: Params) {
  const { category } = await props.params;
  const definition = getCategory(category);

  if (!definition) {
    notFound();
  }

  const posts = getPostsByCategory(category);
  const allCategories = getAllCategories().filter((item) => item.count > 0);
  const url = categoryUrl(category);

  return (
    <>
      <JsonLd
        data={[
          collectionJsonLd({
            name: `${definition.label} — articles et extraits`,
            description: definition.description,
            url,
            posts,
          }),
          breadcrumbJsonLd([
            { name: "Accueil", url: SITE_URL },
            { name: "Tous les articles", url: `${SITE_URL}/blogs/` },
            { name: definition.label, url },
          ]),
        ]}
      />

      <section className="pb-10 pt-10 sm:pb-14 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Accueil", href: "/" },
              { name: "Tous les articles", href: "/blogs/" },
              { name: definition.label },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
              Thème
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
              {definition.label}
            </h1>
            <p className="mt-5 text-base leading-8 text-ink-soft">
              {definition.description}
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
              {posts.length} extrait{posts.length > 1 ? "s" : ""}
            </p>
          </div>

          <nav aria-label="Autres thèmes" className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/blogs/"
              className="inline-flex items-center rounded-full border border-ink/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft transition hover:border-forest hover:text-forest"
            >
              Tous les articles
            </Link>
            {allCategories.map((item) => (
              <CategoryPill
                key={item.slug}
                slug={item.slug}
                label={`${item.label} (${item.count})`}
                tone={item.slug === category ? "solid" : "outline"}
              />
            ))}
          </nav>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <ArticleCard key={post.slug} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-ink/10 bg-cream p-10 text-center">
              <p className="font-display text-2xl text-ink">
                Aucun article dans ce thème pour le moment.
              </p>
              <Link
                href="/blogs/"
                className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-bold text-paper"
              >
                Voir tous les articles
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
