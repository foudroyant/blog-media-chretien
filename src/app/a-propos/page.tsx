import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { Container } from "@/app/_components/container";
import { Faq } from "@/app/_components/faq";
import { JsonLd } from "@/app/_components/json-ld";
import {
  FACEBOOK_URL,
  OFFICIAL_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL,
} from "@/lib/constants";
import {
  aboutJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "À propos",
  description:
    "Media Chrétien publie des extraits courts et fidèles du Message du prophète Kacou Philippe. Un point par article, sources citées, sans interprétation.",
  path: "/a-propos/",
});

const faq = [
  {
    question: "Qui est à l'origine des textes publiés ?",
    answer:
      "Les textes publiés sont des extraits du Message du prophète Kacou Philippe. Ils sont repris tels quels et attribués à leur prédication source.",
  },
  {
    question: "Les articles sont-ils des interprétations ?",
    answer:
      "Non. Chaque article reprend un passage et le cite. Aucune interprétation personnelle ni reformulation doctrinale n'est ajoutée.",
  },
  {
    question: "Où lire le Message complet ?",
    answer:
      "Le site officiel philippekacou.org met à disposition l'ensemble du Message, des prédications et des enseignements.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          aboutJsonLd(),
          breadcrumbJsonLd([
            { name: "Accueil", url: SITE_URL },
            { name: "À propos", url: `${SITE_URL}/a-propos/` },
          ]),
          faqJsonLd(faq),
        ]}
      />

      <section className="pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[{ name: "Accueil", href: "/" }, { name: "À propos" }]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
                Le projet
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
                À propos de {SITE_NAME}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">
                {SITE_DESCRIPTION}
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-ink/10 bg-cream p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                  Principe éditorial
                </p>
                <p className="mt-3 font-display text-2xl leading-tight text-ink">
                  Clarté, fidélité, sobriété.
                </p>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  Un seul point par article. Le texte source toujours cité.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Fidélité au texte",
                text: "Les extraits sont repris mot pour mot. Nous ne modifions ni le sens ni la formulation.",
              },
              {
                title: "Un point par article",
                text: "Chaque page traite d'un seul sujet pour une lecture claire, courte et partageable.",
              },
              {
                title: "Sources citées",
                text: "La prédication, sa date, les numéros d'extraits et le lien original sont indiqués.",
              },
              {
                title: "Sans interprétation",
                text: "Aucun commentaire doctrinal personnel n'est ajouté au texte publié.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-ink/10 bg-cream p-6"
              >
                <h2 className="font-display text-xl font-semibold leading-tight text-ink">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                Ce que ce blog n&apos;est pas
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
                Un relais de lecture, pas une source de doctrine.
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-7 text-ink-soft sm:text-base">
                <p>
                  Media Chrétien ne remplace pas le site officiel, les
                  assemblées ni la lecture complète du Message. Il propose des
                  portes d&apos;entrée courtes pour faciliter la découverte, la
                  méditation et le partage.
                </p>
                <p>
                  Les titres, descriptions et questions fréquentes servent à
                  organiser la lecture. Ils ne constituent pas un enseignement
                  ajouté au texte cité.
                </p>
              </div>
              <Link
                href="/blogs/"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-paper transition hover:bg-forest-deep"
              >
                Parcourir les extraits
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-4xl bg-forest p-7 text-paper sm:p-9">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-soft">
                  Site officiel
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  Le Message complet et les prédications.
                </h2>
                <p className="mt-4 text-sm leading-7 text-paper/75">
                  Pour vérifier une citation, écouter une prédication ou lire le
                  Message dans son intégralité, rendez-vous sur le site
                  officiel.
                </p>
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-bold text-forest transition hover:bg-amber-soft"
                >
                  philippekacou.org
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                Questions fréquentes
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
                En savoir plus sur le blog
              </h2>
              <p className="mt-4 text-sm leading-7 text-ink-soft">
                Une question sur le fonctionnement du blog ou sur les sources ?
                Écrivez-nous.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-paper transition hover:bg-forest-deep"
                >
                  WhatsApp
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Faq items={faq} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
