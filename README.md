# Media Chrétien

Blog statique d'extraits du Message du prophète Kacou Philippe.

Le site propose des articles courts, **un seul point par article**, avec le
texte source cité mot pour mot et un lien vers la prédication complète sur
[philippekacou.org](https://www.philippekacou.org).

## Stack

- **Next.js (App Router)** avec export statique (`output: "export"`)
- **TypeScript**
- **Tailwind CSS**
- Contenu en **Markdown** dans `_posts/`
- Aucun backend, aucune base de données, aucun compte utilisateur
- Aucune image d'article : les illustrations sont des composants SVG
  déterministes (`ArticleArtwork`)

## Commandes

```bash
pnpm install
pnpm dev        # développement
pnpm build      # génère le site statique dans out/
pnpm typecheck  # vérification TypeScript
```

## Structure

```
_posts/                 Articles Markdown + front matter SEO
src/app/
  page.tsx              Accueil
  blogs/                Bibliothèque complète
  categories/[category] Pages de thème
  posts/[slug]          Article
  a-propos/             Présentation du projet
  videos/               Vidéos courtes, lazy-loadées et téléchargeables
  mentions/             Mentions & sources
  sitemap.ts            Sitemap XML
  robots.ts             robots.txt
  feed.xml/route.ts     Flux RSS
  _components/          Design system et composants
src/data/videos.ts      Métadonnées des vidéos courtes
src/lib/
  api.ts                Lecture et tri des articles
  seo.ts                Metadata, JSON-LD, URLs canoniques
  markdown.ts           Rendu Markdown + numérotation des extraits
  constants.ts          Configuration du site et des thèmes
docs/VIDEO_PIPELINE.md  Chaîne de création des vidéos (voix, musique, HyperFrames)
```

## SEO par article

Chaque article dispose de :

- un titre SEO et une méta-description uniques ;
- une URL canonique ;
- des mots-clés ciblés ;
- une section **Points clés** avec des citations exactes ;
- une FAQ visible avec données structurées `FAQPage` ;
- un balisage `BlogPosting` + `BreadcrumbList` ;
- un maillage interne vers les thèmes et les articles liés ;
- une entrée dans le sitemap et le flux RSS.

Le site expose également `WebSite`, `Organization`, `Blog`, `CollectionPage`
et `VideoObject` en JSON-LD, ainsi qu'un `manifest`, des icônes et des
métadonnées Open Graph.

## Vidéos courtes

La page `/videos/` rassemble les vidéos de promotion. Chaque vidéo :

- est disponible en MP4 et en téléchargement ;
- pointe vers l'article correspondant ;
- renvoie au livre du prophète Kacou Philippe, gratuit sur
  `philippekacou.org` ;
- n'est chargée qu'au clic grâce au composant `LazyVideo` (poster en
  `loading="lazy"`, MP4 monté seulement après interaction).

La chaîne de création (voix Gemini TTS, musique Lyria, HyperFrames) est
documentée dans [`docs/VIDEO_PIPELINE.md`](docs/VIDEO_PIPELINE.md).

## Ajouter un article

1. Créer un fichier dans `_posts/` avec le front matter suivant :

```yaml
---
title: "Titre lisible"
seoTitle: "Titre SEO ciblé | Kacou 183"
excerpt: "Description de 140 à 160 caractères."
date: "2026-10-24T10:00:00.000Z"
author:
  name: Kacou Philippe
category: "Vie de l'Église"
categorySlug: "vie-eglise"
scripture: "Kc.183:196-201"
source:
  sermon: "Kacou 183"
  title: "Viens, Seigneur Jésus !"
  date: "24 octobre 2026"
  url: "https://www.philippekacou.org/fr-fr/sermons/183"
  verses: "196-201"
keywords:
  - "mot-clé principal"
illustration: "church"
featured: false
keyPoints:
  - "Citation exacte du texte."
faq:
  - question: "Question fréquente ?"
    answer: "Réponse exacte, extraite du texte."
related:
  - "un-autre-slug"
---
```

2. Coller le texte source, sans interprétation ni reformulation.
3. Vérifier que les citations de `keyPoints` et `faq` sont bien présentes dans le
   texte.
4. Lancer `pnpm typecheck && pnpm build`.

## Déploiement

Le build génère un dossier `out/` entièrement statique. Il peut être servi par
Vercel, Netlify, GitHub Pages ou n'importe quel hébergement de fichiers.

URL de production par défaut : `https://blog-media-chretien.vercel.app`.

Pour utiliser un autre domaine, définir `NEXT_PUBLIC_SITE_URL` avant le build.

### Vercel

Le fichier `vercel.json` déclare le projet comme **site statique** :

- `framework: null` : Vercel ne lance pas le builder Next.js et ne cherche donc
  pas `routes-manifest.json` ;
- `buildCommand: "npm run build"` ;
- `outputDirectory: "out"` ;
- `trailingSlash: true`.

Si le dashboard Vercel conserve un ancien réglage `Output Directory = out` avec
le framework Next.js, il faut le vider dans **Project Settings → Build &
Development Settings**, puis redéployer. En cas de doute, supprimer le projet
Vercel et le réimporter depuis GitHub : `vercel.json` prendra le relais.

Le script `generate:og` est conservé comme no-op pour rester compatible avec les
anciens réglages Vercel qui utilisaient `npm run generate:og && next build`.

## Sources

Le site officiel du Message et des prédications est
[philippekacou.org](https://www.philippekacou.org). Ce blog est indépendant et
ne remplace pas le site officiel.
