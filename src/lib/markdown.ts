import { remark } from "remark";
import html from "remark-html";

export default async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  let output = result.toString();

  // Les extraits conservent leur numérotation d'origine (Kc.180:108, etc.).
  // On l'isole pour pouvoir la mettre en forme sans toucher au texte.
  output = output.replace(
    /<p>(\d{1,3})\s+/g,
    '<p class="verse"><span class="verse-num">$1</span> ',
  );

  output = output.replace(
    /<p><strong>(\d{1,3})<\/strong>\s+/g,
    '<p class="verse"><span class="verse-num">$1</span> ',
  );

  return output;
}
