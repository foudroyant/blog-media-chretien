export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mediachretien.com"
).replace(/\/$/, "");

export const SITE_NAME = "Media Chrétien";
export const SITE_TITLE =
  "Media Chrétien — Extraits du Message de Kacou Philippe";
export const SITE_DESCRIPTION =
  "Des extraits fidèles du Message du prophète Kacou Philippe, pour lire, méditer et partager. Texte cité mot pour mot, sources citées, sans interprétation.";
export const SITE_LOCALE = "fr_FR";
export const SITE_LANG = "fr";

export const AUTHOR_NAME = "Kacou Philippe";
export const OFFICIAL_URL = "https://www.philippekacou.org";
export const WHATSAPP_URL = "https://wa.me/message/PE63FQO747POH1";
export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61562269797608";

export const OG_IMAGE = "/assets/logo.png";

export const SITE_KEYWORDS = [
  "Kacou Philippe",
  "Message de Matthieu 25:6",
  "Cri de minuit",
  "extraits du Message",
  "prophète Kacou Philippe",
  "enseignement chrétien",
  "dons spirituels",
  "consécration",
  "sainteté",
  "Media Chrétien",
];

export type CategoryDefinition = {
  slug: string;
  label: string;
  description: string;
};

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: "message",
    label: "Le Message",
    description:
      "Les fondamentaux du Message de Matthieu 25:6, de l'appel prophétique et du rétablissement de l'Église. Des extraits courts, fidèles et sourcés.",
  },
  {
    slug: "saintete",
    label: "Sainteté",
    description:
      "La sainteté, la confession publique, la séparation du péché et la vie chrétienne au quotidien. Des extraits du Message pour lire et méditer.",
  },
  {
    slug: "dons-spirituels",
    label: "Dons spirituels",
    description:
      "Les dons spirituels, leur restitution, leur manifestation et leur rôle dans l'édification de l'Église. Des extraits courts et sourcés.",
  },
  {
    slug: "saint-esprit",
    label: "Saint-Esprit",
    description:
      "Le Saint-Esprit, l'Esprit de la Parole de l'heure, le baptême de l'Esprit et la vie dans l'Esprit. Des extraits du Message.",
  },
  {
    slug: "consecration",
    label: "Consécration",
    description:
      "Le jeûne, la prière, la persévérance et la consécration guidée par les révélations personnelles. Des extraits pratiques du Message.",
  },
  {
    slug: "prophetie",
    label: "Prophétie",
    description:
      "Les visions, les songes, les prophéties et le rétablissement de toutes choses annoncé par les prophètes. Des extraits du Message et leurs sources.",
  },
  {
    slug: "vie-eglise",
    label: "Vie de l'Église",
    description:
      "L'ordre dans l'Église, les charges, le service, les dîmes et la vie pratique des assemblées. Des extraits du Message pour comprendre et servir.",
  },
  {
    slug: "temoignage",
    label: "Témoignages",
    description:
      "Les manifestations spirituelles, les récits de miracles, de guérisons et les leçons tirées des assemblées. Des extraits du Message et leurs sources.",
  },
  {
    slug: "esperance",
    label: "Espérance",
    description:
      "L'attente du Seigneur, l'enlèvement de l'Église et la promesse de la Vie éternelle. Des extraits pour fortifier la foi et l'espérance.",
  },
  {
    slug: "biographie",
    label: "Biographie",
    description:
      "Le parcours du prophète Kacou Philippe, sa conversion, ses visions et sa mission. Des extraits et repères pour découvrir son histoire.",
  },
];

export const CATEGORY_MAP = new Map(
  CATEGORIES.map((category) => [category.slug, category]),
);

export function getCategory(slug: string) {
  return CATEGORY_MAP.get(slug);
}

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/blogs/", label: "Articles" },
  { href: "/videos/", label: "Vidéos" },
  { href: "/partage/", label: "Images" },
  { href: "/chatbots/", label: "Chatbots" },
  { href: "/#themes", label: "Thèmes" },
  { href: "/a-propos/", label: "À propos" },
];
