# Tushar Gupta: Building Systems

A cinematic pixel-art résumé built around a panoramic Career City. Visitors select visually relevant career districts and read accessible HTML stories without game controls, collision systems, or a canvas engine.

This branch is the first boilerplate for the revised direction.

## Included in this milestone

- Production Career City panorama with four career chapters
- Clickable Foundation Fields, Early Career Harbor, Cloud Metropolis, and Tech Consultancy districts
- District hover/focus feedback and reusable story panel
- Working Start Journey, Quick Résumé, and Side Quest City actions
- Mobile horizontal exploration and district selector
- Keyboard-accessible controls and reduced-motion support
- Structured career content separated from artwork
- Production build, linting, type, and artifact checks

## Stack

- React 19 + TypeScript
- Vinext/Vite application shell
- CSS for hotspots, panels, transitions, and responsive behavior
- Cloudflare-compatible deployment output

## Run locally

Prerequisite: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

## Project structure

```text
app/                    Page shell, metadata, and global styles
components/             Career City shell and readable panels
content/portfolio.ts    Editable districts, landmarks, and résumé copy
public/career-city.png  Approved panoramic artwork
tests/                  Production-render checks
docs/                   Architecture and asset notes
```

## Editing the portfolio

Career copy lives in `content/portfolio.ts`. Each district defines its period, summary, landmarks, skills, accessible hotspot region, and mobile focus position. The artwork can be replaced independently as long as the hotspot percentages are recalibrated.

## Next milestones

- Finalize every district’s public content and project hierarchy
- Create focused graphics for the flagship projects
- Build the Beyond Work panorama
- Add the final PDF résumé, LinkedIn URL, and contact content
- Split selected visual effects into lightweight transparent layers

## Licence

Source code is released under the MIT License. Personal résumé content and original project artwork remain © Tushar Gupta unless explicitly stated otherwise.
