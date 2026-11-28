import Link from "next/link";
import type { CSSProperties } from "react";

import { ArticleArtwork } from "@/app/_components/article-artwork";
import { CategoryPill } from "@/app/_components/category-pill";
import type { Post } from "@/interfaces/post";
import { cn, formatDate } from "@/lib/utils";

type Props = {
  post: Post;
  featured?: boolean;
  index?: number;
};

export function ArticleCard({ post, featured = false, index = 0 }: Props) {
  const artwork = (
    <ArticleArtwork
      variant={post.illustration}
      label={post.source?.sermon ?? post.category}
      reference={post.scripture}
      className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
    />
  );

  if (featured) {
    return (
      <article
        className="group reveal grid overflow-hidden rounded-4xl border border-ink/10 bg-cream shadow-card lg:grid-cols-[1.08fr_0.92fr]"
        style={{ "--delay": `${index * 70}ms` } as CSSProperties}
      >
        <Link
          href={`/posts/${post.slug}/`}
          className="relative block min-h-[300px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-inset lg:min-h-[460px]"
          aria-label={`Lire : ${post.title}`}
        >
          {artwork}
        </Link>

        <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <CategoryPill
                slug={post.categorySlug}
                label={post.category}
                tone="solid"
              />
              <span className="text-xs font-medium text-ink-soft">
                {post.readingTime} min de lecture
              </span>
            </div>

            <h3 className="mt-6 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-ink text-balance sm:text-4xl lg:text-[2.9rem]">
              <Link
                href={`/posts/${post.slug}/`}
                className="transition-colors hover:text-forest"
              >
                {post.title}
              </Link>
            </h3>

            <p className="mt-5 max-w-xl text-[0.98rem] leading-7 text-ink-soft sm:text-base">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
            <time
              dateTime={post.date}
              className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft"
            >
              {formatDate(post.date)}
            </time>
            <Link
              href={`/posts/${post.slug}/`}
              className="inline-flex items-center gap-2 text-sm font-bold text-forest transition group-hover:gap-3"
            >
              Lire l&apos;extrait
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group reveal flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-cream shadow-card transition duration-500 ease-editorial hover:-translate-y-1 hover:shadow-soft"
      style={{ "--delay": `${index * 60}ms` } as CSSProperties}
    >
      <Link
        href={`/posts/${post.slug}/`}
        className="relative block aspect-[16/10] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-inset"
        aria-label={`Lire : ${post.title}`}
      >
        {artwork}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <CategoryPill
            slug={post.categorySlug}
            label={post.category}
            tone="soft"
          />
          <span className="text-[11px] font-medium text-ink-soft">
            {post.readingTime} min
          </span>
        </div>

        <h3 className="mt-4 font-display text-[1.45rem] font-semibold leading-[1.15] tracking-tight text-ink text-balance">
          <Link
            href={`/posts/${post.slug}/`}
            className="transition-colors hover:text-forest"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink-soft">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
          <time
            dateTime={post.date}
            className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft"
          >
            {formatDate(post.date)}
          </time>
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-forest transition duration-300",
              "group-hover:border-forest group-hover:bg-forest group-hover:text-paper",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
