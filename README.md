# Primeinfrarts — Atelier / Cinematic Website

**Complete independent Next.js 16 project.** No V1–V4 files are needed.

## Start

Use Node.js 20.9 or later (Node 22 LTS recommended). Run these commands from this folder:

```powershell
npm.cmd install --no-audit --no-fund
npm.cmd run verify:assets
npm.cmd run dev
```

Open http://localhost:3000. To check a production build, run `npm run build`; to run it, use `npm run start`.

## Five direct routes

- `/` — cinematic scroll-led homepage
- `/about` — company history, industry legacy and approach
- `/services` — complete civil, interior and infrastructure scopes
- `/work` — eight featured logos and ten-sector project archive
- `/contact` — enquiry draft / copy interface (currently **does not submit**)

All navigation links are real Next.js routes. In-page anchors appear only in the Services page and scroll to corresponding service divisions.

## Design / motion

- Palette: deep plum-burgundy `#552938`, graphite `#221c20`, limestone `#f6f3ee`, ivory `#fffaf5`, rose `#ad8790`.
- Original **handwritten Prime infr 'A' rts** signature, extracted from the supplied original image; stored as light and dark transparent variants under `public/identity/`.
- Homepage sticky, three-scene scroll narrative (`CinematicStage.tsx`); scenes transition from architectural exterior to structural works to interior execution.
- Scroll-driven horizontal film strip (`FilmReel.tsx`), staggered in-view reveals, parallax photography, and mobile fallback.
- Reduced-motion support. No animation library or external CDN dependencies.
- Actual colour branding on all eight featured logos, with no grayscale hover dependence.

## Source content

- `src/data/services.ts`: all supplied current service scopes, including roads/heavy infrastructure and legacy specialist services.
- `src/data/clients.ts`: 46 historical project entries in ten categories, plus industry associations. On the site, chapter cards show organisation names only; historical scopes/locations are preserved in data.
- `src/data/visuals.ts`: all cinematic image filenames, featured organisation list and the image paired with each sector.
- `src/app/globals.css`: complete responsive visual system.
- `src/components/`: reusable scroll, navigation, project gallery and enquiry components.

## Important accuracy and rights notes

1. **Architecture imagery is editorial concept imagery**, generated for this design; it is **not** photography of Primeinfrarts projects. The UI avoids claiming it shows completed work by the company. Replace it with authenticated project photos as they become available. `VISUAL-ASSET-REGISTER.md` lists every image and its intended application.
2. The eight company marks were made as temporary visual assets by cropping **the previously supplied website screenshots**; some were recoloured to approximate their recognised brand colours. **They are not verified master brand assets.** Obtain approved official SVG/PNG assets and the appropriate permission before public release. See `BRAND-ASSET-REGISTER.md`.
3. Historical project lists were transcribed from the supplied presentations. Some organisations are clients, some are principal contractors or collaborators. They are described as historical organisations and project relationships, **not current endorsements**.
4. More than 50 years describes industry/family legacy, **not the incorporation age** of Primeinfrarts.
5. Contact details and company email have not been provided. The contact form copies the drafted enquiry; it does not send or collect submissions.
6. Indexing is disabled by default. Set official `NEXT_PUBLIC_SITE_URL` and review the SEO metadata and robots configuration before production launch; remove `robots.index:false` from `src/app/layout.tsx` only after launch readiness.

## Verification

Project assets and source-level syntax were checked in the generation environment, but the environment blocked npm package downloads and both file/HTTP Chromium previews. A completed `next build` and live device testing must therefore be run locally; they are not claimed as passed.
