# BluGraph website

Static site for www.blugraph.com (BluGraph Technologies Pte Ltd), built with [Astro](https://astro.build). The build produces 66 plain HTML pages with no server code and no database.

- Preview: https://bgullas.github.io/blugraph-website/ (rebuilt on every push to `main`, marked noindex)
- Live site: https://www.blugraph.com (not yet switched to this build)

## Run it

Needs Node.js. The preview build uses version 24.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run dev` serves the site at http://localhost:4321 and reloads on change. `npm run build` writes the finished site to `dist/`.

## Put it on the web

Only the contents of `dist/` go on the web server. Everything else in this repository is the source used to produce it.

1. Run `npm run build` with no `SITE_BASE` set. This builds for the domain root, https://www.blugraph.com.
2. Upload everything inside `dist/` to the web root of the host (for example `public_html`), keeping the folders as they are.
3. The host must serve `index.html` for a folder address (`/demo/` serves `/demo/index.html`) and should serve `404.html` for missing pages. Any ordinary static host does both.
4. The site must be served over https. The demo booking calendar will not display on an http page.

Links between pages are relative, so the site also works when `dist/index.html` is opened directly from a folder. If you have the zip, unzip it first: a page opened from inside the zip cannot find its styles.

Do not edit files in `dist/` by hand. They are overwritten by the next build, and `dist/` is not stored in this repository.

`SITE_BASE` is only for a preview under a sub-path. The GitHub Pages workflow sets `SITE_BASE=/blugraph-website`, which adds noindex and points `404.html` at that address. Do not upload a build made that way to blugraph.com.

## What is in the site

| Section | Address | Source |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| Solutions (6 areas, 20 solutions) | `/solutions/…` | `src/pages/solutions/`, `src/data/areas.js`, `src/data/solutions.js` |
| Products | `/products/…` | `src/pages/products/`, `src/data/products.js` |
| BluLog platform | `/platform/…` | `src/pages/platform/` |
| Services, company, contact | `/services/`, `/company/`, `/contact/` | `src/pages/` |
| Insights (20 articles) | `/insights/…` | `src/pages/insights/*.md` |
| Free demo and consultation | `/demo/` | `src/pages/demo.astro` |
| Privacy | `/privacy/` | `src/pages/privacy.astro` |

## Where to change things

- `src/data/site.js`: phone, email, offices, WhatsApp number, booking page address, form service addresses
- `src/data/solutions.js`: the 20 solutions
- `src/data/areas.js`: the six application areas
- `src/data/products.js`: product pages
- `src/data/figures.json` and `public/img/solutions/`: pictures and charts for each solution
- `public/briefs/` and `src/data/briefs.json`: the solution brief PDF offered on each solution page
- `src/pages/insights/`: one Markdown file per article
- `src/layouts/Base.astro`: header, navigation and footer
- `src/components/`: shared parts such as solution diagrams, forms and the certificate badge
- `src/styles/global.css`: colours and layout

## Free demo and consultation page

`/demo/` embeds a Microsoft Bookings page. The address is `bookingUrl` in `src/data/site.js`.

- Visitors choose a one-hour slot and fill in their details on the Bookings page. Bookings sends the confirmation, the calendar invitation and the staff notifications. The website stores nothing.
- Slots, staff, questions and notifications are all set in Microsoft Bookings, not in this repository.
- The page also has a button that opens the Bookings page in a new tab and a button that starts a WhatsApp message to the number in `site.js`.
- If `bookingUrl` is emptied, the page falls back to a request form (`src/components/DemoForm.astro`). That form opens the visitor's email app until `demoEndpoint` is set to a form service address.

## Quote form

The quote form on `/contact/` opens the visitor's email app until `formEndpoint` in `site.js` is set to a form service address.

## Preview on GitHub Pages

`.github/workflows/pages.yml` builds and publishes the preview on every push to `main`. The preview adds noindex to every page so search engines do not list it.

## Not in this repository

- `dist/` and `node_modules/`: produced by the commands above
- `marketing/`: working files kept on the local machine only
