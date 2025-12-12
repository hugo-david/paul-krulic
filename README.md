# Paul Krulic

Monorepo Turborepo contenant le frontend et le backend du projet Paul Krulic.

## Prérequis

- Node.js `^22.0.0` (voir `.nvmrc`)
- pnpm `10.18.1`

Si vous utilisez nvm :
```sh
nvm use
```

## Installation

Installer les dépendances :
```sh
pnpm install
```

## Démarrage rapide

### Développement

Lancer tous les projets en mode développement :
```sh
pnpm dev
```

Lancer uniquement le frontend :
```sh
turbo dev --filter=frontend
```

Lancer uniquement le backend :
```sh
turbo dev --filter=backend
```

### Build

Construire tous les projets :
```sh
pnpm build
```

### Scripts disponibles

- `pnpm dev` - Lance tous les projets en mode développement
- `pnpm build` - Construit tous les projets
- `pnpm tsc` - Vérifie les types TypeScript
- `pnpm biome` - Vérifie le code avec Biome
- `pnpm biome:fix` - Corrige automatiquement les erreurs Biome

## Structure du projet

```
paul-krulic/
├── apps/
│   ├── frontend/    # Application frontend
│   └── backend/     # Application backend
├── packages/        # Packages partagés
└── ...
```

### Applications

- `frontend` - Application frontend
- `backend` - Application backend

### Outils

- [TypeScript](https://www.typescriptlang.org/) pour le typage statique
- [Biome](https://biomejs.dev/) pour le linting et le formatage
- [Turborepo](https://turborepo.com/) pour la gestion du monorepo
