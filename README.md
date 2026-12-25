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

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # writes docs/
```

## Content

All copy lives in `src/i18n.js` (English and French side by side). Projects, stack, education
and contact details are edited there, not in the components.
