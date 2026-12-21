import { renderLogo } from './logo.js';

export function renderHeader(page, pages) {
  const links = pages.map((item) => `<a href="${item.path}"${item.path === page.path ? ' aria-current="page"' : ''}>${item.nav}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a><div class="topline"></div><header class="header"><nav class="nav wrap" aria-label="Primary navigation">${renderLogo('md')}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-links" aria-label="Open navigation menu"><span></span><span></span><span></span></button><div class="links" id="primary-links">${links}</div></nav></header>`;
}
