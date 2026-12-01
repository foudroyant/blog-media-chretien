"use client";

import { useState } from "react";

export function CopyEndpoint({ endpoint }: { endpoint: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(endpoint);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-ink/10 bg-ink p-6 text-paper sm:flex-row sm:items-center">
      <code className="min-w-0 flex-1 break-all font-mono text-sm text-amber-soft">
        {endpoint}
      </code>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 rounded-full bg-cream px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-amber-soft"
      >
        {copied ? "Copié !" : "Copier l'adresse"}
      </button>
    </div>
  );
}
