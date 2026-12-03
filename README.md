# Musée des réussites de l'Humanité (Nuit de l'Info 2026)
Front HTML + API Vercel (`/api/rooms`, `/api/exhibits`, `/api/like`, `/api/guestbook`) + Supabase (PostgreSQL).
## Base de données (projet Supabase "musée")
Tables `rooms`, `exhibits`, `guestbook` créées et remplies (4 salles, 12 expositions). RLS activé: l'accès se fait uniquement via l'API (connexion serveur).
Pour recharger/rejouer: `npm install && DATABASE_URL="..." node scripts/seed.js`.
## Variable d'environnement
`DATABASE_URL` = URL "Transaction pooler" de Supabase (modèle dans `.env`), à ajouter dans Vercel (Production + Preview) puis redéployer.
## Déploiement
git init && git add . && git commit -m "init" && git remote add origin <URL> && git push -u origin main, puis importer dans Vercel.
MCP: voir `mcp/tools.json` (5 tools définis, non implémentés).
