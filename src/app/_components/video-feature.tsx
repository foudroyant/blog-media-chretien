import Link from "next/link";

import { LazyVideo } from "@/app/_components/lazy-video";
import type { VideoItem } from "@/data/videos";

export function VideoFeature({ video }: { video: VideoItem }) {
  const landscape = video.width > video.height;
  return (
    <section className="mt-12 overflow-hidden rounded-4xl border border-ink/10 bg-cream shadow-card">
      <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
        <div
          className={`relative min-h-[320px] min-w-0 overflow-hidden bg-forest lg:aspect-auto ${
            landscape ? "aspect-video" : "aspect-[4/5]"
          }`}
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

        <div className="flex min-w-0 flex-col justify-center p-6 sm:p-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
            Version vidéo · {video.durationLabel}
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
            Regarder l&apos;extrait en motion design
          </h2>
          <p className="mt-4 text-sm leading-7 text-ink-soft">
            {video.description}
          </p>
          <p className="mt-3 text-xs leading-6 text-ink-soft">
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
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/videos/"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-paper transition hover:bg-forest-deep"
            >
              Toutes les vidéos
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
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-bold text-ink-soft transition hover:border-forest hover:text-forest"
            >
              Télécharger la vidéo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
