import type { FaqItem } from "@/interfaces/post";

export function Faq({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;

  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((item, index) => (
        <details key={item.question} className="group py-5" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left">
            <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/15 text-forest transition group-open:rotate-45 group-open:border-forest group-open:bg-forest group-open:text-paper"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-[0.98rem] leading-7 text-ink-soft">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
