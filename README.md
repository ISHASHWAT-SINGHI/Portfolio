# Shashwat Singh: portfolio

My backend developer portfolio. I also build combat robots, so the first screen has one you can drive: tap the floor, or use W A S D, and clear the 500 error.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run lint` and `npm run build` should both pass before deploying.

## Change it

- **Words, links, results and projects:** `src/lib/constants.ts`
- **Colours and type:** `src/app/globals.css` (the 3D scene keeps its copy in `src/components/arena/palette.ts`)
- **Robot, box and camera:** `src/components/arena/Scene.tsx`
- **Page sections:** `src/components/sections/`
- **Resume:** replace `public/resume/Shashwat_Singh_Resume.pdf`
- **Link preview image:** `src/app/opengraph-image.png`, a 1200×630 screenshot of the first screen

Built with Next.js, React Three Fiber and Tailwind CSS.
