# Технический и on-page аудит howereisen.com

Дата: 2026-10-07. Задача: [02-technical-onpage-audit](../issues/02-technical-onpage-audit.md).

Как проверял:
- живой сайт через `curl` с User-Agent Googlebot smartphone;
- отрендеренный DOM, Lighthouse (mobile) и performance trace через chrome-devtools: desktop без троттлинга, mobile со Slow 4G и CPU 4x;
- код: `app/`, `src/app/layouts/`, `src/pages/*`, `src/shared/ui/footer`, `public/`.

Файлы этих страниц в рабочей ветке не отличаются от `main`, значит прод собран из того же кода.

Каждая находка помечена одной из двух меток:
- **очевидная правка** — делать без обсуждения;
- **требует решения** — есть развилка или цена, решать в спеке.

## Сводка

Технически сайт исправен. Страницы отдают 200, несуществующий URL отдаёт 404. `robots.txt` всё разрешает. Canonical самоссылочный. Lighthouse SEO 100. LCP в лаборатории 1,0 с (desktop) и 1,9 с (mobile, Slow 4G), CLS 0. Ничего не блокирует индексацию.

Есть пробелы в метаданных: нет Open Graph и Twitter-карточек, нет OG-картинок, нет ни одного блока structured data. Главная до гидрации почти пустая. `lastmod` в sitemap врёт. Внутренние ссылки на `/eisenhower-matrix` есть только в футере. Для статуса «Обнаружена, не проиндексирована» технической причины не нашлось. По документации Google это вопрос спроса на краулинг: популярность и качество сайта.

## 1. HTML до гидрации

**Что видит бот без JS** (`curl` главной, 5,4 КБ br / 22,8 КБ HTML):
- шапка («Matrix / List», «Saved only on this device», «Sign in»);
- `h1` «Eisenhower Matrix — prioritize tasks by urgency and importance»;
- «Loading…» вместо матрицы;
- футер с e-mail и двумя ссылками.

Квадрантов, примеров задач и ссылки «How it works →» в HTML нет. Причина в `TaskMatrix`: он рендерит `LoaderFullScreen`, пока не ответил Firebase auth и не восстановлен UI-стор (`src/widgets/taskMatrix/ui/taskMatrix/TaskMatrix.tsx:119`).

После JS в DOM появляются четыре `h2` (Do First, Schedule, Delegate, Eliminate), примеры задач и ссылка «How it works →».

`/eisenhower-matrix` и `/privacy` — server components. Весь текст есть в HTML: 61 КБ у статьи, 25 КБ у privacy.

