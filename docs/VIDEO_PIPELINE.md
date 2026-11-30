# Schéma de création des vidéos courtes

Ce document décrit la chaîne complète utilisée pour produire les vidéos de
Media Chrétien. Il ne contient **aucune clé**. La clé OpenRouter est lue depuis
`OPENROUTER_API_KEY` et n'est jamais versionnée.

## 1. Direction artistique

Identique au site :

- papier ivoire `#F7F3EA`, papier profond `#EFE6D5`, crème `#FBF8F1` ;
- encre `#14231B`, vert forêt `#14523B`, vert profond `#0C3528` ;
- ambre `#D9A441`, ambre clair `#F2D08A`, argile `#A9543A` ;
- **Fraunces 600** pour les titres, **Manrope 400/600** pour le texte ;
- lignes topographiques, grain 3 %, vignette 6 %, aucune photo, aucune image
  générée, aucun glow, aucun dégradé bleu/violet.

Format : **1080 × 1350 (4:5)**, 30 fps, 30 s par défaut, jusqu'à 60 s si le
sujet l'exige. Une vidéo peut être produite en **1920 × 1080 (16:9)** quand le
sujet réclame de la largeur (frise chronologique, citations longues, diffusion
YouTube) ; le site adapte alors le cadre et passe la vidéo en `object-contain`.
Le format **1080 × 1920 (9:16)** est utilisé pour les Shorts, Reels et TikTok :
le texte reste dans la zone sûre des trois plateformes (x 120–960, y 288–840),
l'illustration peut descendre plus bas, et le contrôle `hyperframes check`
doit rester à zéro avertissement.

## 2. Modèles OpenRouter

### Voix

- Modèle : `google/gemini-3.8-flash-tts`
- Endpoint : `POST https://openrouter.ai/api/v1/audio/speech`
- Corps : `model`, `input`, `voice: "Charon"`, `response_format: "wav"`
- Le modèle n'apparaît pas toujours dans `/api/v1/models` : l'endpoint
  `/audio/speech` fonctionne.
- Convertir en MP3 128 kbps et normaliser à −16 LUFS.

Script : `scripts/generate_voice.py` (dans le projet vidéo).

### Musique

- Modèle : `google/lyria-3-clip-preview` (le moins cher, ~30 s)
- Endpoint : `POST https://openrouter.ai/api/v1/chat/completions`
- `stream: true`, `modalities: ["text", "audio"]`,
  `audio: { "format": "mp3" }`
- Concaténer les `delta.audio.data` en base64.
- Normaliser à −20 LUFS, fade out 2 s, couper à la durée du film.

Script : `scripts/generate_music.py`.

### Prompt musique de référence

> Cinematic orchestral tension for a 30-second vertical promo. Low cello drone,
> soft taiko heartbeat, sparse piano notes, a distant choir pad, building gently
> to a warm hopeful resolve. Restrained, emotional, spacious, no vocals, no
> lyrics, 70 BPM, subtle analog grain.

### Bibliothèque musicale

Les nappes sont conservées pour être réutilisées :

- copie de travail : `/srv/apps/media-chretien-video/music-library/`
- copie versionnée : `video-assets/music/` (dans ce dépôt)
- prompts, BPM et mood : `video-assets/music/MUSIQUES.md`

Pour une nouvelle vidéo, copier la piste dans le projet, pointer l'audio
musique vers ce fichier et régler `data-volume` autour de 0,30 sous la voix.
Les fichiers sont déjà normalisés à −20 LUFS avec un fade de 2 s.

## 3. Projet HyperFrames

Le projet vidéo type vit dans `/srv/apps/media-chretien-video`.

```
index.html                 composition racine (30 s, 1080×1350)
compositions/              une scène par fichier
assets/fonts/              Fraunces + Manrope
assets/vo/                 segments de voix
assets/music/              nappe musicale
assets/sfx/                impacts, whoosh
assets/media-chretien-mark.svg
scripts/                   génération voix + musique
SPEC.md                    brief chiffré
STORYLINES.md              trois directions, choix retenu
```

### Commandes

```bash
cd /srv/apps/media-chretien-video
npx --yes hyperframes@0.9.104 check --json
npx --yes hyperframes@0.9.104 snapshot --at 0,4,11.5,23.5 --json
npx --yes hyperframes@0.9.104 render --quality delivery -o renders/har-meguiddo.mp4
```

