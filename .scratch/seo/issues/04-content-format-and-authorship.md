# Формат статей, авторство и страница About

Type: grilling
Status: resolved

## Question

Как устроены статьи на сайте: где лежит текст (MDX в репозитории, TSX-компоненты как сейчас у `/eisenhower-matrix`, или что-то иное), как выглядит URL-схема статей, как подписывается автор (byline, дата обновления), что на странице About и откуда на неё ведут ссылки? Как идёт процесс «агент пишет черновик → автор вычитывает и добавляет личный опыт» и где проходит граница FSD для контентных страниц (слой `pages`, общий шаблон статьи)?

## Answer

Решено в grilling-сессии 2026-10-07.

**Формат.** Статьи — MDX-файлы в репозитории, `content/articles/<slug>.mdx`, с типизированным frontmatter: `title`, `description`, целевой запрос, `published`, `updated`, `status` (`draft`/`published`), `related`. Из frontmatter собираются `metadata`, `Article` JSON-LD, `lastmod` в sitemap и блок Related. Библиотеку (`@next/mdx` или `next-mdx-remote/rsc`) выбирает исполнитель. Требования: статическая сборка и падение билда на невалидном frontmatter. `/eisenhower-matrix` переезжает в MDX в том же релизе, URL не меняется, `ShortcutsTable` становится MDX-компонентом. Что из текста на ней остаётся, решает задача «Архитектура контента».

**URL.** Плоско от корня: слаг повторяет целевой запрос (`/eisenhower-matrix-examples`). Без `/blog` и `/guides`. Один роут `app/[slug]/page.tsx` с `generateStaticParams` и `dynamicParams = false`. Статические `/about` и `/privacy` приоритетнее.

**Подпись.** Под h1: «By Mykhailo Yatsenko · Updated <date>», имя ведёт на `/about`, маленький аватар. На странице видна только дата `updated`, в JSON-LD идут `datePublished` и `dateModified`. `updated` автор меняет вручную и только при значимой правке, и это же поле даёт `lastmod`. Дату из git не берём.

**About.** `/about`, TSX-страница `src/pages/about`, `ProfilePage` + `Person` JSON-LD. Фото, 2–3 абзаца «кто я и зачем сделал приложение» (черновик агента, автор переписывает), LinkedIn (`sameAs`), ссылка на GitHub-репозиторий проекта. GitHub-профиля и email нет. На About ведут футер всех страниц и подпись каждой статьи.

**Процесс.** Одна статья — один тикет `seo-r1`. Агент пишет MDX со `status: draft` по брифу и ставит `<AuthorNote todo="…" />` на место личного опыта. Скриншоты агент делает через Chrome DevTools MCP на демо-матрице и кладёт в `public/articles/<slug>/`. Draft не попадает в sitemap и `generateStaticParams`, поэтому в production отдаёт 404. Тест падает, если у published-статьи остался `AuthorNote todo`, нет ни одного скриншота или в `related` указан несуществующий или неопубликованный слаг. Тикет закрывается, когда автор вписал свой абзац и сам поставил `status: published`.

**FSD.**
- `content/articles/*.mdx` — тексты, вне `src`.
- `src/entities/article` — тип и валидация frontmatter, реестр (`getArticles`, `getArticle`), `Byline`, `AuthorNote`, `Screenshot`, построение `Article` JSON-LD.
- `src/pages/article` — `ArticlePage`: h1, подпись, тело, Related, CTA.
- `src/pages/about` — страница About.
- `shared/ui` — кнопка «Open the matrix».

Route group и отдельный layout без приложения решает задача «Рендеринг и layout контентных страниц».

**Перелинковка.** `related` во frontmatter заполняется вручную. Каждая статья ссылается на `/eisenhower-matrix`. Внизу каждой статьи шаблон ставит CTA «Open the matrix» → `/`, внутри текста автор может добавить свой. Хлебных крошек нет.

**Глоссарий.** В `CONTEXT.md` добавлен раздел Site content с терминами **Article** и **Author note**.
