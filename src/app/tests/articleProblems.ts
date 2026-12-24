import { statSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server.node';
import { Article, ArticleBody } from '@/entities/article';
import { SITE_URL } from '@/shared/consts';
import sitemap from '../../../app/sitemap';

const HUB = 'eisenhower-matrix';

const isPublicFile = (path: string) =>
  statSync(join(process.cwd(), 'public', path), {
    throwIfNoEntry: false,
  })?.isFile() ?? false;

/** What keeps an Article from going out; an empty list when it can */
export const articleProblems = (article: Article): string[] => {
  const text = document.createElement('div');
  text.innerHTML = renderToString(createElement(ArticleBody, { article }));

  const pages = sitemap().map(({ url }) => url.slice(SITE_URL.length));
  const images = [...text.querySelectorAll('img')].map(
    (image) => image.getAttribute('src')!,
  );
  const links = [...text.querySelectorAll('a')].map(
    (link) => link.getAttribute('href')!,
  );
  const isBroken = (href: string) => {
    if (/^(https?:|mailto:)/.test(href)) return false;
    const [path, anchor] = href.split('#');
    if (!path) return !text.querySelector(`[id="${anchor}"]`);
    return !pages.includes(path) && !isPublicFile(path);
  };

  const related = article.related === 'all' ? [] : article.related;
  const problems = [
    ...related
      .filter((slug) => !pages.includes(`/${slug}`))
      .map((slug) => `related to "${slug}", which is not published`),
    ...[article.image.src, ...images]
      .filter((src) => !isPublicFile(src))
      .map((src) => `no image ${src}`),
    ...links.filter(isBroken).map((href) => `broken link ${href}`),
  ];
  if (related.includes(article.slug)) problems.push('related to itself');
  if (article.slug !== HUB) {
    if (article.related === 'all')
      problems.push('related: all is for the hub only');
    if (!links.some((href) => href.split('#')[0] === `/${HUB}`))
      problems.push('no link to the hub');
  }

  // A draft may still wait for these
  if (article.status === 'published') {
    if (text.querySelector('[role="note"]'))
      problems.push('Author note is not written');
    if (!images.length) problems.push('no Screenshot');
  }
  return problems;
};
