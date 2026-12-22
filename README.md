# TajiKraft Knowledge

A lightweight six-page educational publication exploring hairstyles, hair characteristics, salon consultations and personalised beauty technology. This is a separate project from the TajiKraft consultation application.

## Requirements and local preview

Requires Node.js 20 or later. The site uses Node.js built-ins only; there are no package dependencies or lockfile to install. Run:

```sh
npm run build
npm run dev
```

Open `http://localhost:3000`. `npm run build` creates `dist/index.html`, the five other route documents, shared assets and a `404.html`. Pages are prerendered and readable without client-side JavaScript. The preview server returns HTTP 404 for unknown paths. Static hosts must serve the generated `dist/` directory and configure their not-found response to return the included `404.html` with HTTP 404.

## Brand, navigation, and links

The shared crown logo is implemented without React or a new icon dependency in `src/components/logo.js`, matching the supplied component’s espresso rounded-square, gold Crown stroke and TajiKraft wordmark. The standalone `public/favicon.svg` reuses that crown mark and is copied into the generated site root. The responsive, keyboard-accessible shared navigation is in `src/components/navigation.js` with its small interaction controller and styles alongside it. A common footer includes all six routes, page-specific related reading and the main consultation product link.

The site origin and consultation destination are centralized in `src/data/site-config.js`. Set `SITE_URL` to the verified production **origin only** (HTTPS, with no path) in the build environment. `netlify.toml` configures Netlify production builds to publish `dist/` and supplies the production origin. Other deployment environments must set `SITE_URL` themselves. Without this value, the build omits canonical URLs, `og:url`, structured data and `sitemap.xml`, and prints a warning rather than publishing incorrect URLs. Invalid values stop the build.

`TAJIKRAFT_PRODUCT_URL` defaults to the consultation product at `https://tajikraft.netlify.app/`. Set it only if that destination changes; it is validated separately from the Knowledge site origin.

Google Analytics 4 is configured centrally in `src/data/site-config.js` and inserted into the shared `<head>` for all six public pages. The Google tag's normal configuration sends one automatic `page_view` per page load; no manual page-view event is added. Clicking a link to the consultation product sends `consultation_app_click` with the clicked URL in `link_url`. The site has no consent mechanism; this integration does not add one. Do not send names, phone numbers, photographs, or sensitive information to Analytics.

## Add approved ImageKit URLs

Edit **`src/data/images.js`**. Replace an image entry's empty `url` with an owner-approved ImageKit URL and update its descriptive `alt`. The build reads this file directly and never rewrites it. Supplied images are lazy-loaded except for the homepage hero; empty entries render labelled placeholders with stable layout space. No image URLs are invented or bundled. A social image is emitted only when the corresponding approved URL is configured.

## Production SEO and deployment

Build with `npm run build` and publish the contents of `dist/` to a static host that supports the six clean routes and the provided 404 page. With `SITE_URL` set, the build emits page-specific canonicals and Open Graph URLs, WebSite/Organization/WebPage metadata, visible-page breadcrumbs and a six-route sitemap referenced by `robots.txt`. Search indexing, rankings and answer-engine visibility are not guaranteed by deployment or structured data.

## Structure

- `build.mjs` — central page copy, metadata and static generation.
- `src/components/` — shared logo, header, footer, responsive navigation styles and menu behavior.
- `public/favicon.svg` — standalone SVG favicon using the existing crown logo.
- `src/data/images.js` — documented owner-supplied image URL configuration.
- `src/data/site-config.js` — validated site-origin and consultation-product URL configuration.
- `server.mjs` — local static preview server.
- `architecture.md`, `requirements.md` — architecture and product requirements.
- `dist/` — generated output; excluded from the source ZIP/repository.

No authentication, CMS, backend, database, sign-up, paid API, or platform-specific runtime is required. Typography fonts are requested from Google Fonts when online; Georgia and Arial system fallbacks remain available offline.
