import type { MetadataRoute } from 'next';
import { LAST_UPDATED as ABOUT_UPDATED } from '@/pages/about';
import { LAST_UPDATED as HELP_UPDATED } from '@/pages/help';
import { LAST_UPDATED as HOME_UPDATED } from '@/pages/home';
import { LAST_UPDATED as PRIVACY_UPDATED } from '@/pages/privacy';
import { getPublishedArticles } from '@/entities/article';
import { SITE_URL } from '@/shared/consts';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: HOME_UPDATED },
    ...getPublishedArticles().map(({ slug, updated }) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: updated,
    })),
    { url: `${SITE_URL}/help`, lastModified: HELP_UPDATED },
    { url: `${SITE_URL}/about`, lastModified: ABOUT_UPDATED },
    { url: `${SITE_URL}/privacy`, lastModified: PRIVACY_UPDATED },
  ];
}
