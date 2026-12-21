# TajiKraft Knowledge

A lightweight six-page educational publication exploring hairstyles, hair characteristics, salon consultations and personalised beauty technology. This is a separate project from the TajiKraft consultation application.

## Requirements and local preview

Requires Node.js 20 or later; there are no external package dependencies. Run:

```sh
npm run build
npm run dev
```

Open `http://localhost:3000`. The generated HTML is in `dist/`. Each route is prerendered and meaningful without client-side JavaScript. To check the production output use `npm run build` and serve `dist/` with any static host. A host should map unknown paths to the included `404.html` with HTTP 404.

## Brand, navigation, and links

The shared crown logo is implemented without React or a new icon dependency in `src/components/logo.js`, matching the supplied component’s espresso rounded-square, gold Crown stroke and TajiKraft wordmark. The responsive, keyboard-accessible shared navigation is in `src/components/navigation.js` with its small interaction controller and styles alongside it. A common footer includes all six routes, page-specific related reading and the main consultation product link.

The site origin and main product URL are centralized in `src/data/site-config.js`; set `SITE_URL` or `TAJIKRAFT_PRODUCT_URL` as build environment overrides if either address changes.

## Add approved ImageKit URLs

Edit **`src/data/images.js`**. Replace an image entry's empty `url` with the exact ImageKit URL you supply; preserve or refine the corresponding descriptive `alt`. The build uses responsive sizing and lazy loading for supplied images. Until a URL is entered, the site renders a labelled, decorative placeholder with the intended layout space. No external hairstyle photographs are bundled.

## Production SEO and deployment

`src/data/site-config.js` holds the verified deployed Knowledge origin and consultation URL. The origin generates canonical and Open Graph URLs plus `dist/sitemap.xml` containing all six pages, and a matching sitemap reference in `robots.txt`. You may override the origin with `SITE_URL` when changing domains. Build with `npm run build` and publish the contents of `dist/` to a static host that supports clean URLs and the provided 404 page. Verify each route, canonical, sitemap, robots, active navigation state and the real 404 response on the production domain. Search indexing is not guaranteed by deployment or structured data.

## Structure

- `build.mjs` — central page copy, metadata and static generation.
- `src/components/` — shared logo, header, footer, responsive navigation styles and menu behavior.
- `src/data/images.js` — documented owner-supplied image URL configuration.
- `src/data/site-config.js` — central site and actual consultation product URL configuration.
- `server.mjs` — local static preview server.
- `architecture.md`, `requirements.md` — product and design decisions.
- `dist/` — generated output; excluded from the source ZIP/repository.

No authentication, CMS, backend, database, sign-up, paid API, or third-party runtime is required. Typography fonts are requested from Google Fonts when online; Georgia and Arial system fallbacks remain available offline.
