import Link from "next/link";
import type { CSSProperties } from "react";

import { LazyVideo } from "@/app/_components/lazy-video";
import type { VideoItem } from "@/data/videos";
import { cn, formatDate } from "@/lib/utils";

type Props = {
  video: VideoItem;
  featured?: boolean;
  index?: number;
};

export function VideoCard({ video, featured = false, index = 0 }: Props) {
  const articleHref = `/posts/${video.articleSlug}/`;
  const landscape = video.width > video.height;
  const portrait = video.height / video.width > 1.2;

  return (
    <article
      className={cn(
        "group reveal overflow-hidden rounded-4xl border border-ink/10 bg-cream shadow-card",
        featured
          ? "grid lg:grid-cols-[1.05fr_0.95fr]"
          : "flex h-full flex-col",
      )}
      style={{ "--delay": `${index * 70}ms` } as CSSProperties}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-forest",
          featured
            ? landscape
              ? "min-h-[320px] lg:min-h-[520px]"
              : "aspect-[4/5] min-h-[320px] max-h-[720px]"
            : landscape
              ? "aspect-video"
              : portrait
                ? "aspect-[9/16]"
                : "aspect-[4/5]",
        )}
      >
        <LazyVideo
          src={video.src}
          poster={video.poster}
          title={video.title}
          width={video.width}
          height={video.height}
          playLabel={`${video.durationLabel} · ${video.sourceLabel}`}
        />
      </div>

      <div className={cn("flex flex-1 flex-col p-6 sm:p-8", featured && "lg:p-10")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-forest px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-paper">
            Vidéo courte
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
            {video.durationLabel} · {video.sourceLabel}
          </span>
        </div>

        <h3
          className={cn(
            "mt-5 font-display font-semibold leading-[1.08] tracking-tight text-ink text-balance",
            featured ? "text-3xl sm:text-4xl" : "text-2xl",
          )}
        >
          <Link
            href={articleHref}
            className="transition-colors hover:text-forest"
          >
            {video.title}
          </Link>
        </h3>

        <p className="mt-4 text-sm leading-7 text-ink-soft">
          {video.description}
        </p>

        <p className="mt-4 text-xs leading-6 text-ink-soft">
          Le livre du prophète Kacou Philippe est disponible{" "}
          <a
            href={video.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
          >
            gratuitement sur philippekacou.org
          </a>
          .
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
          <time
            dateTime={video.publishedAt}
            className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft"
          >
            {formatDate(video.publishedAt)}
          </time>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={articleHref}
              className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:gap-3"
            >
              Lire l&apos;article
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
            <a
              href={video.src}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3.5 py-2 text-[11px] font-bold text-ink-soft transition hover:border-forest hover:text-forest"
            >
              Télécharger
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
