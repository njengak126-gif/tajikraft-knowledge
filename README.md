# TajiKraft Knowledge

A lightweight six-page educational publication exploring hairstyles, hair characteristics, salon consultations and personalised beauty technology. This is a separate project from the TajiKraft consultation application.

## Requirements and local preview

Requires Node.js 20 or later; there are no external package dependencies. Run:

```sh
npm run build
npm run dev
```

Open `http://localhost:3000`. The generated HTML is in `dist/`. Each route is prerendered and meaningful without client-side JavaScript. To check the production output use `npm run build` and serve `dist/` with any static host. A host should map unknown paths to the included `404.html` with HTTP 404.

## Add approved ImageKit URLs

Edit **`src/data/images.js`**. Replace an image entry's empty `url` with the exact ImageKit URL you supply; preserve or refine the corresponding descriptive `alt`. The build uses responsive sizing and lazy loading for supplied images. Until a URL is entered, the site renders a labelled, decorative placeholder with the intended layout space. No external hairstyle photographs are bundled.

## Production SEO and product link configuration

Do not use a temporary or guessed domain. Before deployment, set:

```sh
SITE_URL=https://your-verified-production-domain
TAJIKRAFT_PRODUCT_URL=https://your-verified-consultation-product
npm run build
```

`SITE_URL` is the single production-origin setting. A confirmed value generates canonical and Open Graph URLs plus `dist/sitemap.xml` containing all six pages, and a matching sitemap reference in `robots.txt`. Without it, absolute canonical/OG URLs are omitted and no sitemap file is emitted; configure it before production. `TAJIKRAFT_PRODUCT_URL` controls the natural consultation links. Until set, the site identifies that link as awaiting configuration instead of inventing a destination.

## Deployment

Build with Node.js and publish the contents of `dist/` to a static host that supports clean URLs and 404 responses. Configure the two environment variables in the build environment; they are public URL configuration, not credentials. Verify every route, canonical URL, sitemap, robots.txt and 404 response on the final domain. Search indexing is not guaranteed by deployment or structured data.

## Structure

- `build.mjs` — central page copy, metadata and static generation.
- `src/data/images.js` — documented owner-supplied image URL configuration.
- `server.mjs` — local static preview server.
- `architecture.md`, `requirements.md` — product and design decisions.
- `dist/` — generated output; excluded from the source ZIP/repository.

No authentication, CMS, backend, database, sign-up, paid API, or third-party runtime is required. Typography fonts are requested from Google Fonts when online; Georgia and Arial system fallbacks remain available offline.
