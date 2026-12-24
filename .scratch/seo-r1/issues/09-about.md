# 09: About

**What to build:** Читатель по имени автора узнаёт, кто сделал приложение и зачем. Тикет закрывает срез W [спеки](../spec.md), пункт «About».

**Blocked by:** 01 (Материалы автора), 08 (Article: хаб из MDX).

**Status:** ready-for-agent

- [ ] `/about`: фото с alt, 2–3 абзаца, ссылки на LinkedIn и репозиторий проекта. Email и GitHub-профиля нет.
- [ ] Текст написан по фактам из тикета 01, ничего о биографии не додумано. Автор вычитал его до PR.
- [ ] Свои title, description, canonical. `ProfilePage` + `Person` JSON-LD, `sameAs` на LinkedIn. `url` автора в `Article` ведёт сюда.
- [ ] About есть в футере обеих групп и в sitemap со своей датой.
- [ ] Тесты: ссылка из подписи статьи и из футера, JSON-LD, sitemap, axe.
- [ ] Чек-лист: раздел W дополнен страницей About и футером.
- [ ] Фото автора заменило инициалы «MY» в подписи статьи (`Byline`, см. Comments тикета 08).
- [ ] На preview: `x-vercel-cache: HIT` и Lighthouse страницы статьи, числа в комментарии.
- [ ] Rich Results Test на preview или после выхода: хаб и About без ошибок.
- [ ] Предложить PR `seo-r1` → `main` (срез W).
