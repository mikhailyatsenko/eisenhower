# 02: README и GitHub

**What to build:** Посетитель репозитория с первой строки README видит, что это за приложение, и переходит на howereisen.com. Срез U [спеки](../spec.md), раздел «GitHub». Решение: [План внешних ссылок](../../seo/issues/08-backlink-plan.md).

**Blocked by:** None (can start immediately). Если тикет открывает релиз, сначала создать ветку `seo-r1` от свежего `main`.

**Status:** resolved

- [x] Первой строкой README — ссылка на `https://howereisen.com`, сразу под ней скриншот заполненной матрицы.
- [x] В инструкции по установке `yourusername` заменён на настоящий репозиторий.
- [x] Список технологий соответствует `package.json`: например, `react-toastify` в зависимостях нет.
- [x] Контактный адрес не меняется, пока автор не выбрал верный в тикете 01.
- [ ] Агент показал автору точную команду `gh repo edit` с description и topics (`eisenhower-matrix`, `productivity`, `task-management`, `nextjs`) и выполнил её только после подтверждения: изменение видно всем.
- [x] Автору напомнено закрепить репозиторий в профиле.

## Comments

- **`gh repo edit` не выполнялся** (решение автора: он запускает команду сам), поэтому пункт не отмечен; тикет он не держит. Сейчас description и topics у репозитория пустые, homepage уже `https://howereisen.com/`. Готовая команда:

  ```bash
  gh repo edit mikhailyatsenko/eisenhower \
    --description "Free Eisenhower Matrix online: sort tasks into Do First, Schedule, Delegate and Eliminate. No sign-up needed." \
    --add-topic eisenhower-matrix,productivity,task-management,nextjs
  ```

  Печать в description не обещана: она выходит только в срезе V.
- **Автору: закрепить репозиторий в профиле.** GitHub → свой профиль → Customize your pins → `eisenhower`. Напоминание передаётся в итоговом отчёте среза.
- **Первая строка README** — заголовок h1 со ссылкой: так ссылка стоит первой, а у README остаётся заголовок.
- **Скриншот** `docs/images/matrix.webp`: 1600×1040, 58 КБ. Снят с локального приложения в чистом профиле без входа, на 12 вымышленных задачах, в светлой теме. Футер с адресом обрезан. Картинка тоже ведёт на сайт.
- **Технологии:** убран `react-toastify`, добавлены React 19, Jest и Testing Library; Next.js 15 и Tailwind CSS 4 сверены с `package.json`.
- **Заодно** исправлен чужой alt у GIF («bvg-gif»). Сама GIF показывает интерфейс марта 2025 года, лежит в другом репозитории и весит 3,8 МБ. Тикет её не касается, поэтому она осталась; убрать или переснять решает автор.
- **Замечено, не менялось:** README обещает лицензию MIT, но файла `LICENSE` в репозитории нет. Добавлять ли его, решает автор.
- **Проверки:** `tsc` и `eslint src` чистые. Полный jest: 608 из 612, четыре теста (`syncBar`, `mobileGrid`, `signOut`) не уложились в 20 с под нагрузкой; отдельно эти три файла прошли, 18 из 18 за 3,4 с. Код в тикете не менялся.
