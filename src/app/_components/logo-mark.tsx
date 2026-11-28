import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-forest text-paper",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
        <circle cx="20" cy="20" r="5.5" fill="currentColor" />
        {Array.from({ length: 8 }).map((_, index) => {
          const angle = (Math.PI * 2 * index) / 8;
          return (
            <line
              key={index}
              x1={20 + Math.cos(angle) * 9}
              y1={20 + Math.sin(angle) * 9}
              x2={20 + Math.cos(angle) * 14.5}
              y2={20 + Math.sin(angle) * 14.5}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.8"
            />
          );
        })}
      </svg>
    </span>
  );
}
