# 06: Help page

**What to build:** Пользователь по «How it works →» попадает на инструкцию к приложению. `/eisenhower-matrix` остаётся страницей о методе. Тикет закрывает срез U [спеки](../spec.md), разделы «Help page», «Футер», «Sitemap и manifest». Решение: [Архитектура контента](../../seo/issues/05-content-architecture.md).

**Blocked by:** 03 (Два layout: приложение и сайт).

**Status:** resolved

- [x] `/help` — статическая страница со своими title, description и canonical, без подписи автора.
- [x] На неё переехали «How to use the app» целиком с таблицами клавиш, «No sign-up needed», вопросы «Where are my tasks stored?» и «Is it free?».
- [x] На `/eisenhower-matrix` остались What is, The four quadrants, «Keep the balance» и два вопроса про urgent и important. Инструкции там нет.
- [x] «How it works →» над пустой матрицей ведёт на `/help`. Ссылка в шпаргалке `?` называется «Full help →» и ведёт туда же.
- [x] Футер: Eisenhower Matrix guide → `/eisenhower-matrix`, Help, Privacy, e-mail автора.
- [x] Sitemap: `/`, `/eisenhower-matrix`, `/help`, `/privacy`. `lastmod` — дата последней значимой правки, а не время сборки; `changeFrequency` и `priority` убраны.
- [x] В manifest имя «Eisenhower Matrix», все указанные иконки существуют.
- [x] Проверки раздела «How to use the app» из `serverPages.test` переехали на `/help`. Есть тесты на обе ссылки, футер, sitemap и manifest. axe на `/help`.
- [x] Чек-лист: раздел U дополнен; поправлены D (страница метода, футер), F (пункт про «How to use the app»), H («On a phone»), I (ссылка шпаргалки).
- [ ] Когда закрыты тикеты 02–06, предложить PR `seo-r1` → `main` (срез U). На preview повторный запрос страницы отдаёт `x-vercel-cache: HIT`.

## Comments

- 24.12.2026: контактный адрес в футере — `yatsenkomike@gmail.com` (решение автора, тикет 01). Сейчас в `Footer.tsx` другой, заменить.
- **Последний пункт не отмечен намеренно:** PR и `x-vercel-cache: HIT` на preview делает координатор после code-review. Тикет это не держит.
- **Сборка, 24.12.2026.** Все роуты `○ (Static)`. First Load JS в таблице: `/eisenhower-matrix`, `/help` и `/privacy` 109 КБ, 404 106 КБ, `/` 307 КБ. По скриптам в HTML (gzip, без polyfills): три текстовые страницы 111,8 КБ, 404 111,6 КБ, чанков `(app)` и Firebase нет; `/` 315,5 КБ. `next start` отдаёт `/help` с `x-nextjs-cache: HIT`.
- **Тексты.** При переносе поправлено то, что разошлось с приложением: вид переключают «Matrix» и «List» (было «button at the top of the page»), Completed — в конце List view, вошедший хранит задачи в аккаунте (было «you can keep tasks in the cloud»). Добавлена строка о том, какие бывают дедлайны: раньше были только клавиши.
- **Ссылка на метод.** В начале `/help` стоит «New to the method? Start with the Eisenhower Matrix guide»: «How it works →» раньше вела новичка на рассказ о методе. На странице метода отсылок к инструкции нет, кроме ссылки Help в футере.
- **Футер.** Подписи «Eisenhower Matrix guide», «Help», «Privacy». E-mail остался текстом, как был. Старого адреса на сайте больше нет, в Privacy адрес не указан.
- **`lastmod`.** `LAST_UPDATED` в `consts` каждой страницы: `/` 2026-10-02 (последняя правка интерфейса матрицы, ux-r5), `/privacy` 2026-04-26 (текст с тех пор не менялся, дату «Last updated» страница берёт отсюда же), `/eisenhower-matrix` и `/help` 2026-12-24.
- **Manifest.** Из `android-icon-*` существовала только 192×192. Оставлены она и `favicon-96x96.png`, нестандартное поле `density` убрано. Тест сверяет и настоящий размер картинок.
- **Код.** Раздел с заголовком и список вопросов нужны двум страницам, поэтому они в `shared/ui/textSection`.
- **В Chrome проверено** на `next start`: `/help` и `/eisenhower-matrix` на 1280 и 320px в обеих темах, горизонтальной прокрутки нет; переходы «How it works →», «Full help →», футер и обратно без перезагрузки и ошибок в консоли.
- **Только руками:** раздел U чек-листа, «Help page» (VoiceOver, настоящий телефон).
- **Code-review, рефакторинг.** Колонка текстовой страницы — `shared/ui/textPage` (`as="article"` для Article), подзаголовок — `Subheading` в `shared/ui/textSection`. У 404 вместе с общей колонкой появились `relative z-[1]`, как у остальных; на вид это не влияет. Внутренние имена с «guide» убраны, видимая подпись «Eisenhower Matrix guide» прежняя. Две отсылки чек-листа к инструкции (разделы I и T) ведут на `/help`.
- **Сборка после правок code-review.** По скриптам в HTML (gzip, без polyfills): `/eisenhower-matrix`, `/help`, `/privacy` 112,2 КБ, 404 112,0 КБ, чанков `(app)` и Firebase нет.
