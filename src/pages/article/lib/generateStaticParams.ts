import { getOpenArticles } from '@/entities/article';

export const generateStaticParams = () =>
  getOpenArticles().map(({ slug }) => ({ slug }));
