import { AUTHOR } from '@/entities/article';
import { SITE_URL } from '@/shared/consts';
import { toDateTime } from '@/shared/lib/toDateTime';
import { JOB_TITLE, LAST_UPDATED, LINKEDIN_URL } from '../consts';

/** The author for search engines: the same person who signs the Articles */
export const getProfileJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateModified: toDateTime(LAST_UPDATED),
  mainEntity: {
    '@type': 'Person',
    name: AUTHOR.name,
    url: AUTHOR.url,
    image: `${SITE_URL}${AUTHOR.photo}`,
    jobTitle: JOB_TITLE,
    sameAs: [LINKEDIN_URL],
  },
});
