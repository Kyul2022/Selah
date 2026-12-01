# Selah (Productivité)

Replay atomique du monorepo PWA **Productivité** — hub Maxit, modules plein écran, un compte.

Repo de replay : [Kyul2022/Selah](https://github.com/Kyul2022/Selah)  
Archive de référence : [Kyul2022/Productivity](https://github.com/Kyul2022/Productivity)

## Cette PR (shell)

- Vite + React + TypeScript + `vite-plugin-pwa`
- Hub Accueil (grille d’apps) · stub Planner · module Défi (localStorage) · Compte · Réglages
- Base GitHub Pages : `/Selah/`
- CTA install PWA au-dessus de la grille (prefs Accueil)

Planner complet, auth Supabase et migrations : PRs suivantes. Défi tourne hors ligne sur cet appareil.

## Stack prévue

- **Front :** Vite + React + TypeScript + PWA
- **Routing :** hub · modules plein écran · Compte · Réglages
- **Backend :** Supabase (`planner` + `defi` + `public.profiles`) — plus tard
- **Déploiement :** GitHub Actions → Pages (`.github/workflows/deploy.yml`)

## Démarrage local

Prérequis : Node 22+ (npm).

```bash
cp .env.example .env   # optionnel pour ce shell
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Pages

Après merge + Settings → Pages → Source **GitHub Actions** :

`https://kyul2022.github.io/Selah/`

Build Pages pose `GITHUB_PAGES=true` → `base` Vite `/Selah/` ; `BrowserRouter` lit `import.meta.env.BASE_URL`.

## Shell (hub Maxit)

- Accueil = grille d’apps ; Planner / Défi s’ouvrent plein écran (chrome « ← Accueil », pas de nav bas)
- Défi : écrans accueil, suivi, calendrier, récompenses, réglages du module, partage WhatsApp. Données dans `localStorage` uniquement.
- Bas de nav hub : Accueil · Compte · Réglages
- Install CTA sous brand/lede, avant la grille

## Licence / ownership

Owner temporaire GitHub : Kyul2022. Produit destiné à la famille Infinity / Selah.