Après le rendu :

```bash
ffmpeg -y -i renders/har-meguiddo.mp4 \
  -c:v copy -af "volume=-1.2dB" -c:a aac -b:a 192k \
  renders/har-meguiddo-final.mp4
mv renders/har-meguiddo-final.mp4 renders/har-meguiddo.mp4

ffmpeg -y -ss 2.5 -i renders/har-meguiddo.mp4 \
  -frames:v 1 -q:v 2 renders/har-meguiddo-poster.jpg
```

Vérifier :

```bash
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=codec_type,width,height -of default=nw=1 \
  renders/har-meguiddo.mp4
ffmpeg -hide_banner -nostats -i renders/har-meguiddo.mp4 \
  -af ebur128=peak=true -f null - 2>&1 | tail -20
```

Cible : −16 à −14 LUFS, true peak ≤ −1 dBTP.

## 4. Règles de montage

- Un seul point par vidéo.
- Textes cités mot pour mot, sans interprétation.
- Toujours citer la prédication source (ex. « Kacou 181 »).
- Toujours renvoyer vers :
  - l'article Media Chrétien : `www.mediachretien.com` ;
  - le livre du prophète Kacou Philippe, **gratuit** sur
    `philippekacou.org`.
- Le premier frame doit déjà porter le hook (pas de frame vide au cut).
- Un cut doit arriver sur une image forte, pas sur un fond nu.
- Voix : `Charon`, débit posé, 2 mots/seconde environ.
- Musique : nappe discrète sous la voix, impact sur le hook et sur le moment
  fort, whoosh sur l'end card.
- Grain, vignette et lignes topographiques sont l'identité visuelle ; ne pas
  ajouter de glow, de particules ou de dégradés.

## 5. Publication sur le site

1. Copier le MP4 et la poster dans
   `/srv/apps/blog-media-chretien/public/videos/`.
2. Ajouter l'entrée dans `src/data/videos.ts` :

```ts
{
  slug: "har-meguiddo",
  title: "Har Meguiddo : la montagne de la consécration",
  seoTitle: "Har Meguiddo — la montagne de la consécration | Vidéo",
  description: "…",
  src: "/videos/har-meguiddo.mp4",
  poster: "/videos/har-meguiddo-poster.jpg",
  durationLabel: "30 s",
  durationSeconds: 30,
  publishedAt: "2026-11-28T18:00:00.000Z",
  width: 1080,
  height: 1350,
  articleSlug: "har-meguiddo-montagne-de-la-consecration",
  articleTitle: "Har Meguiddo : la montagne de la consécration",
  sourceLabel: "Kacou 181",
  sourceUrl: "https://www.philippekacou.org/fr-fr/sermons/181",
  officialUrl: "https://www.philippekacou.org",
  keywords: ["Har Meguiddo", "Armageddon", "Kacou 181"],
  featured: true,
}
```

3. La page `/videos/`, la section d'accueil, le bloc « Version vidéo » de
   l'article, le sitemap, le JSON-LD `VideoObject` et le téléchargement sont
   générés automatiquement.
4. Le lecteur est **lazy** : la poster est chargée en `loading="lazy"` et le MP4
   n'est monté qu'au clic. Aucun chargement vidéo à l'ouverture de la page.
   Pour une vidéo 16:9, renseigner `width: 1920, height: 1080` : les cartes
   passent en cadre 16:9 et la vidéo est affichée entière (`object-contain`).
   Pour une vidéo 9:16, renseigner `width: 1080, height: 1920` : les cartes
   passent en cadre 9:16. La lecture ne recadre jamais l'image
   (`object-contain`) ; seule la vignette est recadrée (`object-cover
   object-top`).
5. Lancer `pnpm typecheck && pnpm build`, puis pousser.

## 6. Gestion de la clé

```bash
export OPENROUTER_API_KEY=...
```

Après les travaux :

```bash
unset OPENROUTER_API_KEY
rm -f /tmp/opencode/openrouter.env
```

Ne jamais écrire la clé dans le dépôt, un fichier `.env` versionné, un
`README`, un script ou un commentaire. Si la clé a été collée dans un chat,
la révoquer et en générer une nouvelle après usage.
