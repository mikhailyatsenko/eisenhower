import { notFound } from 'next/navigation';
import { getOpenArticles } from '@/entities/article';
import type { ArticleRouteProps } from '../types';

/** The Article of the address, or 404 */
export const getRouteArticle = async ({ params }: ArticleRouteProps) => {
  const { slug } = await params;
  return (
    getOpenArticles().find((article) => article.slug === slug) ?? notFound()
  );
};
