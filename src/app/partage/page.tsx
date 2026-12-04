import type { Metadata } from "next";

import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { Container } from "@/app/_components/container";
import { JsonLd } from "@/app/_components/json-ld";
import { PARTAGE_IMAGES } from "@/data/partage";
import { SITE_URL } from "@/lib/constants";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Images à partager — extraits du Message",
  description:
    "Images à partager : des extraits du livre du prophète Kacou Philippe, en images carrées prêtes à diffuser.",
  path: "/partage/",
});

export default function PartagePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", url: SITE_URL },
            { name: "Images à partager", url: `${SITE_URL}/partage/` },
          ]),
        ]}
      />

      <section className="pb-10 pt-10 sm:pb-14 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[{ name: "Accueil", href: "/" }, { name: "Images à partager" }]}
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
                Images à partager
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
                Extraits du livre en images
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft">
                Chapitres 1 à 10 et 170 à 183 — {PARTAGE_IMAGES.length} images
                carrées, prêtes à diffuser.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PARTAGE_IMAGES.map((image) => (
              <figure
                key={image.file}
                className="group overflow-hidden rounded-3xl border border-ink/10 bg-cream shadow-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={`Extrait ${image.label} — Media Chrétien`}
                  width={1080}
                  height={1080}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <span className="text-sm font-bold tracking-wide text-ink-soft">
                    {image.label}
                  </span>
                  <a
                    href={image.src}
                    download={image.file}
                    className="rounded-full bg-forest px-4 py-2 text-sm font-bold text-paper transition hover:bg-forest-deep"
                  >
                    Télécharger
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
