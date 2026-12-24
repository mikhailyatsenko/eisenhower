import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getOpenArticles } from '@/entities/article';

export interface ArticleRouteProps {
  params: Promise<{ slug: string }>;
}

/** The Article of the address, or 404 */
export const getRouteArticle = async ({ params }: ArticleRouteProps) => {
  const { slug } = await params;
  return (
    getOpenArticles().find((article) => article.slug === slug) ?? notFound()
  );
};

export const generateStaticParams = () =>
  getOpenArticles().map(({ slug }) => ({ slug }));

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
