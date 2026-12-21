# Architecture & design

## Product
TajiKraft Knowledge is a small, static educational publication. A Node.js built-in-only generator prerenders six route-specific HTML documents, shared navigation, footer, metadata, CSS and a real 404 page. There is no client-side application framework, backend, authentication, database, CMS or paid runtime dependency. The generated `dist/index.html` is the homepage; a source-root `index.html` would conflict with this routing model and is not needed.

## Design direction
**Movement:** Modern independent beauty journal—editorial rather than SaaS. **Principles:** useful context before promotion; spacious, readable long-form pages; grounded, accessible color; restrained interactions. **Palette:** espresso and coffee establish warmth and focus, alabaster gives long-form reading room, and muted gold is used for emphasis rather than decoration overload. **Layout:** asymmetric editorial homepage, narrow reading column with a guide rail on topic pages, and compact route cards. **Signature elements:** fine gold rule, crown mark in an espresso rounded square, and framed image placeholders. **Interaction:** clear links and keyboard-visible focus; no unnecessary animation. Reduced-motion preferences are respected.

**Typography:** Playfair Display for editorial headings and DM Sans for navigation/body, with system fallbacks. **Brand essence:** practical hairstyle knowledge for people and professionals, connecting personal preferences to consultation; considered, welcoming, clear. **Voice:** direct, nuanced, non-prescriptive. Example: “A hairstyle is more than a reference photo.” “The best consultation is a conversation.” **Wordmark:** TajiKraft with the crown mark and Knowledge descriptor. **Signature color:** espresso `#241812` paired with muted gold `#B8904B`.

## Build and serving
Node.js 20+ and built-ins only. `build.mjs` writes the six prerendered routes, 404 document, styles and robots.txt under `dist/`. Netlify production builds use `netlify.toml` to publish `dist/` and set `SITE_URL` to the verified HTTPS origin; other production builds must set `SITE_URL` themselves to emit canonical/social URLs, structured data and the six-entry sitemap. With no origin configured, the build warns and omits those absolute-URL-dependent outputs. `TAJIKRAFT_PRODUCT_URL` is independent and defaults to the verified consultation destination. `server.mjs` is the local preview server and returns a real 404 status. Page content does not depend on JavaScript in visitors' browsers.

## Images and content
Approved ImageKit URLs are held centrally in `src/data/images.js`, with descriptive alt configuration; the build consumes this file without modifying it. Empty URLs render accessible, layout-preserving placeholders. Educational copy and route metadata are in the page definitions in `build.mjs`. Do not invent images, product behavior or catalogue claims.
