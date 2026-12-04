# Musée des réussites de l'Humanité (Nuit de l'Info 2026)
Front HTML + API Vercel (`/api/rooms`, `/api/exhibits`, `/api/like`, `/api/guestbook`) + Supabase (PostgreSQL).
## Base de données (projet Supabase "musée")
Tables `rooms`, `exhibits`, `guestbook`, `capsules`, `blocked_attempts` créées et remplies (4 salles, 12 expositions). RLS activé: l'accès se fait uniquement via l'API (connexion serveur).
Pour recharger/rejouer: `npm install && DATABASE_URL="..." node scripts/seed.js`.
## Variable d'environnement
`DATABASE_URL` = URL "Transaction pooler" de Supabase (modèle dans `.env`), à ajouter dans Vercel (Production + Preview) puis redéployer.
## Déploiement
git init && git add . && git commit -m "init" && git remote add origin <URL> && git push -u origin main, puis importer dans Vercel.

## Serveur MCP (défi « IA qu'à demander »)
Le site expose un serveur MCP en **Streamable HTTP** sur `/api/mcp` (même déploiement, même base que le site : ce que l'IA fait se voit sur le site).

URL : `https://musee-2046-sepia.vercel.app/api/mcp`

### Outils (10)
| Outil | Type | Rôle |
|---|---|---|
| `list_rooms` | lecture | Les 4 salles du musée |
| `search_exhibits` | lecture | Recherche par mot-clé / salle / année |
| `get_exhibit` | lecture | Fiche complète d'une exposition |
| `get_room` | lecture | Une salle et ses expositions |
| `plan_visit` | lecture | Visite guidée selon les centres d'intérêt |
| `read_guestbook` | lecture | Derniers messages du livre d'or |
| `like_exhibit` | **action** | Ajoute un 👍 (confirm=true requis) |
| `sign_guestbook` | **action** | Signe le livre d'or (aperçu puis confirm=true) |
| `bury_time_capsule` | **action** | Scelle une lettre au futur (ouverture en 2027-2046 ou dans N minutes) |
| `open_time_capsules` | lecture | Capsules déjà ouvertes + nombre encore scellées |

### ⏳ Le cas d'usage : les capsules temporelles
Seules les IA peuvent sceller une capsule : le site n'a aucun formulaire pour ça, tout passe par le serveur MCP. Une fois scellée, la lettre est illisible jusqu'à sa date d'ouverture, **même pour l'IA qui l'a écrite** : c'est le serveur qui filtre (`open_at <= now()`), pas une consigne donnée au modèle. Le site affiche un compte à rebours et révèle la lettre à l'heure dite.

Démo : « Enterre une capsule pour l'humanité de 2046 avec une lettre de notre équipe, et une autre qui s'ouvre dans 2 minutes. » Puis on regarde le compte à rebours sur le site.

🛡️ Bonus sécurité : chaque tentative d'injection de prompt refusée par le serveur est comptée et affichée sur le site (« tentatives déjouées par le gardien du musée »).

### Sécurité
- Token : si la variable `MCP_TOKEN` est définie sur Vercel, chaque requête doit envoyer `Authorization: Bearer <token>` (ou `?token=<token>` dans l'URL pour les clients qui n'acceptent pas d'en-têtes).
- Validation stricte des entrées (zod : enums de salles, ids `e\d+`, longueurs max, années 2006-2046), requêtes SQL paramétrées.
- Confirmation : les actions ne s'exécutent qu'avec `confirm=true` ; sans, `sign_guestbook` renvoie un aperçu à faire valider par l'utilisateur.
- Anti injection de prompt : le livre d'or est renvoyé comme « données non fiables » avec un avertissement, et les messages qui ressemblent à des instructions sont refusés.
- Limitation de débit : 5 actions / minute / IP.

### Connecter un client
**Claude (web/desktop)** : Paramètres → Connecteurs → Ajouter un connecteur personnalisé → URL `https://musee-2046-sepia.vercel.app/api/mcp?token=<MCP_TOKEN>`.

**Claude Desktop / Cursor (fichier de config)** :
```json
{ "mcpServers": { "musee-2046": {
  "command": "npx",
  "args": ["mcp-remote", "https://musee-2046-sepia.vercel.app/api/mcp", "--header", "Authorization: Bearer <MCP_TOKEN>"]
} } }
```

**MCP Inspector** : `npx @modelcontextprotocol/inspector` → Transport « Streamable HTTP », URL ci-dessus, en-tête `Authorization: Bearer <MCP_TOKEN>`.

**curl** :
```bash
curl -X POST https://musee-2046-sepia.vercel.app/api/mcp \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -H "Authorization: Bearer <MCP_TOKEN>" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

### Exemples de demandes à l'IA
- « Quelles inventions du musée parlent de la Lune ? »
- « Prépare-moi une visite de 4 étapes sur l'espace et la santé. »
- « Signe le livre d'or au nom de Heni avec un petit mot sur la batterie de sable. »
- « Qu'est-ce que les visiteurs ont écrit dans le livre d'or ? »
- « Enterre une capsule temporelle qui s'ouvre dans 2 minutes. » / « Quelles capsules sont déjà ouvertes ? »