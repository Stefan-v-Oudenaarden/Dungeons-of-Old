# Explorer

The web frontend for Dungeons of Old. Currently a scaffolding proof page, not the game. See the [root README](../README.md) for what the project is.

## Prerequisites

Node 22+ and pnpm.

## Quickstart

```sh
pnpm install
pnpm dev            # http://localhost:5173/Dungeons-of-Old/#/
pnpm build          # type-check, then bundle to dist/
pnpm preview        # serve dist/ at the real base path
```

Other scripts: `pnpm typecheck`, `pnpm lint`, `pnpm format`.

## Deploy

Pushing to `main` with changes under `Explorer/` runs `.github/workflows/explorer-deploy.yml`, which builds and publishes `Explorer/dist` to GitHub Pages.

One-time manual step: repo Settings → Pages → Source must be set to **GitHub Actions**. The deploy job fails until someone does this.

## Base path

The app is built for `/Dungeons-of-Old/`, so opening `dist/index.html` directly, or serving `dist/` at the root of a static server, gives a blank page and 404s on every asset. Use `pnpm preview`.

## Layout

```
src/engine/    Game engine. Plain TypeScript, no framework.
src/ui/        Vue components and views.
src/stores/    Pinia. One store per game under stores/games/.
```
