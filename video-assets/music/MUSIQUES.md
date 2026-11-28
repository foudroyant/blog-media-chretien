# Bibliothèque musicale — Media Chrétien

Nappes générées avec **`google/lyria-3-clip-preview`** via OpenRouter, conservées
pour être réutilisées dans les prochaines vidéos.

| Fichier | Durée | BPM | Mood | Utilisée dans |
| --- | --- | --- | --- | --- |
| `har-meguiddo.mp3` | 30,8 s | 70 | orchestral tendu, grave, resolve chaleureux | Har Meguiddo (Kacou 181) |
| `revelation-consecration.mp3` | 30,8 s | 60 | piano feutré, violoncelle, contemplation | Révélation & consécration (Kacou 180) |
| `confession-publique.mp3` | 30,8 s | 60 | cordes graves, piano, eau, solennel | La confession publique (Kacou 177) |
| `reveil-promis.mp3` | 47 s | 72 | montée lumineuse, cordes, piano, resolve | Le réveil promis (Kacou 159) |

## Prompts

### Har Meguiddo

> Cinematic orchestral tension for a 30-second vertical promo. Low cello drone,
> soft taiko heartbeat, sparse piano notes, a distant choir pad, building gently
> to a warm hopeful resolve. Restrained, emotional, spacious, no vocals, no
> lyrics, 70 BPM, subtle analog grain.

### Révélation & consécration

> Warm contemplative cinematic underscore for a 30-second vertical promo. Soft
> felt piano, low cello, a gentle pulse, subtle room texture, building slowly
> from intimate to quietly hopeful. Restrained, spiritual, spacious, no vocals,
> no lyrics, 60 BPM.

### Réveil promis

> Hopeful cinematic build/resolve, dawn light, soft piano, warm strings, light
> percussion, rising to a bright but restrained climax. 72 BPM, no vocals, no
> lyrics. Deux parties crossfadées sur 47 s.

### Confession publique

> Solemn historical documentary underscore for a 30-second vertical promo. Low
> strings, soft piano, a slow heartbeat pulse, water-like textures, restrained
> and prayerful, building gently to quiet conviction. No vocals, no lyrics,
> 60 BPM.

## Réutilisation

1. Copier la piste dans le projet vidéo :
   `cp video-assets/music/<piste>.mp3 <projet>/assets/music/`.
2. Pointer l'audio musique de `index.html` vers ce fichier.
3. Régler `data-volume` autour de 0,30 sous la voix, avec fade in/out.
4. Pour 45–60 s : seconde génération avec le même prompt + crossfade 2–3 s, ou
   réutilisation de la piste avec crossfade.

Ces fichiers ne sont pas dans `public/` : ils ne sont pas servis par le site,
mais restent versionnés avec le projet.
