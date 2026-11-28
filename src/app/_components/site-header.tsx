import Link from "next/link";

import { LogoMark } from "@/app/_components/logo-mark";
import { MobileNav } from "@/app/_components/mobile-nav";
import { Container } from "@/app/_components/container";
import { NAV_LINKS, OFFICIAL_URL, SITE_NAME } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
          >
            <LogoMark className="transition-transform duration-300 ease-editorial group-hover:rotate-12" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold tracking-tight text-ink">
                {SITE_NAME}
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
                Extraits du Message
              </span>
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition hover:bg-paper-deep hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={OFFICIAL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest"
            >
              philippekacou.org
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
