import { renderLogo } from './logo.js';

export function renderFooter(page, pages, productUrl) {
  const destinations = pages.map((item) => `<a href="${item.path}"${item.path === page.path ? ' aria-current="page"' : ''}>${item.nav}</a>`).join('');
  const related = (page.cards || []).map(([title, , href]) => `<a href="${href}">${title}</a>`).join('');
  return `<footer class="footer"><div class="wrap"><div class="footer-inner"><div>${renderLogo('sm')}<p>Thoughtful knowledge for personal style.</p></div><div class="footer-nav-group"><h2>Explore Knowledge</h2><nav class="footer-links" aria-label="Footer primary navigation">${destinations}</nav></div>${related ? `<div class="footer-nav-group"><h2>Related reading</h2><nav class="footer-links" aria-label="Related reading">${related}</nav></div>` : ''}</div><div class="footer-product"><span>Ready to explore a look?</span><a href="${productUrl}" rel="external">Visit the TajiKraft consultation product →</a></div><div class="footer-note">Educational information is a starting point for personal exploration, not a promise of a particular result. © ${new Date().getFullYear()} TajiKraft Knowledge.</div></div></footer>`;
}