**Что говорит Google.** Googlebot рендерит JS, но «server-side or pre-rendering is still a great idea because it makes your website faster for users and crawlers, and not all bots can run JavaScript». См. [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), обновлено 2026-03-04. В марте 2026 Google убрал из документации тезис, что JS «мешает» поиску ([changelog, 2026-03-04](https://developers.google.com/search/updates)). Поэтому для Google пустая главная до гидрации не блокер. Но главная тонкая и после рендера: h1, четыре заголовка квадрантов и примеры.

- **1.1 требует решения.** Отдавать статичный каркас матрицы в SSR: квадранты, критерии, примеры, ссылку «How it works →». Сейчас SSR отдаёт лоадер. Это правка архитектуры `TaskMatrix`: пустая матрица сервером, задачи из localStorage после гидрации. Риск — мигание у вернувшегося пользователя, ради которого лоадер и стоит. Проще и полезнее для SEO текст ниже первого экрана (задача [07](../issues/07-home-below-the-fold.md)). Он не зависит от auth и может быть server component.

## 2. Title, description, canonical, OG/Twitter

| URL | `<title>` | description | canonical |
|---|---|---|---|
| `/` | Eisenhower Matrix - Online App | Organize your priorities and workload | `https://howereisen.com` |
| `/eisenhower-matrix` | Eisenhower Matrix Explained: Four Quadrants with Examples | How the Eisenhower Matrix sorts tasks… No sign-up. | `…/eisenhower-matrix` |
| `/privacy` | Privacy Policy \| Eisenhower Matrix | Privacy Policy for Eisenhower Matrix application | `…/privacy` |

У всех трёх: `lang="en"`, viewport есть. Нет ни `og:*`, ни `twitter:*`, ни `og:site_name`. Файлов `opengraph-image` нет: `/opengraph-image` отдаёт 404.

- **2.1 очевидная правка.** Description главной («Organize your priorities and workload») не говорит, что это бесплатное приложение-матрица без регистрации. Google просит уникальные описательные title и description ([Title links](https://developers.google.com/search/docs/appearance/title-link), [Snippets](https://developers.google.com/search/docs/appearance/snippet)). Title главной допустим. Можно усилить («Eisenhower Matrix — Free Online Priority App, No Sign-up»), но формулировку лучше сверить с исследованием спроса ([01](../issues/01-search-demand-research.md)).
- **2.2 очевидная правка.** Добавить `openGraph` и `twitter` в metadata: в root layout общие поля и `siteName`, на страницах свои. Добавить `opengraph-image` для главной и статьи: файл или `ImageResponse`, 1200×630. С марта 2026 Google прямо пишет, что берёт **og:image** наравне со schema.org `image` для миниатюр в Search и Discover. Картинка должна быть релевантной: не логотип, без крупного текста, без экстремальных пропорций ([Image SEO: preferred image](https://developers.google.com/search/docs/appearance/google-images), обновлено 2026-03-02). Для статьи подойдёт скриншот приложения: в каждой статье он будет по решению карты.
- **2.3 очевидная правка (косметика).** Canonical главной `https://howereisen.com`, в sitemap `https://howereisen.com/`. Для корня это один URL, вреда нет. Для единообразия можно оставить как есть.

## 3. Structured data

На сайте нет ни одного `application/ld+json`. Ниже — что Google показывает на 2026-10 ([Search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), обновлено 2026-06-15; [changelog](https://developers.google.com/search/updates)):

| Тип | Статус в Google 2026 | Подходит ли сайту |
|---|---|---|
| `FAQPage` | **Убран.** Rich result не показывается с 7 мая 2026, документация удалена в июне 2026. С 2023 года показывался только авторитетным gov/health-сайтам | Нет. Не добавлять |
| `HowTo` | Убран в сентябре 2023 на desktop и mobile | Нет |
| Sitelinks search box (`WebSite` + `SearchAction`) | Убран в ноябре 2024 | Нет |
| `WebSite` (site name) | Работает. «To indicate your site name preference, add WebSite structured data to your home page… WebSite structured data is most important» ([Site names](https://developers.google.com/search/docs/appearance/site-names)) | Да |
| `Organization` | Работает: логотип и сведения в knowledge panel ([Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), 2026-09-08) | Слабо: сайт одного автора, не компания |
| `ProfilePage` + `Person` | Работает для страниц профиля | Да, на будущей странице About |
| `Article` / `BlogPosting` | Работает: помогает понять заголовок, автора, даты и картинку | Да, на `/eisenhower-matrix` и будущих статьях |
| `BreadcrumbList` | Работает **только на desktop**. С января 2025 на mobile не показывается ([Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), 2026-09-08) | Пока нет иерархии. Решать после архитектуры контента |
| `SoftwareApplication` / `WebApplication` | Работает. Обязательны `name`, `offers.price` (0 для бесплатного) **и** `aggregateRating` или `review` по правилам review snippet ([Software app](https://developers.google.com/search/docs/appearance/structured-data/software-app)) | Только при настоящих отзывах на странице |

Для AI Overviews и AI Mode «there's also no special schema.org structured data that you need to add», и не нужны `llms.txt` или особые файлы ([AI features](https://developers.google.com/search/docs/appearance/ai-features); [changelog 2026-06-15](https://developers.google.com/search/updates) про `llms.txt`).

- **3.1 очевидная правка.** `WebSite` JSON-LD на главной (`name`, `url`, при желании `alternateName`) и `og:site_name`. Иначе имя сайта в выдаче Google выберет сам из title и заголовков.
- **3.2 очевидная правка, когда есть автор.** `Article` с `author` (Person с `url` на About), `datePublished` и `dateModified`, `image` на `/eisenhower-matrix` и каждой новой статье. `ProfilePage` на About. Зависит от задачи [04](../issues/04-content-format-and-authorship.md).
- **3.3 требует решения.** `WebApplication` без рейтинга не даст rich result. Рейтинг можно ставить только из настоящих видимых отзывов, иначе это нарушение review snippet guidelines. Варианты: (а) не делать; (б) разметить без рейтинга ради понимания сущности, без ожидания сниппета; (в) собирать отзывы. Кандидат для [06](../issues/06-seo-driven-product-features.md).
- **3.4 очевидная правка (не делать).** Не добавлять `FAQPage` к FAQ в статье и `HowTo` к инструкции: Google их больше не показывает.

## 4. Sitemap, robots, внутренние ссылки, футер

`robots.txt`: `User-Agent: * / Allow: /` и `Sitemap: https://howereisen.com/sitemap.xml`. Всё в порядке.

`sitemap.xml` собирается статически при билде (`x-vercel-cache: HIT`). У всех трёх URL одинаковый `lastmod` 2026-10-02T13:49:09Z — время деплоя, плюс `changefreq` и `priority`.

Google: «Google ignores `<priority>` and `<changefreq>` values» и «uses the `<lastmod>` value if it's consistently and verifiably… accurate». `lastmod` должен отражать значимые изменения контента ([Build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), 2026-07-08). Сейчас `lastmod` меняется на каждом деплое у всех страниц и не совпадает с реальными правками. Google вправе перестать ему доверять, и тогда `lastmod` не поможет быстро переобойти новые статьи.

- **4.1 очевидная правка.** `lastModified` — реальная дата последней значимой правки страницы: константа рядом со страницей или дата из frontmatter статьи. Можно не указывать вовсе. Не `new Date()`.
- **4.2 очевидная правка (косметика).** Убрать `changeFrequency` и `priority`: Google их игнорирует.

Внутренние ссылки:
- главная до JS ссылается на `/eisenhower-matrix` и `/privacy` только из футера; «How it works →» появляется после рендера;
- статья ссылается на `/` кнопкой «Open the matrix» и футером;
- других страниц нет.

Футер (`src/shared/ui/footer/Footer.tsx`) — `'use client'`. Текст в нём `text-xs text-gray-400 opacity-60`. Lighthouse отметил недостаточный контраст и маленькие touch targets у обеих ссылок. На главной это сейчас единственные ссылки из SSR-HTML.

- **4.3 требует решения.** Где ставить заметные контекстные ссылки на статьи: текст под первым экраном главной ([07](../issues/07-home-below-the-fold.md)), перелинковка статей ([05](../issues/05-content-architecture.md)), футер как навигация по разделам. Google находит страницы по ссылкам, и популярность URL влияет на crawl demand (см. раздел 6).
- **4.4 очевидная правка.** Контраст и размер ссылок футера (`opacity-60` на `gray-400`) — a11y-находка Lighthouse, вписывается в FSD без развилок. Футер можно сделать server component: интерактивна только подсказка «Quick add» (`isTouchDevice`), её можно вынести в маленький клиентский остров.

## 5. Core Web Vitals и вес

Полевых данных CrUX у сайта нет: мало трафика.

Лабораторные замеры:

| Страница | Условия | LCP | CLS | TTFB |
|---|---|---|---|---|
| `/` | desktop, без троттлинга | 1,04 с (render delay 0,99 с) | 0 | 52 мс |
| `/eisenhower-matrix` | mobile, Slow 4G + CPU 4x | 1,93 с (render delay 1,87 с) | 0 | 59 мс |

Оба значения в «good» (LCP < 2,5 с).

Lighthouse (mobile, главная): SEO 100, Accessibility 93, Best Practices 77.
- Best Practices снижен из-за third-party cookies от `apis.google.com` (Firebase Auth / gapi).
- Accessibility снижен из-за контраста футера, `label-content-name-mismatch` на кнопках заголовков квадрантов и target-size ссылок футера.

Вес: статические JS+CSS ≈ 387 КБ (br) на главной и **≈ 374 КБ на текстовой статье**. Общий `AppShell` тянет на каждую страницу Firebase, синхронизацию и шапку с авторизацией. HTML: 5,4 КБ (главная) и 9,7 КБ (статья) в br.

Все страницы рендерятся динамически: root layout читает `cookies()` ради темы. Ответ `cache-control: private, no-cache, no-store`, `x-vercel-cache: MISS`, TTFB 250–300 мс из Европы.

Google: Core Web Vitals и page experience влияют на ранжирование, но «there's no single ranking signal», а релевантный контент важнее ([Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience), 2026-09-22).

- **5.1 требует решения.** Статьи не должны грузить приложение. Варианты: отдельный layout или route group для контента без `CloudMatrixSync`, `LeaveGuard` и тяжёлой шапки; либо ленивый импорт Firebase. Сейчас метрики в норме, но каждая статья несёт ~370 КБ лишнего JS, и при 5–15 статьях это станет заметно. Связано с [05](../issues/05-content-architecture.md).
- **5.2 требует решения.** Тема через cookie делает весь сайт динамическим: нет CDN-кэша, нет `ETag` для Googlebot. Альтернатива — inline-скрипт темы до гидрации и статический рендер. Для SEO это мелочь, для TTFB и стоимости заметно. Не срочно.

## 6. Что ещё объясняет «Обнаружена, не проиндексирована»

Определение Google: «The page was found by Google, but not crawled yet. Typically, Google wanted to crawl the URL but this was expected to overload the site; therefore Google rescheduled the crawl.» Рекомендуемое действие: никакого ([Page indexing report](https://support.google.com/webmasters/answer/7440203)).

У сайта из трёх URL перегрузки быть не может, значит дело в **crawl demand**. Google называет факторы:
- «size, update frequency, page quality, and relevance, compared to other sites»;
- **popularity**: «URLs that are more popular on the Internet tend to be crawled more often»;
- site moves, которые временно повышают спрос на переобход ([Crawl budget](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget), 2026-07-22).

Технических блокеров не найдено:
- нет `noindex` и `X-Robots-Tag`;
- статья отдаёт 200 и полный текст в HTML;
- статья есть в sitemap;
- canonical на себя.

Возможные объяснения, кроме тонкого контента и отсутствия ссылок (это уже в Notes карты):
- **6.1 требует решения (проверить в GSC).** Подан ли **Change of Address** со старого `eisenhower-psi.vercel.app`. Google: «If you're changing domain names or subdomains, submit a Change of Address in Search Console for the old site». С июня 2026 — для всех верифицированных вариантов старого домена; редиректы держать не меньше года ([Site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), 2026-08-20). Без этого сигналы старого домена переходят медленнее. Нюанс: на старом домене файл верификации `/google59240e65cca195df.html` теперь тоже отдаёт 301. Если свойство старого домена было подтверждено этим файлом, подтверждение может слететь. Проверить, что свойство `eisenhower-psi.vercel.app` в GSC ещё подтверждено, и подать Change of Address. Это делает человек: агент в GSC не заходит.
- **6.2 очевидная правка (ручная, в GSC).** URL Inspection → Request indexing для `/eisenhower-matrix`. Индексацию это не гарантирует, но ставит URL в очередь обхода.
- **6.3** На статью ведут только ссылки из футера (boilerplate) и ничего извне. Это пункт 4.3 и задачи про обратные ссылки ([03](../issues/03-backlink-channels-research.md), [08](../issues/08-backlink-plan.md)).
- **6.4** `/privacy` в статусе «Обнаружена, не проиндексирована» — норма, бороться за неё незачем.

## 7. Мелочи вне SEO

- **7.1 очевидная правка.** `public/manifest.json`: `"name": "App"`. Иконки `android-icon-36x36…144x144` указаны, но в `public/` их нет, есть только 192. На поиск не влияет, но это битые ссылки.
- **7.2 очевидная правка.** Заголовки квадрантов — кнопки, у которых accessible name не совпадает с видимым текстом (Lighthouse `label-content-name-mismatch`). Это a11y, сверить с `docs/agents/a11y-checklist.md`.

## Источники

- Google Search Central changelog: https://developers.google.com/search/updates (удаление FAQ rich result 2026-05-08 и 2026-06-15; `og:image` 2026-03-02; JS 2026-03-04; site move 2026-06-17; breadcrumb mobile 2025-01-22; sitelinks search box 2024-11-29; HowTo 2023-09)
- Search gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Software app: https://developers.google.com/search/docs/appearance/structured-data/software-app
- Breadcrumb: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- Organization: https://developers.google.com/search/docs/appearance/structured-data/organization
- Site names: https://developers.google.com/search/docs/appearance/site-names
- Image SEO (preferred image, `og:image`): https://developers.google.com/search/docs/appearance/google-images
- Title links: https://developers.google.com/search/docs/appearance/title-link
- AI features: https://developers.google.com/search/docs/appearance/ai-features
- Page experience: https://developers.google.com/search/docs/appearance/page-experience
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Build a sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Crawl budget: https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget
- Site moves: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Page indexing report: https://support.google.com/webmasters/answer/7440203
