// Confirmed live Knowledge deployment origin and existing TajiKraft product URL.
// Build environment variables may override these values when the deployment domain changes.
export const siteConfig = {
  siteUrl: (process.env.SITE_URL || 'https://tajikraftkn-kgb9vetb.manus.space').trim().replace(/\/$/, ''),
  productUrl: (process.env.TAJIKRAFT_PRODUCT_URL || 'https://tajikraft.netlify.app/').trim(),
};
