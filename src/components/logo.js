const crownSvg = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m2 7 4 10h12l4-10-6 4-4-6-4 6-6-4z"/><path d="M6 17h12"/></svg>';

export function renderLogo(size = 'md', descriptor = 'Knowledge') {
  const small = size === 'sm';
  return `<a class="brand" href="/" aria-label="TajiKraft Knowledge home"><span class="mark${small ? ' mark-sm' : ''}" aria-hidden="true">${crownSvg}</span><span class="brand-copy"><span class="brand-name"><span class="brand-taji">Taji</span><span class="brand-kraft">Kraft</span></span>${descriptor ? `<span class="brand-sub">${descriptor}</span>` : ''}</span></a>`;
}
