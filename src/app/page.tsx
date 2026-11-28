import type { Metadata } from "next";
import Link from "next/link";

import { ArticleArtwork } from "@/app/_components/article-artwork";
import { ArticleCard } from "@/app/_components/article-card";
import { Container } from "@/app/_components/container";
import { JsonLd } from "@/app/_components/json-ld";
import { SectionHeading } from "@/app/_components/section-heading";
import { VideoCard } from "@/app/_components/video-card";
import { getAllCategories, getAllPosts, getFeaturedPosts } from "@/lib/api";
import { getFeaturedVideo } from "@/data/videos";
import {
  OFFICIAL_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/constants";
import { blogJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "fr_FR",
    type: "website",
  },
};

export default function HomePage() {
  const posts = getAllPosts();
  const featured = getFeaturedPosts(1)[0] ?? posts[0];
  const latest = posts
    .filter((post) => post.slug !== featured?.slug)
    .slice(0, 6);
  const categories = getAllCategories().filter((category) => category.count > 0);
  const featuredVideo = getFeaturedVideo();

  return (
    <>
      <JsonLd data={blogJsonLd(posts)} />

      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-amber-soft/20 blur-3xl"
        />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-cream px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                Le blog de {SITE_NAME}
              </p>

              <h1 className="mt-7 max-w-3xl font-display text-[2.7rem] font-semibold leading-[0.98] tracking-tight text-ink text-balance sm:text-6xl lg:text-[4.35rem]">
                Des extraits du Message, pour{" "}
                <span className="text-forest">lire, méditer</span> et partager.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">
                Des textes courts et fidèles, tirés du Message du prophète
                Kacou Philippe. Chaque extrait traite d&apos;un seul point,
                cite sa source et renvoie au texte original.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/blogs/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-bold text-paper shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-soft"
                >
                  Découvrir les articles
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-bold text-ink transition duration-300 hover:border-forest hover:text-forest"
                >
                  Site officiel
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-ink/10 pt-6">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                    Extraits
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                    {posts.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                    Thèmes
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                    {categories.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                    Sources
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                    citées
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:ml-auto">
                <div className="aspect-[4/5] overflow-hidden rounded-4xl shadow-soft">
                  <ArticleArtwork
                    variant="light"
                    label="Matthieu 25:6"
                    reference="Le Cri de minuit"
                    showNumber={false}
                  />
                </div>
                <div className="relative -mt-16 ml-5 mr-5 rounded-3xl border border-ink/10 bg-paper/95 p-5 shadow-card backdrop-blur sm:-mt-20 sm:p-6">
                  <p className="font-display text-lg leading-snug text-ink sm:text-xl">
                    « Comme les prophètes de la Bible, en avril 1993, moi{" "}
                    <strong className="font-semibold text-forest">
                      Kacou Philippe
                    </strong>
                    , je reçois en vision la visitation d&apos;un Ange… »
                  </p>
                  <Link
                    href="/posts/les-visions-de-1993/"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-forest transition hover:gap-3"
                  >
                    Lire le récit
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {featured ? (
        <section className="pb-16 sm:pb-20">
          <Container>
            <SectionHeading
              eyebrow="À la une"
              title="L'extrait à découvrir"
              description="Un texte choisi pour entrer dans le Message, avec sa référence et son contexte."
              href="/blogs/"
              linkLabel="Tous les articles"
            />
            <ArticleCard post={featured} featured />
          </Container>
        </section>
      ) : null}

      <section className="pb-16 sm:pb-20">
        <Container>
          <SectionHeading
            eyebrow="Derniers articles"
            title="À lire en ce moment"
            description="Des extraits récents, chacun centré sur un point précis du Message."
            href="/blogs/"
            linkLabel="Voir la bibliothèque"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post, index) => (
              <ArticleCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {featuredVideo ? (
        <section className="pb-16 sm:pb-20">
          <Container>
            <SectionHeading
              eyebrow="Vidéos courtes"
              title="Le Message en motion design"
              description="Des extraits forts en 30 secondes, à regarder, à télécharger et à partager."
              href="/videos/"
              linkLabel="Toutes les vidéos"
            />
            <VideoCard video={featuredVideo} featured />
          </Container>
        </section>
      ) : null}

      <section id="themes" className="scroll-mt-24 pb-16 sm:pb-20">
        <Container>
          <SectionHeading
            eyebrow="Explorer"
            title="Les thèmes du Message"
            description="La sainteté, les dons spirituels, la consécration, la prophétie, la vie de l'Église et l'espérance."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}/`}
                className="group flex min-h-[9.5rem] flex-col justify-between rounded-2xl border border-ink/10 bg-cream p-5 transition duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-paper hover:shadow-soft"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-xl font-semibold leading-tight">
                    {category.label}
                  </span>
                  <span className="rounded-full border border-current/20 px-2 py-0.5 text-[10px] font-bold tabular-nums opacity-60">
                    {category.count}
                  </span>
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] opacity-70 transition group-hover:gap-3 group-hover:opacity-100">
                  Explorer
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="overflow-hidden rounded-4xl bg-forest text-paper">
            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-amber-soft">
                  Notre approche
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
                  Un blog de lecture, pas un substitut au Message.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-paper/75">
                  Media Chrétien rassemble des extraits courts pour faciliter la
                  lecture et le partage. Le site officiel reste la référence
                  complète du Message et des enseignements.
                </p>
                <Link
                  href="/a-propos/"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-bold text-forest transition hover:bg-amber-soft"
                >
                  En savoir plus
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
                {[
                  {
                    number: "01",
                    title: "Fidélité au texte",
                    text: "Les extraits sont repris tels quels, sans interprétation ni reformulation doctrinale.",
                  },
                  {
                    number: "02",
                    title: "Sources citées",
                    text: "Chaque article indique la prédication, la date et le lien vers le texte original.",
                  },
                  {
                    number: "03",
                    title: "Lecture paisible",
                    text: "Un point par article, une typographie claire et un partage simple.",
                  },
                ].map((item) => (
                  <div key={item.number} className="border-t border-paper/20 pt-5">
                    <span className="font-mono text-xs text-amber-soft">
                      {item.number}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-paper/70">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-ink/10 bg-cream px-6 py-8 sm:flex-row sm:items-center sm:px-9">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest">
                Restons en contact
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Recevez et partagez les nouveaux extraits.
              </h2>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-bold text-paper transition hover:bg-forest-deep"
            >
              Discuter sur WhatsApp
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
