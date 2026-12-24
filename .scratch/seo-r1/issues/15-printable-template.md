# 15: Printable template и его статья, черновик

**What to build:** Ищущий шаблон видит бланк, скачивает PDF в Letter или A4 либо заполняет матрицу онлайн и печатает. Срез Y [спеки](../spec.md), «Printable template». Решение: [Продуктовые функции](../../seo/issues/06-seo-driven-product-features.md).

**Blocked by:** 12 (launch-kit; срез X закрыт); задача [Брифы статей первого захода](../../seo/issues/10-article-briefs.md): нужен бриф этой статьи в `.scratch/seo/briefs/`.

**Status:** ready-for-agent

- [ ] Два альбомных PDF, Letter и A4: пустая сетка, названия и критерии из общего словаря квадрантов, линейки, внизу ссылка «Fill it online, free, no sign-up: howereisen.com».
- [ ] Текст в PDF выделяется, у файла осмысленный title. Напечатанный чёрно-белым бланк читается.
- [ ] PDF делает скрипт из HTML через headless Chrome, готовые файлы закоммичены. В сборку и pre-commit скрипт не входит, новых зависимостей нет, запуск описан рядом.
- [ ] Статья `/eisenhower-matrix-template` по брифу: превью бланка, «Download PDF (Letter)», «Download PDF (A4)», дорога «заполни онлайн → распечатай» со ссылкой на `/`.
- [ ] `status: draft`, `AuthorNote todo` на месте. В `related` только опубликованные слаги.
- [ ] Тесты: обе ссылки ведут на существующие PDF, axe на странице.
- [ ] Чек-лист: заголовки и alt страницы, скачивание с телефона.
