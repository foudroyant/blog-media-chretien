import Link from "next/link";

import { Container } from "@/app/_components/container";
import { LogoMark } from "@/app/_components/logo-mark";
import {
  CATEGORIES,
  FACEBOOK_URL,
  OFFICIAL_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  WHATSAPP_URL,
} from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-paper-deep/60">
      <Container>
        <div className="grid gap-12 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <LogoMark />
              <span className="font-display text-2xl font-semibold tracking-tight text-ink">
                {SITE_NAME}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink-soft">
              {SITE_DESCRIPTION}
            </p>
            <p className="mt-5 max-w-sm text-xs leading-6 text-ink-soft/80">
              Blog indépendant. Le texte source et l&apos;ensemble du Message
              sont disponibles sur{" "}
              <a
                href={OFFICIAL_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
              >
                philippekacou.org
              </a>
              .
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-soft">
              <li>
                <Link href="/" className="transition hover:text-forest">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/blogs/" className="transition hover:text-forest">
                  Tous les articles
                </Link>
              </li>
              <li>
                <Link href="/videos/" className="transition hover:text-forest">
                  Vidéos courtes
                </Link>
              </li>
              <li>
                <Link href="/partage/" className="transition hover:text-forest">
                  Images à partager
                </Link>
              </li>
              <li>
                <Link href="/chatbots/" className="transition hover:text-forest">
                  ChatGPT &amp; Claude
                </Link>
              </li>
              <li>
                <Link href="/a-propos/" className="transition hover:text-forest">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/mentions/" className="transition hover:text-forest">
                  Mentions &amp; sources
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
              Thèmes
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-soft">
              {CATEGORIES.slice(0, 5).map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/categories/${category.slug}/`}
                    className="transition hover:text-forest"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-soft">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-forest"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-forest"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-forest"
                >
                  Site officiel
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink/10 py-7 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Tous droits réservés.
          </p>
          <p>
            Textes cités :{" "}
            <a
              href={OFFICIAL_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-forest hover:underline"
            >
              Message du prophète Kacou Philippe
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
