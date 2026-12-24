# Архитектура контента: какие страницы делаем

Type: grilling
Status: resolved
Blocked by: 01, 02

## Question

Какие 5–15 страниц входят в первый заход и как они связаны: какой кластер вокруг `/eisenhower-matrix` (примеры по ролям, шаблоны, сравнения с другими методами, how-to), какой целевой запрос у каждой страницы, как они ссылаются друг на друга и на приложение, что остаётся на `/eisenhower-matrix`, а что выносится? Опирается на данные о спросе и находки аудита.

Формат уже решён в [Формат статей, авторство и страница About](04-content-format-and-authorship.md): URL плоские от корня, слаг повторяет целевой запрос, связи задаются вручную полем `related`, каждая статья ссылается на `/eisenhower-matrix`. Здесь решаем, какие страницы делать и что с чем связывать, в том числе что остаётся на `/eisenhower-matrix` (например, справка по клавишам).

## Answer

Решено в grilling-сессии 2026-10-07.

**Роль `/eisenhower-matrix`: хаб о методе.** На странице: что такое матрица, четыре квадранта, как отличить urgent от important, недостатки, ответы на вопросы из PAA (другое название, «vs Covey» — это одна и та же матрица). Раздел «Go deeper» ссылается на все статьи кластера. Головной запрос нам не достать, хаб нужен для перелинковки. Инструкции к приложению здесь нет.

**Инструкция к приложению уходит на `/help`.** Это Help page (термин в `CONTEXT.md`), TSX-страница как `/privacy`, не Article: без целевого запроса и подписи, в sitemap есть, в кластер не входит. Ссылка «How it works →» в приложении (текст не меняется) и диалог `?` ведут на `/help`. `ShortcutsTable` остаётся обычным компонентом, MDX-компонентом его делать не нужно.

Перенос с текущей `/eisenhower-matrix`:
- **в хабе остаются:** What is, The four quadrants, «Keep the balance», FAQ «How is urgent different from important?» и «What if everything feels urgent and important?»;
- **в `/help` уходят:** How to use the app (desktop, телефон, клавиатура, дедлайны, `ShortcutsTable`), No sign-up needed, FAQ «Where are my tasks stored?» и «Is it free?».

**Инструментальный кластер (`online`, `free`, `no sign up`, `maker`) закрывает главная.** Отдельной статьи нет, чтобы она не спорила с главной. Формулировки title и description решают спека и задача [Контент главной ниже первого экрана](07-home-below-the-fold.md).

**Страницы первого захода.**

| Страница | Целевой запрос (+ хвосты) | Кластер | `related` по умолчанию |
|---|---|---|---|
| `/eisenhower-matrix` | `eisenhower matrix` (+ `what is`, `explained`, `vs covey`, `drawbacks`) | хаб о методе | все статьи («Go deeper») |
| `/eisenhower-matrix-examples` | `eisenhower matrix examples` (+ `for work`, `personal`, `quadrant 1–4 examples`, `examples of tasks`) | хаб примеров | for-students, template, alternatives |
| `/eisenhower-matrix-for-students` | `eisenhower matrix for students` (+ `college`, `high school`) | примеры | examples, adhd, template |
| `/eisenhower-matrix-alternatives` | `eisenhower matrix alternatives` (+ `vs action priority matrix`, `vs gtd`, `and pomodoro`) | хаб сравнений | vs-kanban, vs-moscow, examples |
| `/eisenhower-matrix-vs-kanban` | `eisenhower matrix vs kanban` | сравнения | alternatives, vs-moscow, examples |
| `/eisenhower-matrix-vs-moscow` | `eisenhower matrix vs moscow` | сравнения | alternatives, vs-kanban, examples |
| `/eisenhower-matrix-adhd` | `eisenhower matrix adhd` (+ `is it good for adhd`) | аудитории | for-students, examples, alternatives |
| `/eisenhower-matrix-template` *(условно)* | `eisenhower matrix template` (+ `printable`, `pdf`, `blank`) | шаблоны | examples, for-students |
| `/` | `eisenhower matrix online` (+ `free`, `no sign up`, `maker`) | инструмент | — |

Итого 7 статей (хаб и 6 новых), условный шаблон, а также `/about` и `/help`.

- **ADHD** берём: у автора есть собственный опыт для Author note. Пишем из личного опыта и практики, без медицинских утверждений.
- **Шаблон** делаем, только если [Продуктовые функции под поисковые запросы](06-seo-driven-product-features.md) берёт печать или экспорт в PDF. Без этой функции страницы нет.
- `quadrant 2 examples` закрывается якорем в хабе примеров, отдельной страницы нет. Covey закрывается разделом в хабе о методе.

**Не делаем:** страницы на каждый квадрант, программные `for-<роль>` в духе eisenhowermatrix.com, отдельную статью для разработчиков (спроса почти нет), отдельные статьи про Pomodoro и time blocking (это разделы хаба сравнений).

**Перелинковка** (в дополнение к решённому в задаче 04: каждая статья → `/eisenhower-matrix`, CTA → `/`):
- хаб о методе ссылается на все статьи: раздел «Go deeper» и ссылки в тексте по месту;
- хаб кластера (examples, alternatives) и его дочерние страницы ссылаются друг на друга. В `related` 2–3 слага, по умолчанию из своего кластера и один из соседнего. Слаг неопубликованной условной страницы в `related` не ставится, это сторожит тест из задачи 04;
- футер на всех страницах: About, Eisenhower Matrix guide (→ хаб), Help, Privacy. Списка статей в футере нет;
- `BreadcrumbList` не делаем: иерархия плоская, на телефоне крошки не показываются;
- какие ссылки на статьи стоят на главной, решает задача 07.

Title, h1 и структура разделов каждой статьи — в задаче [Брифы статей первого захода](10-article-briefs.md).

## Comments

- 2026-12-24, из [Брифы статей первого захода](10-article-briefs.md): автор не будет писать о своём ADHD. Статья остаётся, но без личного опыта и Author note.
