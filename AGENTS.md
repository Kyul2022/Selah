# AGENTS — Selah / Productivité

Replay atomique de [Kyul2022/Productivity](https://github.com/Kyul2022/Productivity) dans ce repo. Une PR = une brique revue mid (pas de merge-blind).

## Rôle

- Agent = junior / stagiaire
- Humain = review mid : lire Files changed, poser le pourquoi, checklist, merge seulement après

## Shell actuel

- Monorepo npm workspaces : `apps/web`
- Hub Maxit : grille Accueil, modules plein écran, retour Accueil
- Stubs : Planner, Défi, Compte (auth plus tard)
- Pages : `base` `/Selah/` si `GITHUB_PAGES=true`

## Prefs à respecter

- Auth UI sous `/compte` — pas sous Réglages ; pas d’URL/clés tech en UI
- Install CTA Accueil au-dessus de la grille
- Pas de navbar imbriquée dans les modules

## Ne pas faire dans le shell

- Porter les modules complets Infinity / Selah Challenge
- Brancher Supabase auth/sync
- Merger sans review mid
