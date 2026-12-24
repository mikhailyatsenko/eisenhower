# 09: About

**What to build:** Читатель по имени автора узнаёт, кто сделал приложение и зачем. Тикет закрывает срез W [спеки](../spec.md), пункт «About».

**Blocked by:** 01 (Материалы автора), 08 (Article: хаб из MDX).

**Status:** ready-for-agent

- [x] `/about`: фото с alt, 2–3 абзаца, ссылки на LinkedIn и репозиторий проекта. Email и GitHub-профиля нет.
- [ ] Текст написан по фактам из тикета 01, ничего о биографии не додумано. Автор вычитал его до PR.
- [x] Свои title, description, canonical. `ProfilePage` + `Person` JSON-LD, `sameAs` на LinkedIn. `url` автора в `Article` ведёт сюда.
- [x] About есть в футере обеих групп и в sitemap со своей датой.
- [x] Тесты: ссылка из подписи статьи и из футера, JSON-LD, sitemap, axe.
- [x] Чек-лист: раздел W дополнен страницей About и футером.
- [x] Фото автора заменило инициалы «MY» в подписи статьи (`Byline`, см. Comments тикета 08).
- [ ] На preview: `x-vercel-cache: HIT` и Lighthouse страницы статьи, числа в комментарии.
- [ ] Rich Results Test на preview или после выхода: хаб и About без ошибок.
- [ ] Предложить PR `seo-r1` → `main` (срез W).

## Comments

- **Код.** Страница — `src/pages/about`. Имя, фото и адрес автора берутся из `AUTHOR` в `entities/article`: им же подписаны статьи. LinkedIn, должность и репозиторий нужны только About и лежат в её `consts`. `<script>` со structured data вынесен в `shared/ui/jsonLd`, его же возьмёт тикет 11.
- **Фото — обычный `<img>`:** `next/image` добавил бы странице свой JS. В подписи статьи alt пустой: имя стоит рядом. Файл один на оба места, 25 КБ.
- **Футер:** «About» между «Help» и «Privacy», поэтому первой осталась ссылка на метод. E-mail автора в общем футере остаётся (спека, U), в самом тексте About его нет.
- **Сборка, 24.12.2026.** `/about` помечен `○ (Static)`. По скриптам в HTML (gzip, без polyfills) `/about` и `/eisenhower-matrix` 112,4 КБ. `next start` отдаёт `/about` с `x-nextjs-cache: HIT`.
- **В Chrome проверено** на `next start`: `/about` на 1280px в светлой теме и 320px в тёмной, подпись статьи на 320px в тёмной; горизонтальной прокрутки и ошибок в консоли нет.
- **Только руками:** раздел W чек-листа, «About» (VoiceOver, настоящий телефон).
