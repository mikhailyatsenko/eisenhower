# 10: Метаданные и превью ссылок

**What to build:** В выдаче видно, что матрица бесплатная и без регистрации, а ссылка в мессенджере открывается с картинкой и описанием. Срез X [спеки](../spec.md), раздел «X. Главная под поиск».

**Blocked by:** 09 (About; срез W закрыт).

**Status:** ready-for-human

- [x] Title и description главной дословно из спеки. Видимый h1 не изменился.
- [x] У каждой индексируемой страницы свои title, description, canonical, `og:title`, `og:description`, `og:url`, картинка и Twitter-карточка. `og:site_name` общий.
- [x] Картинка 1200×630, статический файл с alt: скриншот заполненной матрицы у главной, About, Help и Privacy, `image` из frontmatter у статьи.
- [x] `WebSite` JSON-LD только на главной: `name` «Eisenhower Matrix», `alternateName` «Howereisen», `url`.
- [x] Нет `FAQPage`, `HowTo`, `BreadcrumbList`, `WebApplication`.
- [x] Тест обходит все страницы sitemap: метаданные уникальны, файлы картинок существуют, JSON-LD разбирается.
- [ ] Превью ссылки на preview или после выхода проверено хотя бы в одном мессенджере.

## Comments

- Из тикета 09: Rich Results Test просит у `datePublished` и `dateModified` время и часовой пояс (необязательное замечание). Сейчас в JSON-LD уходит `YYYY-MM-DD` из frontmatter и `LAST_UPDATED`. Можно дописать время в `getArticleJsonLd` и `getProfileJsonLd`, сами поля не менять.
- Компонент для structured data уже есть: `shared/ui/jsonLd`.
- **Код.** Метаданные каждой страницы собирает `getPageMetadata` из `shared/lib`: роут передаёт title, description, путь и, если есть своя, картинку. `WebSite` — `src/pages/home/lib`.
- **Отступление от спеки:** `siteName` не в root layout, а в `getPageMetadata`. Next заменяет `openGraph` родителя целиком, и общее поле из root до страниц не дошло бы. У 404 превью нет.
- **Общая картинка** — `public/link-preview.png` (1200×630), одна на главную, About, Help и Privacy. Снята на демо-матрице в окне 960×504 с масштабом 1,25, чтобы текст читался в маленьком превью. На время съёмки высота квадрантов уменьшена стилем до 164px, футер скрыт.
- **Даты в JSON-LD** статьи и About теперь с временем: `2026-12-24T00:00:00Z` (`shared/lib/toDateTime`). Frontmatter, `LAST_UPDATED` и sitemap не менялись.
- **Тест** — `src/app/tests/metadata.test.tsx`. Новую статью он находит в sitemap сам, новую текстовую страницу надо добавить в `ROUTES`.
- **Сборка, 24.12.2026:** в HTML `next start` теги есть на всех пяти страницах, все они статические.
- **После выхода среза X на howereisen.com:** превью ссылки в мессенджере (последний пункт) и повторный Rich Results Test хаба и About, что замечаний о датах больше нет.
