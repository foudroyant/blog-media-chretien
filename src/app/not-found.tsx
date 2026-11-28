import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/app/_components/container";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-forest">
            Erreur 404
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-none tracking-tight text-ink sm:text-7xl">
            Page introuvable
          </h1>
          <p className="mt-6 text-base leading-8 text-ink-soft">
            Cette page n&apos;existe pas ou a été déplacée. Vous pouvez revenir à
            l&apos;accueil ou parcourir tous les extraits.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-bold text-paper transition hover:bg-forest-deep"
            >
              Retour à l&apos;accueil
            </Link>
            <Link
              href="/blogs/"
              className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
            >
              Tous les articles
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
