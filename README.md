# Ironside Excavation: concept website

A multi-page marketing site for a **fictional** excavation and site-work contractor in Middle Tennessee. We built it as a showpiece for prospective clients. All company details, people, projects and reviews are sample content. Photos come from Unsplash under the Unsplash License.

- **18 pages:** home, services hub plus 8 service pages, projects, reviews, about and careers, a 4-step estimate form, a material calculator, the brand kit, privacy and terms, and a 404.
- **No framework and no dependencies.** A small Node build script turns data files into static HTML. The output in `site/` can be hosted anywhere: Netlify, Hostinger, S3, cPanel, or a plain folder.

## Build and preview

```bash
node build.mjs
```

```bash
cd site && python3 -m http.server 8080
```

Then open http://localhost:8080. The build takes under 100 ms. (`site/` is a build output, so it is not kept in Git.)

## Deploy (Hostinger or any Apache/LiteSpeed host)

```bash
node tools/package.mjs https://your-domain.com
```

This builds a production copy into `dist/` and writes `ironside-excavation-hostinger.zip`. The zip has `index.html` at the top level and includes an `.htaccess` that sets up:
- the custom 404 page
- extension-less URLs (`/about`)
- gzip compression and long-lived caching (CSS and JS are cache-busted on each build)
- security headers

Settings:
- The domain argument is optional. Adding it gives exact canonical URLs, absolute share-preview image URLs and a sitemap.xml.
- By default the package is **noindex**, because the demo company is fictional. Add `--index` once the content is real.
- HTTPS: enable hPanel → Security → SSL → Force HTTPS, or uncomment the rule in `.htaccess`.

Manual upload: hPanel → Websites → your site → File Manager → `public_html`. Upload the zip, right-click → Extract, then delete the zip.

The repository keeps `dist/`: the current production build for https://excavation.bigblueweb.com (noindex). Hostinger's Git deploy can publish it directly from GitHub with the directory set to `dist`. After any change, rebuild it with `node tools/package.mjs <url>` and commit the result.

## Where things live

| Path | What it is |
|---|---|
| `src/data/company.mjs` | Name, phone, address, hours, stats, service counties, home FAQs, demo notice |
| `src/data/services.mjs` | The 8 services: copy, inclusions, process steps, equipment, FAQs |
| `src/data/projects.mjs` | Portfolio projects (challenge, approach, result, stats) |
| `src/data/reviews.mjs` | Sample reviews and owner replies |
| `src/pages/*.mjs` | One template per page |
| `src/templates/` | Shared layout (header, footer, schema) and components |
| `src/assets/css/styles.css` | The whole design system: tokens, components, responsive rules |
| `src/assets/js/main.js` | All interactions (~28 KB, no libraries) |
| `src/assets/brand/` | Logo suite (SVG), favicon, app icons, social share image |
| `tools/` | Logo generator, image optimiser, manifest builder, raster renderer |

To rebrand for a real client:
1. Edit the `src/data/` files.
2. Swap the photos in `src/assets/img/`.
3. Run `python3 tools/optimize_images.py`, then `python3 tools/make_image_manifest.py`.
4. Rebuild.

To remove the "concept site" notice, set `demoNotice: ''` in `company.mjs`. The notice folds into a small "Concept site" chip (an info icon on phones) after the visitor scrolls or after 9 seconds; tapping the chip opens it again, and the × hides it for good on that browser.

## Demo walkthrough (what to show a prospect)

1. **Hero:** the topographic contour lines draw themselves in and the headline rises up. The quick-quote card lets a visitor pick a service and ZIP and land on the estimate form with both already filled in.
2. **Depth gauge** (right edge, desktop): reads deeper as you scroll and names each "soil layer" (Topsoil, Clay, Shale, Bedrock). It is the brand idea made interactive.
3. **Services:** filter by audience (Homeowners, Builders, Commercial, Farm). Each service page has a sticky bid form, a process timeline built from survey stakes, related projects, reviews and FAQs.
4. **Projects:** filter chips with live counts. Each card opens a case-study modal with keyboard navigation, and the URL hash makes every project linkable (try `projects.html#barnes-pond`).
5. **Reviews:**
   - The star-distribution bars double as filters.
   - Topic chips ("Clean job site") and a full-text search highlight matching words.
   - Owner replies, sorting, and a write-a-review form.
6. **Material calculator:** live tons, cubic yards and truckloads with a compaction allowance. "Have it delivered" carries the result into the estimate form.
7. **Estimate form:**
   - 4 steps with validation and photo or plan uploads (drag and drop, thumbnails).
   - A review screen with per-field edit links, and a reference number on submit.
   - Progress saves automatically: refresh mid-way and nothing is lost.
8. **Service-area radar:** an animated map of towns plotted by real distance from the yard.
9. **Brand kit page:** logo suite with downloads, palette with one-click copy, type and voice. This shows the client they are getting an identity system, not just a website.
10. **Mobile:** a sticky Call / Free-estimate bar, a full-screen menu, and every section re-laid out for thumbs.

## Quality checks run

- Responsive sweep of all 18 pages at 18 device sizes (320 px phones to 2560 px monitors, portrait and landscape): no horizontal overflow, clipped text, broken or stretched images, or console errors. Touch screens get finger-sized tap targets.
- 50 scripted interaction tests (Playwright): quick quote, filters, modal, deep links, reviews, both forms, the estimate flow, draft persistence, mobile nav, the folding demo notice, calculator preset memory and its hand-off to the estimate form, and tap-to-label on the service-area map.
- **axe-core:** zero WCAG 2 A/AA or best-practice violations on every page type, on desktop and on a phone.
- The page still works when browser storage is blocked.
- Images are responsive WebP (560/800/1200/1800 widths) and lazy-loaded. The hero is art-directed: portrait phones and tablets get `hero-m` (a portrait crop of the full-resolution original, 760/1400 widths) so the photo stays sharp in the tall stacked layout; desktop and landscape get `hero`, which is preloaded. Interior page heroes work the same way: portrait phones get `<name>-m` (1200/760 wide portrait crops), and the hero photos also have 2400-wide versions so retina laptops, big monitors and tablets stay sharp. Both were cut from the full-resolution Unsplash originals; `tools/optimize_images.py` leaves them alone.
- **Home page first load:** about 1.2 MB on desktop and 0.77 MB on mobile, before gzip.
- SEO:
  - Unique titles and descriptions, Open Graph tags, canonical URLs, sitemap.xml and robots.txt.
  - JSON-LD for GeneralContractor, Service, FAQPage and BreadcrumbList. No fake review markup.
- Respects `prefers-reduced-motion`. Has a skip link, visible focus states, and a focus trap in the modal.

## Before going live with a real client

- Connect the forms to a real endpoint (Formspree, Netlify Forms, a CRM webhook, or email). Today they show a success state and send nothing.
- Replace the sample reviews with real ones, ideally pulled from Google Business Profile. Only add `aggregateRating` schema once the reviews are real.
- Replace the stock photos with the client's own job photos. Before/after shots of real sites convert best.
- Set `siteUrl` in `company.mjs` to the real domain.
- Have an attorney review the privacy and terms text.

## Credits

Photos: Unsplash (https://unsplash.com/license). Photographers are listed on `brand.html`.
Fonts: Barlow and Barlow Condensed by Jeremy Tribby (SIL Open Font License), self-hosted.
Logo, icons, layout and copy were created for this project.
