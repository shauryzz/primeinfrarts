# Primeinfrarts V5 — approval reconciliation (24 November 2026)

This is a reconstructed baseline, not another redesign. A section is treated as approved when the user proceeded to the following section, unless a later message explicitly requested a change to it. The later requests for a light theme, typography, punctuation and capitalization take precedence over earlier visual styling.

## Reconstruction and regression diagnosis

The original `Primeinfrarts-Cinematic-V5-Full-Source.zip` was extracted into a fresh directory. The actual source files in these successive archives were applied, in order:

1. `Primeinfrarts-V5-Changed-Files-Only.zip`
2. `Primeinfrarts-V5-Route-Legacy-Update-3-Files.zip`
3. `Primeinfrarts-V5-Typography-Images-Changed-Files.zip`
4. `Primeinfrarts-V5-Mobile-Menu-Fourth-Section-3-Files.zip`
5. `Primeinfrarts-V5-Compact-Autoplay-2-Files.zip`
6. `Primeinfrarts-V5-Light-Theme-Autoplay-Changed-Files.zip`

The next archive, `Primeinfrarts-V5-Section45-Refinement-2-Files.zip`, contained a full stylesheet based on an older snapshot. Its CSS did not contain the light-theme variables or the mobile slideshow progress rules added in step 6, and its homepage file also reverted title-case material labels. Rather than overwriting the newer files, the intended tile, larger image stage and fifth-section changes were merged selectively. The two rejected 24 November redesigns were not applied. Requested capitalization and removal of eyebrow labels were retained.

## Homepage section-by-section acceptance checklist

| Section | Reconciled result | Source of approval / implementation |
|---|---|---|
| 1. Hero | Original three photographic chapters, original handwritten logo, floating navigation, shorter scrolling, CTA under copy, dots, no scroll-to-explore text | V5 targeted navigation and hero archive, subsequent mobile fixes |
| 2. From the first line to the final finish. | Exact editorial composition with the exterior (`courtyard-exterior.webp`) on the left and overlapping interior (`gallery-interior.webp`) on the right; caption “Strong foundations. Considered spaces.” | Original V5 `discipline-editorial` markup, visually verified against the user's approved screenshots `image(20261121-095952).png` and `image(20261121-100002).png`. Removed the wrong “A legacy in every detail” chapter. Updated the typography and punctuation according to subsequent global instructions. The 50+ years legacy is preserved in the paragraph and About page. No alternate-image redesign. Mobile caption is placed below the photographs to prevent overlap. |
| 3. The detail makes the difference. | Four distinct material images, original rounded photo-card layout, title-case labels, horizontal mobile swipe, subtle light tile/slab background | Typography/images, light-theme and section45 archives, selectively merged |
| 4. Built beyond the surface. | Slightly larger photo stage, four-second autoplay while visible, manual desktop labels in two lines, one large changing label and dots on mobile, swipe, no arrow/pause buttons | Light-theme archive's FilmReel component and stylesheet; section45 sizing only. Images loaded eagerly for dissolves. Groundwork links to civil foundation scope. |
| 5. Built with skill. Finished with intent. | Restored the original rounded three-image arrangement from section45: large construction image and two stacked interior/specialist images. Retained its main captions and removed eyebrow labels, including “Execution & Finish.” | Section45 archive. Rejected alternating spreads from the subsequent two updates are excluded. Cropped the accidental strip above the structural image. |
| 6. Experience across distinct environments. | Eight locally bundled marks in original colours, with work page link | Original V5 PartnerWall with light-theme rules preserved |
| 7. Have something worth building? | Original photographic CTA and light footer | Original V5 and light-theme archive |

## Global and inner-page requirements

- Primeinfrarts brand spelling, original handwritten logo, five separate routes, no founder or predecessor details, legacy rather than claim of founding 50 years ago, pan-India coverage.
- Approved light palette: ivory `#FAFAF9`, graphite `#1D1D1F`, deep burgundy `#4A1427`, light grey `#F5F5F7`; system San Francisco where installed and Inter fallback. No proprietary Apple font files. No decorative eyebrow headings or em dashes in visible source copy. Title case for material and service labels and Our Work.
- Mobile menu CTA inside open menu only; desktop burgundy enquiry button; fixed viewport-offset correction.
- Route-sensitive reveal observer, scroll-to-top on new pages, preserved service anchors, root-body hydration warning handling.
- Services retain all 47 grouped entries, including surveying, drawings, substructure, structural works, masonry, landscaping, interiors, MEP, renovation, roads, heavy infrastructure, Trimix and historical specialisations.
- Work retains 46 full project records, ten sectors and nine historical associations. The public directory uses organisation names without project locations, costs, architect/agency columns or inconsistent row logos. Source records retain detailed scopes and locations. Cross-listing from the original category tables restores Alps Industries and Pharmacia & Upjohn in Showrooms, and Sahara India Mass Communication in Industries, without inflating the archival record count. Contractors/industry associations are shown separately from the featured organisations.
- Eight featured marks: L&T, Tata Projects, Sahara India, ESPN, Honda, Fortis, Sir Ganga Ram Hospital and Motherson. Logo assets remain provisional; approval and official originals are still required before publication.
- 23 local illustrative architectural images and three signature assets. No stock CDN is required for images. No fictional case studies. The image seam in reinforcement and auditorium-scope assets was removed by cropping the existing images.
- Contact placeholders and copy-enquiry behaviour remain unchanged; no founder content, no invented business details. No email submission configured. SEO indexing intentionally disabled until launch.

## Validation performed

22 TypeScript/TSX source files parsed successfully using the TypeScript compiler parser. Local imports and literal local image paths resolved. All 34 bundled public images passed image decoding/integrity checks. The asset script passed, all five routes exist, and all 46 project records, 47 service entries, ten sectors, eight featured names and nine associations were counted from the actual data modules.

Actual JSX markup was statically rendered using a minimal test renderer and the real CSS and image assets. Chromium checked all five routes at 1366×768, 1440×900, 768×1024, 390×844 and 320×700: no document horizontal overflow or missing images. The computed deep-burgundy variable, second section headline/order, mobile-versus-desktop capability navigation and fixed mobile header were explicitly checked. These checks are static, not a running Next.js application. A complete dependency install and Next.js runtime/build could not be performed because the npm registry request failed with EAI_AGAIN. The actual route animations and carousel timing still require a live local check.
