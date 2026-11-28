import Link from "next/link";

import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  label: string;
  tone?: "solid" | "soft" | "outline";
  className?: string;
};

const tones = {
  solid:
    "bg-forest text-paper hover:bg-forest-deep border border-transparent",
  soft: "bg-paper-deep text-forest hover:bg-amber-soft/60 border border-transparent",
  outline:
    "bg-transparent text-ink-soft hover:border-forest hover:text-forest border border-ink/15",
};

export function CategoryPill({
  slug,
  label,
  tone = "soft",
  className,
}: Props) {
  return (
    <Link
      href={`/categories/${slug}/`}
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition duration-300",
        tones[tone],
        className,
      )}
    >
      {label}
    </Link>
  );
}
