# Бриф: /eisenhower-matrix-vs-moscow

Общие правила для всех статей: [Брифы статей первого захода](../issues/10-article-briefs.md#answer).

Срез: Z.

## Frontmatter

- **title:** Eisenhower Matrix vs MoSCoW: When to Use Each
- **description:** MoSCoW helps a team agree what goes into a release. The Eisenhower Matrix helps you plan your own tasks. The differences, with one worked example.
- **h1:** Eisenhower Matrix vs MoSCoW: when to use each
- **query:** eisenhower matrix vs moscow
- **related:** alternatives, vs-kanban, examples (в черновике только examples, остальное при публикации Z)
- **card:** «Matrix vs MoSCoW» / «Your own tasks versus the scope of a release.»
- **image:** скриншот 1

**Объём:** 700–900 слов.

## План

1. **Вступление без h2: ответ сразу.** MoSCoW — договориться с командой, что войдёт в срок. Матрица — решить, чем заняться самому.
2. **What MoSCoW stands for.** Must have, Should have, Could have, Won't have (this time). Строчные «o» нужны только для произношения, к Москве метод отношения не имеет.
3. **The difference at a glance.** Таблица: что сортируем (требования или задачи), кто решает, роль времени (фиксированный срок или срочность каждой задачи), что происходит с последней группой, слабое место.
4. **Why the categories don't map one to one.** Must have — не то же, что Do First: обязательное может быть несрочным. Won't have — не то же, что Eliminate: к нему можно вернуться в следующем релизе. Это главная мысль статьи, которой в выдаче почти нет.
5. **One release, both methods.** Небольшой релиз: 6–8 требований по MoSCoW в таблице, затем задачи одного человека на эту неделю в матрице (скриншот 1).
6. **What are the drawbacks of each method?** MoSCoW: всё становится Must, внутри группы порядка нет. Матрица: не учитывает объём и мнение команды. *PAA: What are the drawbacks of the MoSCoW method?; What are the downsides of using the Eisenhower Matrix?*
7. **Which one should you choose?** 3–4 строки «если… то…». Одно предложение о RICE: числовая оценка, когда идей много и есть данные. *PAA: What is the difference between RICE and MoSCoW prioritization?*

## Author note

- **Место:** после раздела 5.
- **todo:** `Как ты решал, что войдёт в релиз этого приложения, а что нет? Одна функция, которую отложил или выбросил, и почему. Если MoSCoW не применял, так и напиши. 80–150 слов.`

## Скриншоты

1. Задачи одного разработчика на неделю релиза из раздела 5. Do First: Fix the crash on sign-in, Submit the build for review. Schedule: Write tests for export, Draft the next release plan. Delegate: Update the store screenshots. Eliminate: Try another icon set. Требования в таблице MoSCoW должны вести к этим задачам.

## Ссылки

- **Внутренние сразу:** хаб (раздел 1), `/`.
- **Дописать при публикации Z (тикет 23):** alternatives и vs-kanban (раздел 7).
- **Внешние:** первоисточник MoSCoW — страница DSDM на agilebusiness.org. Рабочий адрес находит исполнитель: проверенный 2026-12-24 вариант отдал 404.

## Не писать

Полное руководство по DSDM, утверждения о проценте Must have без ссылки на источник.
