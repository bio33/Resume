# Architecture

The portfolio uses a hybrid image-and-HTML approach: panoramic artwork creates the world, while React owns every interactive and readable element.

## Scene layer

`public/career-city.png` is the cinematic visual base. Percentage-positioned hotspots remain attached to its four districts as the image scales. On narrow screens, the scene keeps a useful minimum width and becomes horizontally explorable.

## React layer

`PortfolioExperience` owns hotspot selection, mobile district focus, external links, and overlay state. District and résumé panels are semantic HTML, so content remains accessible, searchable, and easy to update.

## Content layer

`content/portfolio.ts` is the source of truth for district titles, dates, summaries, landmarks, skills, hotspot regions, and mobile focus positions. Content changes do not require regenerating the artwork.

## Interaction model

1. Hover or focus a district to reveal feedback.
2. Select it to open the story panel.
3. Close the panel to return to the same city view.
4. On mobile, use the district selector or horizontal swipe.

Future project images and the Beyond Work panorama should reuse the same scene, hotspot, and panel pattern.
