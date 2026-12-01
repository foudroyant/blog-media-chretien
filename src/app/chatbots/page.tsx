import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/app/_components/breadcrumbs";
import { Container } from "@/app/_components/container";
import { CopyEndpoint } from "@/app/_components/copy-endpoint";
import { Faq } from "@/app/_components/faq";
import { JsonLd } from "@/app/_components/json-ld";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
} from "@/lib/seo";

const ENDPOINT = `${SITE_URL}/api/mcp/`;

export const metadata: Metadata = buildPageMetadata({
  title: "Utiliser Media Chrétien dans ChatGPT et Claude",
  description:
    "Connectez les prédications du prophète Kacou Philippe à ChatGPT ou Claude, sans compte ni authentification : interrogez les textes depuis votre chatbot.",
  path: "/chatbots/",
});

const faq = [
  {
    question: "Faut-il un compte ou une clé pour connecter le plugin ?",
    answer:
      "Non. Le serveur est public et en lecture seule : ni compte, ni clé, ni authentification. Il ne voit que les questions envoyées et renvoie des extraits avec la source officielle.",
  },
  {
    question: "Que peut faire le chatbot avec ce plugin ?",
    answer:
      "Lister les prédications hébergées, lire leurs paragraphes et y rechercher une expression. Il ne peut rien modifier : tous les outils sont en lecture seule.",
  },
  {
    question: "Les textes sont-ils complets et fidèles ?",
    answer:
      "Les paragraphes sont repris tels quels. Chaque réponse cite l'URL du texte officiel sur philippekacou.org pour vérification.",
  },
  {
    question: "ChatGPT gratuit, est-ce pris en charge ?",
    answer:
      "Non : OpenAI réserve les serveurs MCP personnalisés aux comptes Plus/Pro (avec developer mode) et aux espaces Business, Enterprise et Edu. Claude accepte le connecteur dès l'offre gratuite.",
  },
];

const stepsClaude = [
  "Ouvrez Customize > Connectors > Add custom connector.",
  "Nom : Media Chrétien.",
  "Collez l'adresse ci-dessus comme URL du serveur.",
  "Authentification : No sign in, puis Add.",
  "Activez le connecteur dans la conversation via + > Connectors.",
];

const stepsChatgpt = [
  "Ouvrez Plugins > + > Add custom MCP server.",
  "Nom : Media Chrétien.",
  "Collez l'adresse ci-dessus comme Server URL.",
  "Authentication : No authentication, acceptez l'avertissement, Create as a plugin.",
  "Installez le plugin et invoquez-le avec @ dans un chat.",
];

export default function ChatbotsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", url: SITE_URL },
            { name: "Chatbots", url: `${SITE_URL}/chatbots/` },
          ]),
          faqJsonLd(faq),
        ]}
      />

      <section className="pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Container>
          <Breadcrumbs
            items={[{ name: "Accueil", href: "/" }, { name: "Chatbots" }]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest">
                Plugin gratuit · sans compte
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
                Interrogez les prédications depuis ChatGPT et Claude
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">
                {SITE_NAME} expose les prédications du prophète Kacou Philippe
                sous forme de plugin : votre chatbot peut les lister, les lire
                et y rechercher une expression, avec la source officielle à
                chaque réponse.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-ink/10 bg-cream p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                  Adresse du serveur
                </p>
                <p className="mt-3 font-display text-2xl leading-tight text-ink">
                  Copiez, collez, c&apos;est connecté.
                </p>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  Aucune clé, aucun mot de passe. Lecture seule.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <CopyEndpoint endpoint={ENDPOINT} />
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-ink/10 bg-cream p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                Claude · dès l&apos;offre gratuite
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                Connecter à Claude
              </h2>
              <ol className="mt-5 space-y-3 text-sm leading-7 text-ink-soft">
                {stepsClaude.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-display text-lg font-semibold text-forest">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-ink/10 bg-cream p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
                ChatGPT · Plus/Pro ou workspace
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                Connecter à ChatGPT
              </h2>
              <ol className="mt-5 space-y-3 text-sm leading-7 text-ink-soft">
                {stepsChatgpt.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-display text-lg font-semibold text-forest">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Lister",
                text: "Toutes les prédications hébergées, avec numéro et titre.",
              },
              {
                title: "Lire",
                text: "Les paragraphes page par page, sans reformulation.",
              },
              {
                title: "Rechercher",
                text: "Une expression exacte, avec le numéro de paragraphe.",
              },
              {
                title: "Vérifier",
                text: "Chaque extrait renvoie au texte officiel en ligne.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-ink/10 bg-cream p-6"
              >
                <h3 className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <Faq items={faq} />
          <p className="mt-8 text-sm leading-6 text-ink-soft">
            Détails techniques :{" "}
            <Link
              href="/a-propos/"
              className="font-semibold text-forest underline underline-offset-4"
            >
              à propos du projet
            </Link>
            . Texte officiel : philippekacou.org.
          </p>
        </Container>
      </section>
    </>
  );
}
