# Colette®

Editorial content-production studio landing page, built from the Figma design
[Building with Claude — Collete editorial](https://www.figma.com/design/wIF74LmXPxXlTWczxwLbAw/Building-with-Claude?node-id=259-2776).

## Stack

- **Vite** + **React** + **TypeScript**
- **Framer Motion** for animation
- Plain CSS (mobile-first, with a pixel-faithful desktop composition at ≥ 1100px)

The original Figma image assets are downloaded unchanged into `public/assets/`.

## Interactions

- **Parallax scrolling** — each image sits in an overflow-clipped frame and
  drifts vertically as it passes through the viewport (`useScroll` + `useTransform`).
- **Image zoom on hover** — images scale up slightly on hover, clipped by the frame.
- **Text appear effect** — captions fade/rise into view on scroll; the longer
  Swiss-Alps caption reveals word-by-word with a masked stagger.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Structure

```
src/
  App.tsx                    page composition
  index.css                  globals + responsive layout
  components/
    Reveal.tsx               text-appear / word-stagger
    ParallaxImage.tsx        scroll parallax + hover zoom
```
