# Portfolio — Abderrahim Akarchach

Personal portfolio for a full-stack developer (Laravel + React), bilingual English / French.

- React 19 + Vite, Tailwind CSS v4, three.js for the hero backdrop (3D wireframe scene).
- Built into `docs/`, published with GitHub Pages from the `main` branch.
- Live: https://abderrahim177.github.io/portfolio/

## The hero portrait: lanyard ID badge

The hero portrait hangs from the top of the page as an ID badge on a lanyard:
dark strap with orange edge lines, metal clip and ring through a slot in the
card, and a swinging card whose top half breaks out of the frame.

- `src/components/Badge.jsx` draws the strap, clip, ring and card. Every size
  inside the card is in `cqw` (1% of the card width), so the whole badge scales
  with its column and keeps the layout.
- The swing is a damped pendulum (~1.55 s period, settles in about 4 s). Drag
  the card with a pointer and it swings back. `prefers-reduced-motion` shows a
  still card.
- To change the photo: replace `public/portrait-cut.webp`, a background-removed
  cutout of `public/portrait.jpg` (transparent PNG/WebP, ~900 px wide), and
  rebuild.

## Concept-site previews

Each concept-site card plays a 3.4 s muted clip of the live site, built from two 1440x900
screenshots of the page (top, then one viewport down) stitched into a single tall image and
panned top-to-bottom at 30 fps, so the motion is a smooth scroll rather than a slideshow.

- Files: `public/previews/<slug>.mp4` (1200x750, H.264, ~160-350 kB) and `<slug>.jpg` poster.
- `src/components/PreviewVideo.jsx` plays a clip only while its card is on screen, and never
  under `prefers-reduced-motion` (the poster frame stays).
- Slugs live next to each entry in `src/i18n.js` (`work.builds[].slug`).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # writes docs/
```

## Content

All copy lives in `src/i18n.js` (English and French side by side). Projects, stack, education
and contact details are edited there, not in the components.
