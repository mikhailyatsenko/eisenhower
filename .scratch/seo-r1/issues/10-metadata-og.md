# 10: Метаданные и превью ссылок

**What to build:** В выдаче видно, что матрица бесплатная и без регистрации, а ссылка в мессенджере открывается с картинкой и описанием. Срез X [спеки](../spec.md), раздел «X. Главная под поиск».

**Blocked by:** 09 (About; срез W закрыт).

**Status:** ready-for-agent

- [ ] Title и description главной дословно из спеки. Видимый h1 не изменился.
- [ ] У каждой индексируемой страницы свои title, description, canonical, `og:title`, `og:description`, `og:url`, картинка и Twitter-карточка. `og:site_name` общий.
- [ ] Картинка 1200×630, статический файл с alt: скриншот заполненной матрицы у главной, About, Help и Privacy, `image` из frontmatter у статьи.
- [ ] `WebSite` JSON-LD только на главной: `name` «Eisenhower Matrix», `alternateName` «Howereisen», `url`.
- [ ] Нет `FAQPage`, `HowTo`, `BreadcrumbList`, `WebApplication`.
- [ ] Тест обходит все страницы sitemap: метаданные уникальны, файлы картинок существуют, JSON-LD разбирается.
- [ ] Превью ссылки на preview или после выхода проверено хотя бы в одном мессенджере.

## Comments

- Из тикета 09: Rich Results Test просит у `datePublished` и `dateModified` время и часовой пояс (необязательное замечание). Сейчас в JSON-LD уходит `YYYY-MM-DD` из frontmatter и `LAST_UPDATED`. Можно дописать время в `getArticleJsonLd` и `getProfileJsonLd`, сами поля не менять.
- Компонент для structured data уже есть: `shared/ui/jsonLd`.
