import type { MetadataRoute } from 'next';
import { LAST_UPDATED as EISENHOWER_MATRIX_UPDATED } from '@/pages/eisenhowerMatrix';
import { LAST_UPDATED as HELP_UPDATED } from '@/pages/help';
import { LAST_UPDATED as HOME_UPDATED } from '@/pages/home';
import { LAST_UPDATED as PRIVACY_UPDATED } from '@/pages/privacy';
import { SITE_URL } from '@/shared/consts';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: HOME_UPDATED },
    {
      url: `${SITE_URL}/eisenhower-matrix`,
      lastModified: EISENHOWER_MATRIX_UPDATED,
    },
    { url: `${SITE_URL}/help`, lastModified: HELP_UPDATED },
    { url: `${SITE_URL}/privacy`, lastModified: PRIVACY_UPDATED },
  ];
}
