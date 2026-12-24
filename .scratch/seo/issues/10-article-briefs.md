# Брифы статей первого захода

Type: grilling
Status: resolved
Blocked by: 05

## Question

Каков бриф каждой статьи из [Архитектура контента: какие страницы делаем](05-content-architecture.md): title и description, h1, план разделов (h2) с вопросами из PAA, которые нужно закрыть, место Author note и о чём он, какие скриншоты приложения нужны, ссылки в тексте сверх `related`, примерный объём? Брифы покрывают хаб `/eisenhower-matrix` (переработку текущей страницы), examples, for-students, alternatives, vs-kanban, vs-moscow и adhd. Бриф `/eisenhower-matrix-template` пишется, только если задача [Продуктовые функции под поисковые запросы](06-seo-driven-product-features.md) взяла печать или PDF. Отдельно решить, что делать с хвостами из таблицы спроса ([search-demand.md](../research/search-demand.md)), которые не влезли ни в одну статью.

## Answer

Решено в grilling-сессии 2026-12-24. Восемь брифов, по одному на статью:

- [хаб](../briefs/eisenhower-matrix.md), [template](../briefs/eisenhower-matrix-template.md), [examples](../briefs/eisenhower-matrix-examples.md), [for-students](../briefs/eisenhower-matrix-for-students.md) — срез Y;
- [alternatives](../briefs/eisenhower-matrix-alternatives.md), [vs-kanban](../briefs/eisenhower-matrix-vs-kanban.md), [vs-moscow](../briefs/eisenhower-matrix-vs-moscow.md), [adhd](../briefs/eisenhower-matrix-adhd.md) — срез Z.

**Общие правила для всех статей.**

- **Бриф задаёт смысл, а не текст.** Title, description, h1, порядок h2 и id якорей берутся как есть. Формулировки h2 исполнитель может поправить, если вопрос из PAA остаётся узнаваемым. Объём — ориентир без учёта Author note.
- **Ответ сразу.** Первое предложение под h2-вопросом отвечает на него, пояснения идут следом.
- **Delegate, когда передать некому** (канонический ответ): попросить или обменяться, автоматизировать, сделать пачкой в отведённое время, сократить или отказаться. Квадрант при этом по-прежнему называется Delegate.
- **Честная позиция.** Если читателю больше подходит другой метод, статья так и говорит.
- **Словарь** из `CONTEXT.md`: квадранты только Do First, Schedule, Delegate, Eliminate. «Quadrant 1–4» допустимо рядом с именем, где это поисковый запрос.
- **Author note** пишет только автор, в adhd её нет. Темы в брифах согласованы, самих фактов у агента нет: он ставит `todo` из брифа и ничего не додумывает.
- **Скриншоты** снимаются на демо-матрице из брифа, на английском, в светлой теме, без аккаунта и личных данных. Если не сказано иное, вид сетки на компьютере. Alt описывает содержимое, а не «screenshot».
- **Ссылки.** Ссылка на ещё не опубликованную статью роняет проверку каталога. Поэтому в брифах ссылки разделены на «сразу» (хаб, `/` и статьи прошлого среза) и «дописать при публикации» (тикеты 18 и 23 в `seo-r1`): статьи одного среза выходят вместе. Если статья из «сразу» осталась `draft`, ссылка на неё тоже ждёт публикации.
- **Факты и цитаты** — только со ссылкой на первоисточник, который исполнитель открыл сам.
- **Года в title нет**, счётчик в title («40 Tasks», «6 Methods») совпадает с текстом.

**Хвосты запросов.**

| Куда | Запросы |
|---|---|
| хаб | `eisenhower box / method / principle`, `urgent important matrix`, `time management matrix`, `history`, `delegation`, `alternative to delegate`, `disadvantages`, `pros and cons` |
| examples | `for work`, `personal`, `for managers / employees`, `in business`, `quadrant 1–4 examples` |
| template | `printable`, `blank`, `worksheet`, `daily planner`; из adhd сюда ведёт ссылка под `adhd pdf` |
| alternatives | `vs gtd`, `vs action priority matrix`, `and pomodoro`, `time blocking` |
| не берём | `pronunciation`, `app`, `priority matrix`, Excel, Word, Google Sheets, Notion, интеграции, `chrome extension`, `ai`, `teachers`, `nursing`, `kids` |

**Данные.** PAA и подсказки сняты 2026-12-24 из Google (`hl=en&gl=us&pws=0`) по восьми целевым запросам. Вопросы, которые статья закрывает, помечены в брифах «PAA».

**Adhd без личного опыта.** Автор не будет писать о своём ADHD, а сочинять такой опыт за него нельзя. Статья практическая, без первого лица и без Author note. Это меняет решение из [Архитектура контента](05-content-architecture.md), где заход был через личный опыт.

## Comments

- 2026-10-07, из [Продуктовые функции под поисковые запросы](06-seo-driven-product-features.md): печать и Printable template берём, так что бриф `/eisenhower-matrix-template` пишется. На странице превью бланка, скачивание PDF в форматах Letter и A4 и дорога «заполни онлайн → распечатай» с CTA на `/`.
