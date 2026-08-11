# Tushar Gupta: Building Systems

An interactive, retro pixel-art rÃ©sumÃ© that turns a professional timeline into an explorable city. Visitors can walk between career stations, inspect project stories, switch to a separate â€œBeyond Workâ€ line, or open a conventional quick rÃ©sumÃ©.

> This repository is the first playable boilerplate. The content and placeholder art are intentionally modular while the final rÃ©sumÃ© story is being refined.

## What is included

- Career City with Education, Early Career, Cloud Metropolis, and Tech Consultancy & Ventures stations
- Beyond Work city with replaceable sports, music, and community locations
- Arrow-key, A/D, and touch movement
- Contextual `E` interaction prompts
- React project-detail and Quick RÃ©sumÃ© panels
- Structured portfolio content separate from the game scene
- Responsive layout and reduced-motion support
- Production build, linting, and artifact checks

## Stack

- React 19 + TypeScript
- Vinext/Vite application shell
- Phaser 3 for the pixel-art world
- CSS/Tailwind pipeline for the accessible website layer
- Cloudflare-compatible static deployment output

## Run locally

Prerequisites: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal.

## Useful commands

```bash
npm run dev
npm run lint
npm run build
npm test
```

## Project structure

```text
app/                    Page shell, metadata, and global styles
components/             React UI and Phaser integration
content/portfolio.ts    Editable stations and rÃ©sumÃ© content
public/                 Future sprites, tilemaps, audio, and resume.pdf
tests/                  Production-render checks
docs/                   Architecture and roadmap notes
```

## Editing the portfolio

Most content lives in `content/portfolio.ts`. A station controls its label, dates, description, skills, colour, world, and position. Updating copy or replacing the sports arena does not require changing the Phaser scene.

The current player, buildings, and scenery are code-drawn placeholders. Replace them later with licensed PNG sprites, tilesets, and Tiled maps under `public/game/`.

## Roadmap

- Replace placeholder geometry with original pixel sprites and tilemaps
- Build the Twin Weighbridge flagship interaction
- Add lightweight scenes for AWS pipelines, ERP transformation, and property development
- Finalize rÃ©sumÃ© copy, links, and downloadable PDF
- Add screenshots, automated browser tests, and deployment workflow

## Asset policy

No third-party visual assets are included yet. Add every future asset and its licence to `docs/asset-licences.md` before publishing it.

## Licence

Source code is released under the MIT License. Personal rÃ©sumÃ© content and future original artwork remain Â© Tushar Gupta unless explicitly stated otherwise.
