# Architecture

The application deliberately separates the readable website from the interactive world.

## React layer

React owns navigation, accessibility, project panels, the quick résumé, responsive controls, and SEO-readable content. Important résumé details never exist only inside the canvas.

## Phaser layer

Phaser owns the world camera, player movement, station proximity, keyboard/touch controls, and future project animations. `GameCanvas` imports Phaser only in the browser to keep server rendering stable.

## Content layer

`content/portfolio.ts` is the shared source of truth. React uses it to render the route strip and résumé. Phaser uses the same records to place landmarks and trigger interactions.

## Event boundary

The Phaser scene reports two events through React callbacks:

- the station currently near the player
- the station selected for inspection

This narrow boundary prevents the canvas engine from owning application UI state.

## Future asset structure

```text
public/game/
├── sprites/
├── tilesets/
├── tilemaps/
└── audio/
```

Maps can later move to Tiled JSON without changing the project-panel data model.
