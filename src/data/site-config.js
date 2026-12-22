const productUrlDefault = 'https://tajikraft.netlify.app/';

function parseSiteUrl(value) {
  const configured = value?.trim();
  if (!configured) return '';

  let url;
  try {
    url = new URL(configured);
  } catch {
    throw new Error('SITE_URL must be a valid absolute URL containing only the site origin.');
  }

  if (
    !['https:', 'http:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    (url.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
  ) {
    throw new Error('SITE_URL must be a production HTTPS origin with no path, query, or fragment.');
  }

  return url.origin;
}

function parseProductUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('TAJIKRAFT_PRODUCT_URL must be a valid absolute HTTPS URL.');
  }

  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('TAJIKRAFT_PRODUCT_URL must be an HTTPS URL without embedded credentials.');
  }

  return url.href;
}

export const siteConfig = {
  siteUrl: parseSiteUrl(process.env.SITE_URL),
  productUrl: parseProductUrl(process.env.TAJIKRAFT_PRODUCT_URL?.trim() || productUrlDefault),
  ga4MeasurementId: 'G-HVSQFVLXY4',
};
