import type { Metadata } from "next";

import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { Container } from "@/app/_components/container";
import { JsonLd } from "@/app/_components/json-ld";
import {
  OFFICIAL_URL,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/constants";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mentions & sources",
  description:
    "Mentions, sources des textes, propriété intellectuelle et données personnelles du blog Media Chrétien. Transparence sur l'usage des extraits.",
  path: "/mentions/",
});

export default function MentionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: SITE_URL },
          { name: "Mentions & sources", url: `${SITE_URL}/mentions/` },
        ])}
      />

      <section className="pb-16 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[{ name: "Accueil", href: "/" }, { name: "Mentions & sources" }]}
          />

          <div className="mt-8 max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
              Informations
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl">
              Mentions &amp; sources
            </h1>
            <p className="mt-5 text-base leading-8 text-ink-soft">
              Transparence sur l&apos;origine des textes, leur usage et le
              fonctionnement du blog.
            </p>
          </div>

          <div className="mt-12 max-w-3xl space-y-10 text-sm leading-7 text-ink-soft sm:text-base">
            <section>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Éditeur du blog
              </h2>
              <p className="mt-3">
                {SITE_NAME} est un blog indépendant de lecture et de partage. Il
                ne se présente pas comme le site officiel du Message ni comme
                une assemblée.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Sources des textes
              </h2>
              <p className="mt-3">
                Les articles sont des extraits du Message du prophète Kacou
                Philippe. Chaque page indique la prédication source, la date,
                les numéros d&apos;extraits et un lien vers le texte original.
              </p>
              <p className="mt-3">
                Le site de référence est{" "}
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-forest underline decoration-forest/30 underline-offset-4"
                >
                  philippekacou.org
                </a>
                . En cas de divergence, le texte officiel prévaut.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Propriété intellectuelle
              </h2>
              <p className="mt-3">
                Les textes cités restent la propriété de leurs auteurs et
                ayants droit. Ils sont reproduits dans un but de lecture, de
                citation et de partage, avec mention de la source. Le design, le
                code et les composants du blog sont propres à {SITE_NAME}.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Données personnelles
              </h2>
              <p className="mt-3">
                Le blog est entièrement statique. Il ne propose ni compte
                utilisateur, ni commentaire, ni formulaire de collecte, et
                n&apos;utilise pas de cookie publicitaire ou de traceur
                analytics.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Contact
              </h2>
              <p className="mt-3">
                Pour signaler une erreur de citation, proposer un extrait ou
                échanger sur le blog, vous pouvez nous écrire sur{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-forest underline decoration-forest/30 underline-offset-4"
                >
                  WhatsApp
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
