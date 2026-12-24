# 09: About

**What to build:** Читатель по имени автора узнаёт, кто сделал приложение и зачем. Тикет закрывает срез W [спеки](../spec.md), пункт «About».

**Blocked by:** 01 (Материалы автора), 08 (Article: хаб из MDX).

**Status:** resolved

- [x] `/about`: фото с alt, 2–3 абзаца, ссылки на LinkedIn и репозиторий проекта. Email и GitHub-профиля нет.
- [x] Текст написан по фактам из тикета 01, ничего о биографии не додумано. Автор вычитал его до PR.
- [x] Свои title, description, canonical. `ProfilePage` + `Person` JSON-LD, `sameAs` на LinkedIn. `url` автора в `Article` ведёт сюда.
- [x] About есть в футере обеих групп и в sitemap со своей датой.
- [x] Тесты: ссылка из подписи статьи и из футера, JSON-LD, sitemap, axe.
- [x] Чек-лист: раздел W дополнен страницей About и футером.
- [x] Фото автора заменило инициалы «MY» в подписи статьи (`Byline`, см. Comments тикета 08).
- [x] На preview: `x-vercel-cache: HIT` и Lighthouse страницы статьи, числа в комментарии.
- [x] Rich Results Test на preview или после выхода: хаб и About без ошибок.
- [x] Предложить PR `seo-r1` → `main` (срез W).

## Comments

- **Код.** Страница — `src/pages/about`. Имя, фото и адрес автора берутся из `AUTHOR` в `entities/article`: им же подписаны статьи. LinkedIn, должность и репозиторий нужны только About и лежат в её `consts`. `<script>` со structured data вынесен в `shared/ui/jsonLd`, его же возьмёт тикет 11.
- **Фото — обычный `<img>`:** `next/image` добавил бы странице свой JS. В подписи статьи alt пустой: имя стоит рядом. Файл один на оба места, 25 КБ.
- **Футер:** «About» между «Help» и «Privacy», поэтому первой осталась ссылка на метод. E-mail автора в общем футере остаётся (спека, U), в самом тексте About его нет.
- **Сборка, 24.12.2026.** `/about` помечен `○ (Static)`. По скриптам в HTML (gzip, без polyfills) `/about` и `/eisenhower-matrix` 112,4 КБ. `next start` отдаёт `/about` с `x-nextjs-cache: HIT`.
- **В Chrome проверено** на `next start`: `/about` на 1280px в светлой теме и 320px в тёмной, подпись статьи на 320px в тёмной; горизонтальной прокрутки и ошибок в консоли нет.
- **Только руками:** раздел W чек-листа, «About» (VoiceOver, настоящий телефон).
- **Текст About** автор вычитал 24.12.2026, до PR.
- **PR #38** (срез W), 24.12.2026. Preview собран, но закрыт входом Vercel (302 на `vercel.com/sso-api`), поэтому `x-vercel-cache` и Lighthouse на нём не сняты.
- **Lighthouse `/eisenhower-matrix`, локальный `next start`, не Vercel:** 100 по всем категориям, mobile и desktop. Mobile: FCP и LCP 0,8 с, TBT 10 мс, CLS 0. Desktop: FCP 0,2 с, LCP 0,4 с, TBT 0, CLS 0.
- **Прод, 24.12.2026.** PR #38 смержен. `/`, `/eisenhower-matrix`, `/about`, `/help`, `/privacy` и 404 отдают `x-vercel-cache: HIT`.
- **Lighthouse `https://howereisen.com/eisenhower-matrix`:** 100 по всем категориям, mobile и desktop. Mobile: FCP и LCP 1,0 с, TBT 20 мс, CLS 0. Desktop: FCP 0,3 с, LCP 0,4 с, TBT 0, CLS 0.
- **Rich Results Test на проде:** хаб (Articles) и About (Profile page) валидны, ошибок нет. Некритичные замечания: даты без времени и часового пояса. Пометка об этом в тикете 10.
