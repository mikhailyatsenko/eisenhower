# Технический и on-page аудит howereisen.com

Type: research
Status: resolved

## Question

Что видит поисковый бот на трёх страницах `howereisen.com` (`/`, `/eisenhower-matrix`, `/privacy`) и что из этого расходится с актуальными рекомендациями Google Search Central на 2026 год? Проверить по живому сайту и коду (`app/`, `src/app/layouts/index.tsx`, `src/pages/*`):

- HTML до гидрации: есть ли на главной текст, кроме h1, видна ли матрица без JS;
- title, description, canonical, Open Graph и Twitter-карточки, OG-картинки;
- structured data: что из `WebApplication`/`SoftwareApplication`, `FAQPage`, `HowTo`, `Article`, `BreadcrumbList`, `Organization`/`Person` Google в 2026 году реально показывает в выдаче и для чего подходит сайт;
- sitemap (`lastModified: new Date()` на каждой сборке), robots, внутренние ссылки между страницами, футер;
- Core Web Vitals и вес страниц (Lighthouse);
- что ещё может объяснить статус «Обнаружена, не проиндексирована» для `/eisenhower-matrix`.

Итог: список находок с указанием «требует решения» или «очевидная правка» и ссылками на первоисточники.

## Answer

Техника исправна. Нет блокеров индексации: 200 и 404 отдаются правильно, robots открыт, canonical на себя, Lighthouse SEO 100, LCP 1,0–1,9 с, CLS 0. Найдены пробелы:

- **Очевидные правки:**
  - Open Graph и Twitter-карточки и OG-картинки (с марта 2026 Google берёт `og:image` для миниатюр);
  - `WebSite` JSON-LD на главной ради имени сайта;
  - нормальный description главной;
  - `lastmod` в sitemap = реальная дата правки, а не `new Date()`; `changefreq` и `priority` Google игнорирует;
  - контраст и размер ссылок футера;
  - битые иконки в `manifest.json`.
- **Не добавлять** `FAQPage` (rich result убран 7 мая 2026) и `HowTo` (убран в 2023). `BreadcrumbList` показывается только на desktop.
- **Требует решения:**
  - главная до гидрации — только h1 и «Loading…», матрица ждёт Firebase auth. Решать через SSR-каркас или текст ниже первого экрана;
  - `WebApplication` даёт rich result только с настоящими отзывами;
  - статьи тянут ~370 КБ JS приложения, нужен отдельный layout;
  - cookie темы делает весь сайт динамическим, без CDN-кэша;
  - куда ставить контекстные ссылки на статьи (сейчас только футер).
- **«Обнаружена, не проиндексирована»** по Google — отложенный обход из-за низкого crawl demand (популярность и качество), технической причины нет. Проверить в GSC, подан ли Change of Address со старого `eisenhower-psi.vercel.app`: его файл верификации теперь отдаёт 301. Запросить индексацию статьи через URL Inspection.

Подробно, со ссылками на Google Search Central: [research](../research/technical-audit.md)
