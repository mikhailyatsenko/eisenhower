# 06: Help page

**What to build:** Пользователь по «How it works →» попадает на инструкцию к приложению. `/eisenhower-matrix` остаётся страницей о методе. Тикет закрывает срез U [спеки](../spec.md), разделы «Help page», «Футер», «Sitemap и manifest». Решение: [Архитектура контента](../../seo/issues/05-content-architecture.md).

**Blocked by:** 03 (Два layout: приложение и сайт).

**Status:** ready-for-agent

- [ ] `/help` — статическая страница со своими title, description и canonical, без подписи автора.
- [ ] На неё переехали «How to use the app» целиком с таблицами клавиш, «No sign-up needed», вопросы «Where are my tasks stored?» и «Is it free?».
- [ ] На `/eisenhower-matrix` остались What is, The four quadrants, «Keep the balance» и два вопроса про urgent и important. Инструкции там нет.
- [ ] «How it works →» над пустой матрицей ведёт на `/help`. Ссылка в шпаргалке `?` называется «Full help →» и ведёт туда же.
- [ ] Футер: Eisenhower Matrix guide → `/eisenhower-matrix`, Help, Privacy, e-mail автора.
- [ ] Sitemap: `/`, `/eisenhower-matrix`, `/help`, `/privacy`. `lastmod` — дата последней значимой правки, а не время сборки; `changeFrequency` и `priority` убраны.
- [ ] В manifest имя «Eisenhower Matrix», все указанные иконки существуют.
- [ ] Проверки раздела «How to use the app» из `serverPages.test` переехали на `/help`. Есть тесты на обе ссылки, футер, sitemap и manifest. axe на `/help`.
- [ ] Чек-лист: раздел U дополнен; поправлены D (страница метода, футер), F (пункт про «How to use the app»), H («On a phone»), I (ссылка шпаргалки).
- [ ] Когда закрыты тикеты 02–06, предложить PR `seo-r1` → `main` (срез U). На preview повторный запрос страницы отдаёт `x-vercel-cache: HIT`.

## Comments

- 24.12.2026: контактный адрес в футере — `yatsenkomike@gmail.com` (решение автора, тикет 01). Сейчас в `Footer.tsx` другой, заменить.
