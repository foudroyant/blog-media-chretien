import { createMcpHandler } from "mcp-handler";
import { z } from "zod";

import { SERMONS, getSermonBySlug } from "@/data/sermons";

const MAX_SNIPPET = 320;
const MAX_READ = 12;

function fold(s: string): { text: string; map: number[] } {
  let text = "";
  const map: number[] = [];
  const chars = [...s];
  for (let i = 0; i < chars.length; i++) {
    const f = chars[i]
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
    for (const c of f) {
      text += c;
      map.push(i);
    }
  }
  return { text, map };
}

function snippet(text: string, index: number, radius = 90): string {
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + radius);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < text.length ? "…" : "";
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
}

const handler = createMcpHandler((server) => {
  server.registerTool(
    "list_sermons",
    {
      title: "Lister les prédications",
      description:
        "Lister les prédications hébergées (numéro, titre, nombre de paragraphes).",
      inputSchema: z.object({}),
    },
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify(
            SERMONS.map((s) => ({
              slug: s.slug,
              number: s.number,
              title: s.title,
              preachedOn: s.preachedOn,
              preachedAt: s.preachedAt,
              paragraphs: s.paragraphs.length,
              sourceUrl: s.sourceUrl,
            })),
          ),
        },
      ],
    }),
  );

  server.registerTool(
    "sermon_info",
    {
      title: "Info prédication",
      description:
        "Métadonnées d'une prédication : titre, date, lieu, source officielle.",
      inputSchema: z.object({
        slug: z
          .string()
          .describe("Identifiant, ex. kacou-17-la-confession-publique"),
      }),
    },
    async ({ slug }) => {
      const sermon = getSermonBySlug(slug);
      if (!sermon) {
        return {
          content: [{ type: "text", text: `Prédication inconnue : ${slug}` }],
          isError: true,
        };
      }
      const { paragraphs, ...meta } = sermon;
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ ...meta, paragraphs: paragraphs.length }),
          },
        ],
      };
    },
  );

  server.registerTool(
    "read_sermon",
    {
      title: "Lire une prédication",
      description:
        "Lire les paragraphes d'une prédication, paginés par numéro de paragraphe.",
      inputSchema: z.object({
        slug: z.string().describe("Identifiant de la prédication"),
        from: z
          .number()
          .int()
          .min(1)
          .default(1)
          .describe("Premier paragraphe (défaut 1)"),
        count: z
          .number()
          .int()
          .min(1)
          .max(MAX_READ)
          .default(6)
          .describe(`Paragraphes à renvoyer, max ${MAX_READ}`),
      }),
    },
    async ({ slug, from, count }) => {
      const sermon = getSermonBySlug(slug);
      if (!sermon) {
        return {
          content: [{ type: "text", text: `Prédication inconnue : ${slug}` }],
          isError: true,
        };
      }
      const total = sermon.paragraphs.length;
      const slice = sermon.paragraphs.filter((p) => p.n >= from).slice(0, count);
      const last = slice.length ? slice[slice.length - 1].n : from - 1;
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              slug,
              from,
              returned: slice.map((p) => p.n),
              nextFrom: last < total ? last + 1 : null,
              total,
              paragraphs: slice.map((p) => ({ n: p.n, text: p.text })),
            }),
          },
        ],
      };
    },
  );

  server.registerTool(
    "search_sermons",
    {
      title: "Rechercher dans les prédications",
      description:
        "Rechercher une expression dans les prédications. Renvoie le n° de paragraphe et un extrait.",
      inputSchema: z.object({
        query: z.string().min(2).describe("Expression recherchée"),
        slug: z
          .string()
          .optional()
          .describe("Limiter à une prédication (identifiant)"),
      }),
    },
    async ({ query, slug }) => {
      const targets = slug
        ? SERMONS.filter((s) => s.slug === slug)
        : SERMONS;
      const needle = fold(query).text;
      const hits: Array<{
        slug: string;
        number: number;
        title: string;
        paragraph: number;
        excerpt: string;
      }> = [];
      for (const s of targets) {
        for (const p of s.paragraphs) {
          const hay = fold(p.text);
          const idx = hay.text.indexOf(needle);
          if (idx >= 0 && hits.length < 20) {
            const origIndex = hay.map[idx] ?? 0;
            hits.push({
              slug: s.slug,
              number: s.number,
              title: s.title,
              paragraph: p.n,
              excerpt:
                snippet(p.text, origIndex).slice(0, MAX_SNIPPET) +
                ` [texte officiel : ${s.sourceUrl}]`,
            });
          }
        }
      }
      return {
        content: [{ type: "text", text: JSON.stringify({ query, hits }) }],
      };
    },
  );
});

export { handler as GET, handler as POST };
