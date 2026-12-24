import type { Metadata } from 'next';
import type { ArticleRouteProps } from '../types';
import { getRouteArticle } from './getRouteArticle';

export const generateMetadata = async (
  props: ArticleRouteProps,
): Promise<Metadata> => {
  const { slug, title, description, status } = await getRouteArticle(props);
  return {
    title,
    description,
    alternates: { canonical: `/${slug}` },
    // A draft opens on a preview, but not for search
    ...(status === 'draft' && { robots: { index: false } }),
  };
};
