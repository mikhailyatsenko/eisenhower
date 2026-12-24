import { ArticleBody, Byline, getArticleJsonLd } from '@/entities/article';
import { OpenMatrixLink } from '@/shared/ui/openMatrixLink';
import { TextPage } from '@/shared/ui/textPage';
import { RelatedArticles } from '../components/RelatedArticles';
import { getRouteArticle } from '../lib';
import type { ArticleRouteProps } from '../types';

// Server component: the whole text is in the HTML for readers and search
export const ArticlePage = async (props: ArticleRouteProps) => {
  const article = await getRouteArticle(props);

  return (
    <TextPage as="article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // "</script>" in a text would end the element
          __html: JSON.stringify(getArticleJsonLd(article)).replace(
            /</g,
            '\\u003c',
          ),
        }}
      />
      <h1 className="mb-4 text-4xl font-bold">{article.h1}</h1>
      <Byline updated={article.updated} />
      <div className="my-10">
        <ArticleBody article={article} />
      </div>
      <RelatedArticles article={article} />
      <OpenMatrixLink />
    </TextPage>
  );
};
