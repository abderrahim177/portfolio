# Portfolio — Abderrahim Akarchach

Personal portfolio for a full-stack developer (Laravel + React), bilingual English / French.

- React 19 + Vite, Tailwind CSS v4, three.js for the hero (3D wireframe scene + the robot/photo ripple reveal).
- Built into `docs/`, published with GitHub Pages from the `main` branch.
- Live: https://abderrahim177.github.io/portfolio/

## The hero photo effect

`src/components/PhotoReveal.jsx` renders two textures in a WebGL shader: `public/robot.jpg`
at rest, and `public/portrait.jpg` revealed through a soft, rippling mask that follows the
pointer, then closes back to the robot when the pointer leaves. On touch devices (no hover) a
slow diagonal band sweeps across and reveals the photo. With `prefers-reduced-motion` the real
photo is shown directly, with no effect.

To change the photo: replace `public/portrait.jpg` (4:5, portrait crop, ~900x1125) and rebuild.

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
