"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type Props = {
  src: string;
  poster: string;
  title: string;
  width: number;
  height: number;
  className?: string;
  playLabel?: string;
};

export function LazyVideo({
  src,
  poster,
  title,
  width,
  height,
  className,
  playLabel = "Lire la vidéo",
}: Props) {
  const [playing, setPlaying] = useState(false);
  const fit = width > height ? "object-contain" : "object-cover";

  if (playing) {
    return (
      <video
        className={cn("h-full w-full bg-forest", fit, className)}
        src={src}
        poster={poster}
        width={width}
        height={height}
        controls
        autoPlay
        playsInline
        preload="metadata"
      >
        Votre navigateur ne prend pas en charge la vidéo.
      </video>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Lire la vidéo : ${title}`}
      className={cn(
        "group relative block h-full w-full overflow-hidden bg-forest text-left",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        loading="lazy"
        width={width}
        height={height}
        className={cn(
          "h-full w-full transition duration-700 ease-editorial group-hover:scale-[1.03]",
          fit,
        )}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-transparent"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper text-forest shadow-soft transition duration-300 group-hover:scale-105 group-hover:bg-amber-soft">
          <svg
            viewBox="0 0 24 24"
            className="ml-1 h-6 w-6"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5.14v13.72c0 .86.94 1.39 1.68.94l10.2-6.86a1.1 1.1 0 0 0 0-1.88L9.68 4.2A1.1 1.1 0 0 0 8 5.14Z" />
          </svg>
        </span>
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
        {playLabel}
      </span>
    </button>
  );
}
