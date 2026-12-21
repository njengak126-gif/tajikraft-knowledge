# Architecture & design

## Product
TajiKraft Knowledge is a small, static educational publication. Six route-specific HTML documents are generated at build time from central content data, with shared navigation, footer, metadata conventions, typography and CSS. There is no backend, authentication, database, CMS or paid runtime dependency.

## Design direction
**Movement:** Modern independent beauty journal—editorial rather than SaaS. **Principles:** useful context before promotion; spacious, readable long-form pages; grounded, accessible color; restrained interactions. **Palette:** espresso and coffee establish warmth and focus, alabaster gives long-form reading room, and muted gold is used for emphasis rather than decoration overload. **Layout:** asymmetric editorial homepage, narrow reading column with a guide rail on topic pages, and compact route cards. **Signature elements:** fine gold rule, monogram seal, framed image placeholders. **Interaction:** clear links and keyboard-visible focus; no unnecessary animation. Reduced-motion preferences are respected.

**Typography:** Playfair Display for editorial headings and DM Sans for navigation/body, with system fallbacks. **Brand essence:** practical hairstyle knowledge for people and professionals, connecting personal preferences to consultation; considered, welcoming, clear. **Voice:** direct, nuanced, non-prescriptive. Example: “A hairstyle is more than a reference photo.” “The best consultation is a conversation.” **Wordmark:** TajiKraft set with a circular T monogram and Knowledge descriptor. **Signature color:** espresso `#241812` paired with muted gold `#B8904B`.

## Build and serving
Node.js built-ins only. `build.mjs` writes the six prerendered routes, 404 document, route manifest, styles and robots.txt under `dist/`. Set `SITE_URL` to the real verified public origin before production builds to emit absolute canonical/OG URLs and the six-entry sitemap. Set `TAJIKRAFT_PRODUCT_URL` to the verified consultation destination. `server.mjs` is a minimal preview server with real 404 responses. Basic page delivery does not depend on JavaScript in visitors' browsers.

## Images and content
Approved ImageKit URLs are held centrally in `src/data/images.js`, with descriptive alt configuration. Empty URLs render accessible, layout-preserving placeholders. Educational copy and route metadata are in the page definitions at the beginning of `build.mjs`. Do not invent images or catalogue claims.
