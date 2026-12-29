# Shlok Maheshwari

[Portfolio](https://shlokmaheshwari01-sketch.github.io/shlok-maheshwari-portfolio/) � [Content notes](CONTENT_TODO.md)

A static, five-section portfolio built with Vite, JavaScript modules, Three.js and GSAP. It runs without an account, database, API key or paid service. It stores the selected theme in the visitor's browser.

## Run and test

Use Node 22.12 or later, npm and Google Chrome. The tests launch the installed Chrome browser.

```sh
npm ci
npm run dev
```

To check a release, build it first. Playwright starts Vite Preview on port 4173 if needed.

```sh
npm run build
npm test
npm run preview
```

To test an existing deployment, set the environment variable `SITE_URL` to its HTTPS address with a trailing slash before running the tests. Tests exercise the public portfolio and read the downloadable PDF. They do not submit forms or write to the linked applications.

## Edit the content

| Change | Source |
| --- | --- |
| Identity, contact, positioning, degree, electives, achievements and skills | `src/js/profile.js` |
| Employer logos, key impact and responsibilities | `src/js/experience-data.js` |
| Case studies, screenshots, demo URLs and technologies | `src/js/projects-data.js` |
| Hero badges, section headings and dialog structure | `index.html` |
| Visual adjustments | `src/styles/portfolio.css` |
| Social image and favicon | `public/share.jpg` at 1200 x 630 and `public/favicon.svg` |

Dates use YYYY-MM. Keep the newest role first and omit the end month only for a current role. The calendar and timeline read the same records. If adding another employer, extend its colors in `experience-canvas.js` and `portfolio.css`. Use trusted text only when editing the source.

Project screenshots are 1600 x 900 files under `public/projects`. Existing case studies use WebP; CategoryLens uses JPEG captures from its public production interface. Each slide pairs an image filename with a caption. ProfitLens and ValueTrack open separate views on one host. Their shared scenario screen appears in both case studies. Keep simulated data labelled and avoid uploading client records.

CategoryLens is a standalone food category commercial intelligence project. Its case study, screenshots and live link describe the current public release. It uses simulated monthly aggregates and must not be presented as client work or as a demand forecast.

The original, approved one-page document lives at `public/resume/shlok_cv.pdf`. Replace it only with another version approved for public distribution. Never commit an unapproved document, even temporarily. The browser's native PDF viewer handles desktop previews. PDF.js renders the first page on demand on touch devices. The new-tab and download actions always serve the full document.

## Publish updates

The source branch is `main`. GitHub Pages serves the root of `gh-pages`. After testing, commit and push the source, then publish the contents of `dist` to that branch. One way to update a separate deployment checkout in PowerShell is shown below. Run these commands from the repository root and start with a clean working tree.

```powershell
npm run build
npm test
# Continue only after a successful build and test run.
git push origin main
git clone --single-branch --branch gh-pages https://github.com/shlokmaheshwari01-sketch/shlok-maheshwari-portfolio.git ../portfolio-pages-update
Copy-Item -Path dist/* -Destination ../portfolio-pages-update -Recurse -Force
git -C ../portfolio-pages-update add .
git -C ../portfolio-pages-update commit -m "Publish portfolio update"
git -C ../portfolio-pages-update push origin gh-pages
```

Review old hashed bundles in the deployment checkout when publishing. If hosting changes, update `profile.site` before building. Vite injects the canonical URL, structured data and sharing metadata and generates robots.txt and sitemap.xml. GitHub Pages uses the repository path, so place the sitemap URL in search engine tools directly if needed.

## Interaction and accessibility

Use anchor links, scrolling, Page Up, Page Down, Home and End to navigate. On tall sections, native scrolling takes priority. Arrow keys change employers or screenshots. Escape closes the topmost overlay. Reduced motion limits transitions, and CSS provides a fallback if WebGL is unavailable. Horizon, Plus Jakarta Sans, IBM Plex Mono and Newsreader load from the original external font services with local fallbacks.

## Attribution

Adapted from [Prashant Shukla's MIT-licensed portfolio](https://github.com/prashant1873/me/tree/1cc964df1e7c3d66e6f2965109347b56c7d94a39). The original MIT notice is in LICENSE and distributed in the built site. Three.js and PDF.js notices are included in public. GSAP retains its own [license](https://gsap.com/standard-license/). The software license does not grant permission to reuse personal documents, names or portfolio screenshots.


## Company images

The experience cards, calendar entries and Three.js timeline share the logo configuration in `src/js/experience-data.js`. Keep each image's original pixel dimensions in the configuration. The `span` sets its width within the animated ring and `plate` sets a contrasting background when needed.

[PATHtoIP](https://www.pathtoip.com/wp-content/themes/pathtoip_wp/assets/images/updated_logo.png) and [NK Kothari](https://nkkothari.com/images/nk-kothari.webp) supplied the artwork through their public sites. The two [Kalam Labs variants](https://github.com/prashant1873/me/tree/1cc964df1e7c3d66e6f2965109347b56c7d94a39/public/images/logos) match the provided reference. All corporate marks belong to their respective owners and identify past or current employers.

