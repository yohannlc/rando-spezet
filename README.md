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

Sur l'hébergement, définir `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`. La commande de
build est `npm run build`.
