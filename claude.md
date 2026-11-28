# Contexte du projet — Media Chrétien

## Objectif

Blog statique d'extraits courts du Message du prophète Kacou Philippe. Le blog
ne remplace pas le site officiel : il sert de média de lecture, de méditation et
de partage.

Site officiel de référence : https://www.philippekacou.org

## Stack

- Next.js App Router, export statique (`output: "export"`)
- TypeScript
- Tailwind CSS
- Markdown local dans `_posts/`
- Aucune base de données, aucun backend, aucune authentification
- Aucun CMS externe

## Contenu

- Un article = un seul point.
- Texte repris tel quel, sans interprétation ni reformulation doctrinale.
- Toujours citer la prédication source, la date, les numéros d'extraits et
  l'URL officielle.
- Les titres, descriptions, mots-clés et FAQ servent au référencement et à la
  lecture ; ils ne doivent pas ajouter de doctrine.
- Les vidéos courtes suivent la même direction artistique que le site et
  renvoient toujours vers l'article et vers le livre du prophète Kacou
  Philippe, disponible gratuitement sur philippekacou.org.

## Design

- Palette : ivoire, vert forêt, ambre, blanc cassé.
- Typographie éditoriale : Fraunces (titres) + Manrope (texte).
- Illustrations d'articles : composants SVG déterministes, jamais d'images
  générées ou importées pour illustrer un article.
- Interface sobre, lisible, accessible, sans effets excessifs.
- Thème clair uniquement.

## SEO

Chaque article doit conserver :

- un `seoTitle` et un `excerpt` uniques ;
- une URL canonique ;
- des `keywords` ciblés ;
- des `keyPoints` et une `faq` dont les réponses sont extraites du texte ;
- des `related` pour le maillage interne ;
- une entrée dans le sitemap et le flux RSS.

## Règles

- Ne pas ajouter de fonctionnalités non demandées.
- Ne pas introduire de base de données ni de CMS.
- Ne pas modifier le positionnement spirituel du projet.
- Ne pas générer de contenu doctrinal inventé.
- Vérifier `pnpm typecheck` et `pnpm build` avant de livrer.

## Priorité

Clarté, fidélité au texte, sobriété, respect du Message.
