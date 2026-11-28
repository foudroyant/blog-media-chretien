import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { Container } from "@/app/_components/container";
import { JsonLd } from "@/app/_components/json-ld";
import { VideoCard } from "@/app/_components/video-card";
import { getAllVideos, getFeaturedVideo } from "@/data/videos";
import {
  OFFICIAL_URL,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/constants";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  videoCollectionJsonLd,
  videoJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Vidéos courtes — le Message en images",
  description:
    "Des vidéos courtes de 30 à 60 secondes pour découvrir les extraits du Message de Kacou Philippe, avec articles liés et livre gratuit.",
  path: "/videos/",
});

export default function VideosPage() {
  const videos = getAllVideos();
  const featured = getFeaturedVideo();

  return (
    <>
      <JsonLd
        data={[
          videoCollectionJsonLd(videos),
          ...videos.map((video) => videoJsonLd(video)),
          breadcrumbJsonLd([
            { name: "Accueil", url: SITE_URL },
            { name: "Vidéos courtes", url: `${SITE_URL}/videos/` },
          ]),
        ]}
      />

      <section className="pb-10 pt-10 sm:pb-14 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[{ name: "Accueil", href: "/" }, { name: "Vidéos courtes" }]}
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
                Vidéos courtes
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
                Le Message en motion design
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft">
                Des extraits forts, mis en images en 30 à 60 secondes, pour
                découvrir un article, aller à l&apos;essentiel et revenir au
                texte. Chaque vidéo est téléchargeable et renvoie vers le livre
                du prophète Kacou Philippe, disponible gratuitement.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="font-display text-6xl font-semibold leading-none text-forest lg:text-7xl">
                {videos.length}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
                vidéo{videos.length > 1 ? "s" : ""} disponible
                {videos.length > 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          {featured ? (
            <VideoCard video={featured} featured />
          ) : (
            <div className="rounded-3xl border border-ink/10 bg-cream p-10 text-center">
              <p className="font-display text-2xl text-ink">
                Les premières vidéos arrivent bientôt.
              </p>
            </div>
          )}

          {videos.length > 1 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos
                .filter((video) => video.slug !== featured?.slug)
                .map((video, index) => (
                  <VideoCard key={video.slug} video={video} index={index} />
                ))}
            </div>
          ) : null}
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="overflow-hidden rounded-4xl bg-forest text-paper">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-soft">
                  Le livre du prophète Kacou Philippe
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Le Message complet est disponible gratuitement.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/75">
                  Les vidéos sont des portes d&apos;entrée. Pour lire le livre
                  du prophète Kacou Philippe, écouter les prédications et
                  vérifier chaque citation, rendez-vous sur le site officiel.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-3 lg:col-span-5 lg:items-end">
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-bold text-forest transition hover:bg-amber-soft"
                >
                  Lire le livre gratuitement
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M7 17L17 7M9 7h8v8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-bold text-paper transition hover:border-paper"
                >
                  Échanger sur WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <p className="text-center text-xs leading-6 text-ink-soft">
            Les vidéos sont hébergées localement et chargées uniquement au clic.
            Source officielle :{" "}
            <Link
              href="/"
              className="font-semibold text-forest hover:underline"
            >
              Media Chrétien
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
