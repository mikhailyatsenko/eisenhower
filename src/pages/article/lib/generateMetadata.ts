import type { Metadata } from 'next';
import { getPageMetadata } from '@/shared/lib/getPageMetadata';
import type { ArticleRouteProps } from '../types';
import { getRouteArticle } from './getRouteArticle';

export const generateMetadata = async (
  props: ArticleRouteProps,
): Promise<Metadata> => {
  const { slug, title, description, image, status } =
    await getRouteArticle(props);
  return {
    ...getPageMetadata({ title, description, path: `/${slug}`, image }),
    // A draft opens on a preview, but not for search
    ...(status === 'draft' && { robots: { index: false } }),
  };
};
