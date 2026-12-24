# rando-spezet

Carte des circuits de la rando de Spézet, construite avec le moteur
[mapn](https://github.com/yohannlc/mapn).

```bash
npm install
# créer .env.local avec NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
npm run dev
```

- **Traces** : `gpx/<année>/<type>/<nom>.gpx`. Relancer `npm run dev` après un
  changement. La dernière année est affichée par défaut.
- **Titre, types de circuits, couleurs, vue initiale** : `event.config.ts`.
- **Mettre à jour le moteur** : changer le tag de `mapn` dans `package.json`,
  puis `npm install`.

## Mise en ligne sur Vercel

mapn est privé, Vercel a besoin d'un jeton pour le lire.

1. Sur GitHub : Settings → Developer settings → Fine-grained personal access
   tokens. Accès au seul dépôt `mapn`, permission **Contents : Read-only**.
2. Dans le projet Vercel, ajouter les variables d'environnement
   `GITHUB_TOKEN` (ce jeton) et `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`.

`vercel.json` fait installer les dépendances par `vercel-install.sh`, qui se sert
du jeton. Le jeton a une date d'expiration : une fois passée, les déploiements
échouent à l'installation, il faut alors le renouveler.
