# Добавить задачу в календарь

Label: wayfinder:map

## Destination

Спека релиза `.scratch/ux-r6/spec.md` в формате ux-r5 (срезы с буквами), готовая для `/mattpocock-skills:to-tickets`: кнопка «Add to Google Calendar» в выборе срока, которая отправляет **Deadline** задачи в Google Calendar. Другие календари не поддерживаем (решено в [кнопке в панели действий](issues/02-add-to-calendar-button.md)).

## Notes

- Исходная точка: у задачи есть `dueDate` и `hasDueTime` (срок — дата или дата со временем). Действия выделенной задачи живут в панели действий (`features/selectTask/ui/TaskActionPanel.tsx`): Edit, Deadline, Move, Complete, Delete. Был набросок `feat/add-to-google-calendar` (коммит `46aaf62`, ветка на удаление): иконка на карточке, только ссылка Google `calendar/render?action=TEMPLATE&text=…&dates=…`, событие на 30 минут. От него берём только формат ссылки.
- Решено при разметке карты (grilling 2026-10-05):
  - В календарь уходит срок задачи, а не слот «когда делать».
  - Кнопка только у задач со сроком, в том числе просроченных; у Completed Task её нет. Доступна всем, вход не нужен.
  - Иконки на карточке нет. Клавиши и строки в шпаргалке `?` нет. Место и «только Google» уточнены в [кнопке в панели действий](issues/02-add-to-calendar-button.md).
  - ~~Принцип «универсально» с коротким выбором Google / Outlook / `.ics`~~ — отменён 2026-10-06: только Google, без выбора.
  - Событие: срок без времени — на весь день, без часового пояса; срок со временем — 30 минут с момента срока, момент в UTC. Название — текст задачи; описание — квадрант («Do First · Eisenhower Matrix») и ссылка на корень сайта. Напоминание не вшиваем, работают настройки календаря пользователя.
  - Одноразовая отправка: приложение не помнит, что задача в календаре, и не обновляет событие.
  - Toast нет: новая вкладка или приложение Google Calendar видны сами.
- Планка ux-r5: axe-тесты на главном seam (`renderHomePage`), строки в `docs/agents/a11y-checklist.md`.
- Прототипы — веткой `prototype/<name>` с вариантами прямо в приложении (`?variant=`), как в карте [быстрой правки](../editing/map.md).
- Словарь: `CONTEXT.md`. Для grilling-задач вызывать скиллы `grilling` и `domain-modeling`, для prototype — `prototype`, для research — `research`.

## Decisions so far

- [Как платформы открывают .ics, ссылки календарей и Web Share](issues/01-platform-calendar-research.md): сразу действует только iOS Safari (`.ics` → лист Календаря); везде остальное выбор Google (на Android `intent://` в приложение) / Outlook (`outlook.live.com`) / Apple & others `.ics`; Web Share с `.ics` не работает; iOS вне Safari и web app — проверить вручную.
- [Кнопка «Add to calendar» в панели действий](issues/02-add-to-calendar-button.md): выбора нет, только Google; строка «Add to Google Calendar» внутри выбора срока, у задач со сроком; на Android `intent://` в приложение, иначе новая вкладка.

## Not yet specified

- (пусто: остаток перешёл в тикет [Спека ux-r6: Add to Google Calendar](issues/03-ux-r6-spec.md))

## Out of scope

- Двусторонняя связь с календарём (Google Calendar API, CalDAV, обновление события при смене срока).
- Выбор слота «когда делать» (time-blocking для Schedule) и отправка в календарь задач без срока.
- Вшитые напоминания.
- Календари кроме Google: Outlook (`outlook.live.com`, `outlook.office.com`), Apple и другие через `.ics`, короткий выбор календаря. Решено «только Google, без выбора» в [кнопке в панели действий](issues/02-add-to-calendar-button.md); факты по ним остались в [исследовании](research/platform-calendars.md), если карту перерисуют.
