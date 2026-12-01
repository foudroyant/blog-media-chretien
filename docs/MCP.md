# Serveur MCP Media Chrétien

Endpoint public **sans authentification** (lecture seule) :

```
https://www.mediachretien.com/api/mcp/
```

Transport : Streamable HTTP (fallback SSE 2025 servi par `mcp-handler`).
Aucun compte, aucun token : les outils ne lisent que les prédications
hébergées et renvoient systématiquement l'URL du texte officiel.

## Outils

| Outil | Usage |
|---|---|
| `list_sermons` | Lister les prédications (numéro, titre, paragraphes) |
| `sermon_info` | Métadonnées : titre, date, lieu, source officielle |
| `read_sermon` | Lire par pages (`slug`, `from`, `count`, max 12) |
| `search_sermons` | Rechercher une expression (`query`, `slug` optionnel) |

Exemple : « cherche "confession publique" » → `search_sermons`,
puis « lis le paragraphe 14 » → `read_sermon`.

## Connecter Claude (toutes offres, Free inclus)

1. `Customize > Connectors > Add custom connector`.
2. Nom : `Media Chrétien`, URL : `https://www.mediachretien.com/api/mcp/`.
3. Authentification : **No sign in**.
4. Activer le connecteur dans la conversation via `+ > Connectors`.

Le serveur doit être joignable en HTTPS/443 (c'est le cas via Vercel).

## Connecter ChatGPT (Plus/Pro avec developer mode, ou Business/Enterprise/Edu)

1. `Plugins > + > Add custom MCP server`.
2. Nom : `Media Chrétien`, Server URL : `https://www.mediachretien.com/api/mcp/`.
3. Authentication : **No authentication**, accepter l'avertissement, `Create as a plugin`.
4. Installer le plugin, l'invoquer avec `@` dans un chat.

Offre Free : non supportée par OpenAI pour les serveurs MCP personnalisés.

## Ajouter une prédication

1. Récupérer le texte officiel (ex. `https://www.philippekacou.org/fr-fr/sermons/NN`).
2. Le découper en paragraphes numérotés et ajouter une entrée à
   `src/data/sermons.ts` (voir l'entrée Kacou 17 comme modèle).
3. Vérifier que chaque citation publiée existe mot pour mot dans le texte
   officiel avant de pousser.

Ne publier que des textes dont la rediffusion est autorisée ; chaque réponse
du serveur cite l'URL officielle.

## Notes techniques

- `src/app/api/mcp/route.ts` utilise `mcp-handler` (v2, `registerTool`),
  sans `withMcpAuth` : le serveur est volontairement ouvert en lecture seule.
- Le site n'est plus en `output: "export"` statique : la route `/api/mcp`
  exige des fonctions serveur. Les pages restent pré-rendues (SSG) et le
  déploiement Vercel depuis `main` est inchangé.
