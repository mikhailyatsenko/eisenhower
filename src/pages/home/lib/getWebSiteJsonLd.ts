import { SITE_NAME, SITE_URL } from '@/shared/consts';

/** The name of the site for search; only the home page may give it */
export const getWebSiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'Howereisen',
  url: `${SITE_URL}/`,
});
