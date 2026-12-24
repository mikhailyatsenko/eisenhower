import { Article, ArticleCard, getRelatedArticles } from '@/entities/article';
import { TextSection } from '@/shared/ui/textSection';

/** Where to read on; nothing while there is nowhere to */
export const RelatedArticles = ({ article }: { article: Article }) => {
  const related = getRelatedArticles(article);
  if (!related.length) return null;

  return (
    <TextSection
      id="related"
      title={article.related === 'all' ? 'Go deeper' : 'Related'}
    >
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {related.map(({ slug, card }) => (
          <li key={slug}>
            <ArticleCard slug={slug} card={card} />
          </li>
        ))}
      </ul>
    </TextSection>
  );
};
