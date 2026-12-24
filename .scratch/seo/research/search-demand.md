# Спрос и выдача по запросам о матрице Эйзенхауэра

Исследование к задаче [01-search-demand-research](../issues/01-search-demand-research.md). Дата: 2026-10-07.

## Как собирали и насколько верить цифрам

- **Google Autocomplete** — публичный endpoint `suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us`, около 55 сидов. Подсказка в автокомплите значит, что спрос есть, но объём она не показывает.
- **Живая выдача Google** (`hl=en&gl=us&pws=0`) снята 2026-10-07 из отладочного Chrome: топ органики (на странице 7–9 синих ссылок), блок «People also ask» (PAA), есть ли AI Overview и Reddit. Выдача персонализирована под IP машины, поэтому смотрим на состав, а не на точные позиции.
- **Google Trends** (`trends.google.com/trends/api`, US, 12 мес. и 5 лет): относительный интерес между запросами и связанные запросы (related queries).
- **Абсолютный объём** взят из бесплатных отчётов: [RankHero](https://www.rankhero.com/keywords/eisenhower-matrix) даёт `eisenhower matrix` **165 000/мес** (обновлено 28.09.2026, падение −18% за год), `priority matrix` — [9 900/мес](https://www.rankhero.com/keywords/priority-matrix). [Exploding Topics](https://explodingtopics.com/topic/eisenhower-matrix?period=24) даёт **135K** и −18%. Ни один источник не уточняет, глобальная это цифра или только США. Скорее всего, глобальная. Бесплатный генератор Ahrefs без входа выдачу не отдал.
- **Объёмы хвоста ниже — порядки, а не числа.** Их получили так: доля из Trends умножена на 135–165K для головного запроса. На малых долях Trends округляет до 0–2, так что ошибка там в разы.

## 1. Группы запросов: спрос, интент, что показывает Google

Trends, US, 12 мес., средние значения внутри одного сравнения:
- `eisenhower matrix` 76, `time management matrix` 34, `priority matrix` 31, `urgent important matrix` 9, `eisenhower box` 8, `covey quadrants` 0;
- `eisenhower matrix template` 2, `app` 0, `online` 0;
- внутри шаблонов: `template` 15, `pdf` 1, `excel` 1, `printable` 0, `notion` 0.

Related queries к `eisenhower matrix` (глобально, 12 мес.): `the eisenhower matrix` 100, `eisenhower matrix time management` 40, `what is eisenhower matrix` 37, `template` 32, `pdf` 25, `app` 21, `pomodoro` 21, `online` 13, `examples` 10. Быстрее всех растут `pdf` (+160%) и `online` (+130%). В US за 5 лет растут `what is an eisenhower matrix` (+450%), `ticktick` (+950%), `time blocking` (+550%), `notion eisenhower matrix` (+120%); `how to prioritize tasks` помечен как Breakout.

| Группа | Примеры запросов (из автокомплита) | Спрос (порядок) | Что в топ-10 | Сложность для нас |
|---|---|---|---|---|
| **Голова / информационный** | `eisenhower matrix`, `what is the eisenhower matrix`, `eisenhower matrix explained`, `... time management`, `... history`, `... pronunciation`, `urgent important matrix`, `eisenhower box`, `eisenhower method/principle` | 100K+ голова, десятки тысяч синонимы | Статьи-гайды крупных SaaS и СМИ: Asana (~4,5K слов), Todoist (~3,9K), Forbes, eisenhower.me (видео), PDF Колумбийского университета, статья NIH (PMC). AI Overview, PAA: «in simple terms», «good for ADHD?», «another name?», «drawbacks» | **Очень высокая**, молодому домену недостижима |
| **Инструмент** | `eisenhower matrix online`, `... online free`, `... online tool (free)`, `... app`, `... app free`, `... web app`, `... maker`, `... generator`, `create eisenhower matrix online`, `eisenhower matrix to do list app` | `app` ~1–3K, `online` около 1K и растёт (+130%); хвосты по десяткам–сотням | **`online` / `maker` / `free no sign up`**: почти одни веб-приложения на точном домене, и текста в них мало: eisenhowermatrix.net (~8 слов в HTML), eisenhowermatrixtool.com (~4), fixmypriorities.com (~8), app.eisenhower.me (~83), eisenhowermatrix.org (~132, title «No Login Required»), tasksboard.com/free-tools (~1,6K), planzer.io, плюс галереи шаблонов Notion, Miro, Visual Paradigm, untools. **`app`**: App Store, Google Play, eisenhower.me/apps, Reddit r/productivity, prioritymatrix.com | **Средняя.** Конкуренты слабые по контенту, но у них точные домены и возраст. howereisen.com нет в топе ни по одному из этих запросов, находится только по бренду |
| **Шаблоны** | `eisenhower matrix template` (+`excel`, `pdf`, `free`, `word`, `google sheets`, `printable`, `onenote`), `... printable (pdf/free/blank)`, `... worksheet`, `... notion template`, `... obsidian`, `... daily planner` | `template` ~3–5K и больше всех в группе, `pdf` растёт (+160%), остальные по сотням | Готовые файлы и галереи: PDF Колумбийского университета и UCF (fillable), Smartsheet, Vertex42, Canva, Atlassian Confluence, eisenhowermatrix.com/templates, wordlayouts, Pinterest, Etsy, Reddit r/excel. Notion: маркетплейс Notion и подборки (2sync, super.so, gridfiti). Planner: Amazon, Etsy | **Средняя–высокая.** Google показывает скачиваемый файл или галерею. Без своего PDF или печати войти нельзя |
| **Примеры** | `eisenhower matrix examples` (+`for students / work / college students / employees / managers / business / personal / teachers`), `... quadrant 1/2/3/4 (examples)`, `... of tasks` | сотни–1K+ | Columbia PDF, Asana, helpfulprofessor (60 примеров, ~4,2K слов), vibe.us, collaboard, niftypm, YouTube, Reddit, Pinterest. По `quadrant 2 examples` есть мелкие сайты: loggd.life, fluidwave.com | **Средняя.** Мелкие сайты в топе есть |
| **Сравнения и альтернативы** | `eisenhower matrix vs covey matrix / stephen covey / kanban / moscow / action priority matrix / priority matrix / gtd`, `eisenhower matrix alternatives`, `... and pomodoro technique` | десятки–сотни на каждый | Medium (Gray Miller), Reddit r/productivity, launchnotes, taskquadrant.io, productivitypatrol, frameworklist, ideascale, paso.to, parabol, monday.com, NIH | **Низкая–средняя.** Топ держат небольшие блоги и Medium |
| **Аудитории** | ADHD: `eisenhower matrix adhd`, `... adhd reddit`, `... adhd pdf`, `is eisenhower matrix good for adhd` (вопрос есть в PAA головного запроса). Студенты: `... for students / college / high school / kids`. Прочие: `... for teachers / nursing / project management / software development / delegation` | ADHD и студенты: сотни; остальные: десятки | ADHD: ADDitude (скачиваемый PDF), психологические практики, Reddit r/ADHD, Medium, Tiimo, LinkedIn. Студенты: Columbia, productivitypatrol, eisenhowermatrix.com/templates, pcc.edu, lucid, lecturio, e-student. Разработчики: Medium, LinkedIn, eisenhowermatrix.com и eisenhowermatrixpdf.com (программные страницы `/for-<role>/` по ~600 слов), super-productivity | ADHD **средняя** (медицинская тема, в топе экспертные сайты). Студенты **средняя**. Разработчики **низкая**, но и спроса почти нет |
| **Интеграции** | `eisenhower matrix google sheets / calendar / tasks / docs / keep`, `... todoist`, `... ticktick`, `... apple reminders`, `... microsoft`, `... chrome extension`, `... jira`, `... ai / chatgpt` | десятки–сотни | Справки самих продуктов (Todoist help), Chrome Web Store (весь топ по `chrome extension`), Reddit | Узко, в основном чужие продукты |

## 2. Кто стоит в топе и чем отличается

- **Информационный топ** держат авторитетные домены с длинными гайдами на 4K+ слов (Asana, Todoist) или с PDF/исследованием (Columbia, NIH). Отличаются они авторитетом, а не форматом. Из PAA видно, на какие подвопросы ждут ответ: drawbacks, ADHD, другое название, примеры, чем отличается от Covey.
- **Инструментальный топ** устроен иначе: его держат одностраничные приложения с почти пустым серверным HTML (4–130 слов), но с точным доменом и словами «Free / Online / No Login Required» в title. Важна релевантность title/домена, а не объём текста. Наша главная (~37 слов в HTML, title «Eisenhower Matrix - Online App») по формату такая же, но в выдачу не попадает. Это совпадает с диагнозом карты: домен молодой, на него никто не ссылается.
- **eisenhowermatrix.com** растёт вширь программными страницами: 20 страниц `/templates/eisenhower-matrix-for-<роль>/` (студенты, учителя, разработчики, юристы и т. д.) и 57 `/downloads/`. Они ранжируются по нишевым `for students` и `for software developers`. eisenhowermatrixpdf.com (61 URL в sitemap) делает так же с упором на PDF.
- **Шаблоны:** Google охотно ставит в топ прямую ссылку на PDF (Columbia, UCF, Smartsheet PDF) и маркетплейсы (Etsy, Pinterest, Notion).

## 3. Пробелы-кандидаты для молодого домена

1. **Кластер инструмента без регистрации.** `eisenhower matrix online free`, `... no sign up`, `... maker`, `... generator`, `... web app`, `... online tool free`. В топе тонкие EMD-приложения, и это ровно наш продукт. Нужно: title/H1 главной под «free online, no sign-up» и текст ниже первого экрана (как, FAQ из PAA: «Is there a free Eisenhower Matrix app?», «How can I create one online?»). Дальше всё решают ссылки из каталогов и AlternativeTo.
2. **Печать / PDF / пустой шаблон из приложения.** `eisenhower matrix printable (pdf/free/blank)`, `... template pdf`, `... worksheet pdf`. В группе шаблонов спрос самый большой, а `pdf` растёт быстрее всех. Google ждёт файл, поэтому одной статьи мало: нужна продуктовая функция «печать/экспорт в PDF» плюс страница с пустым шаблоном. Excel, Notion и Google Sheets заняты маркетплейсами, их не берём.
3. **Примеры с открытием в приложении.** `eisenhower matrix examples for students / work / personal`, `quadrant 2 examples`, `examples of tasks`. Мелкие сайты в топе есть. Отличие, которого нет у конкурентов: кнопка «открыть этот пример в приложении».
4. **Сравнения.** `eisenhower matrix vs covey matrix`, `... vs kanban`, `... vs moscow`, `... vs action priority matrix`, `eisenhower matrix alternatives`, `... and pomodoro`. Топ держат небольшие блоги и Medium. Одна статья-хаб и 1–2 отдельные страницы закроют кластер. Pomodoro и time blocking в Trends растут вместе с основной темой.
5. **Нишевые аудитории: студенты и ADHD.** `eisenhower matrix for (college) students`, `eisenhower matrix adhd` (в том числе вопрос из PAA «Is Eisenhower Matrix good for ADHD?»). В ADHD-выдаче сидят экспертные сайты, поэтому заходить стоит через личный опыт автора и практические советы, без медицинских утверждений. Разработчики: выдача слабая, но спрос почти нулевой. Можно сделать одну страницу, если автор пишет из собственного опыта.

**Не стоит целиться:** в голову `eisenhower matrix` / `what is` (Asana, Todoist, Forbes, университеты), в `app` (магазины приложений), в `chrome extension` (Chrome Web Store), в `notion/excel template` (маркетплейсы).

## 4. Неанглоязычный спрос (к пункту карты про локализацию)

Trends, весь мир, 12 мес.: `eisenhower matrix` 61, `matriz de eisenhower` (es и pt) 13, `matrice d'eisenhower` 3, `матрица эйзенхауэра` 3. Немцы ищут по тому же `eisenhower matrix` (автокомплит при `hl=de`: `vorlage`, `beispiele`, `erklärung`), так что часть «английского» спроса на деле немецкая. Испано-португальский спрос заметный, примерно пятая часть английского. В автокомплите на всех языках те же интенты: шаблон, пример, PDF, online, app. Пока это кандидат на будущее, на эту карту не берём.

## Источники

- Google Autocomplete: `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=<seed>`, 2026-10-07.
- Google Search, `hl=en&gl=us&pws=0`, 2026-10-07 (результаты перечислены в таблице).
- Google Trends API (`/trends/api/explore`, `/widgetdata/multiline`, `/widgetdata/relatedsearches`), 2026-10-07.
- [RankHero: eisenhower matrix](https://www.rankhero.com/keywords/eisenhower-matrix), [RankHero: priority matrix](https://www.rankhero.com/keywords/priority-matrix).
- [Exploding Topics: eisenhower matrix](https://explodingtopics.com/topic/eisenhower-matrix?period=24).
- Объём текста конкурентов: `curl` + удаление тегов, грубый подсчёт слов в серверном HTML. Sitemap: [eisenhowermatrix.com](https://www.eisenhowermatrix.com/sitemap.xml), [eisenhowermatrixpdf.com](https://eisenhowermatrixpdf.com/sitemap.xml).
