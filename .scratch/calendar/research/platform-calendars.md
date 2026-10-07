# Как платформы открывают .ics, ссылки календарей и Web Share

Исследование по тикету `.scratch/calendar/issues/01-platform-calendar-research.md`. Дата: 2026-10-05.

Источники: исходники Chromium (Web Share) и WebKit (`Navigator.cpp`, баг-трекер), блог WebKit, web.dev, справка Google и Microsoft, RFC 5545, исходники `add-to-calendar-button` v3.3.0 (коммит `4a5f770` от 2026-09-30) и `calendar-link`, неофициальная, но подробная документация форматов ссылок от Interaction Design Foundation. Официальной документации у ссылок Google `render?action=TEMPLATE` и Outlook `deeplink/compose` нет: оба формата недокументированные, их держат живыми библиотеки. Живой проход по устройствам не делался. Где утверждение не подтверждено первичным источником, стоит пометка **[доверие: среднее]** или **[доверие: низкое]** с объяснением. Поведение `add-to-calendar-button` выведено из его кода: это не документация платформ, но код в проде у многих сайтов и правится под поломки.

## Коротко

| Платформа | `.ics` (скачивание `blob:`/`data:` или ссылка `text/calendar`) | Web Share с `.ics` | Ссылка Google | Ссылка Outlook |
|---|---|---|---|---|
| **iOS/iPadOS Safari, вкладка** | Лист Календаря с превью события и «Add»/«Add All», выбор календаря **[доверие: среднее]** | Технически проходит (WebKit не фильтрует тип), но Календаря в листе «Поделиться» нет **[доверие: низкое]** | Мобильный сайт Google Calendar в Safari | Мобильный Outlook на вебе; Microsoft по-особому ведёт мобильный трафик **[доверие: среднее]** |
| **iOS/iPadOS, с экрана «Домой» (web app)** | Ненадёжно: сгенерированный файл библиотека считает неработающим и показывает «откройте Safari» | Как во вкладке | Открывается во встроенном окне или Safari **[доверие: низкое]** | То же |
| **iOS Chrome** | Сгенерированный файл не открывается («откройте Safari»); файл по https-ссылке библиотека открывает напрямую | — | Как в Safari | Как в Safari |
| **Android Chrome (вкладка и ярлык)** | Файл скачивается; дальше «Открыть» → выбор приложения (Google Calendar, Samsung Calendar). Сразу календарь не открывается **[доверие: среднее]** | `share()` отклоняется с `NotAllowedError`, хотя `canShare()` возвращает `true` | `intent://` открывает приложение Google Calendar, без него — сайт | Сайт Outlook |
| **macOS (Safari, Chrome)** | Файл скачивается; открытие из загрузок → импорт в Календарь (или в Outlook, если он по умолчанию) | Chrome: отклоняется; Safari: лист «Поделиться» без Календаря **[доверие: низкое]** | Новая вкладка, форма события | Новая вкладка, форма события |
| **Windows (Chrome, Edge)** | Файл скачивается; классический Outlook открывает событие двойным щелчком, новый Outlook — только через импорт; приложение «Календарь» снято с поддержки | Отклоняется | Новая вкладка | Новая вкладка |
| **Linux (Chrome, Firefox)** | Файл скачивается; открывает то, что стоит по умолчанию (Thunderbird, GNOME Calendar) или ничего | Отклоняется (Chrome) | Новая вкладка | Новая вкладка |

Вывод в одну строку: сразу действовать можно только на iOS/iPadOS в Safari (`.ics` → лист Календаря). Везде остальное — короткий выбор Google / Outlook / «Apple и другие (.ics)». Web Share для `.ics` не годится нигде.

## Наш PWA

`public/manifest.json` подключён в `src/shared/lib/Favicons.tsx` (`<link rel="manifest">`), но в нём только `"name": "App"` и иконки 36–192 px, причём из шести иконок в `public/` лежит одна (`android-icon-192x192.png`). Нет `start_url`, `display` и иконки 512 px, поэтому по критериям Chrome приложение **не устанавливается** как PWA: Chrome требует `name`/`short_name`, иконки 192 и 512 px, `start_url` и `display` из `fullscreen`/`standalone`/`minimal-ui`/`window-controls-overlay` ([web.dev, Install criteria](https://web.dev/articles/install-criteria)). На Android доступен только ярлык «Добавить на главный экран», открывающий обычную вкладку. Мета `apple-mobile-web-app-capable` тоже нет.

Но на iOS это больше не важно: с Safari 26 (iOS/iPadOS 26) «By default, every website added to the Home Screen opens as a web app», выключить можно галкой «Open as Web App» ([WebKit, News from WWDC25](https://webkit.org/?p=16993)). Значит, пользователь iOS 26, добавивший сайт на экран «Домой», получает standalone-окно, и для него нужна та же проверка, что для PWA.

## 1. Файл .ics

**iOS/iPadOS Safari.** Атрибут `download` на iOS появился в iOS 13 ([WebKit bug 167341](https://bugs.webkit.org/show_bug.cgi?id=167341)). Для `.ics` Safari не кладёт файл молча в «Загрузки», а показывает превью события с кнопкой «Add All» и выбором календаря — это описывают и пользователи, и разработчики на форуме Apple ([Apple Developer Forums, thread 772082](https://developer.apple.com/forums/thread/772082)) **[доверие: среднее: первоисточника Apple о поведении нет, но так работает и `add-to-calendar-button`, который на iOS вместо пункта «iCal File» показывает «Apple» и отдаёт `data:text/calendar` ссылкой с `target="_self"` (`src/core/decorate-options.ts`, `src/core/util.ts`)]**. Если превью не появилось, файл остаётся в Files → Downloads.

**iOS, экран «Домой», и встроенные браузеры.** У `add-to-calendar-button` регулярка `isWebView` — `(?:iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)` (`src/core/globals.ts`). Под неё попадает и web app с экрана «Домой», у которого в User-Agent нет токена `Safari` **[доверие: среднее: про UA standalone-режима официального документа нет]**. Для такого окружения библиотека не отдаёт сгенерированный файл, а копирует ссылку в буфер и показывает «Unfortunately, in-app browsers have problems with the way we generate the calendar file… Open another browser» (`src/generators/ical.ts`, `src/i18n/locales/en.json`). В WebKit есть и баг: в web app с экрана «Домой» после нажатия ссылки с `download` всплывает страница с файлом «unknown» ([WebKit bug 167341, comment 36](https://bugs.webkit.org/show_bug.cgi?id=167341)). Работает ли там `https`-ссылка на файл с `Content-Type: text/calendar`, не проверено **[доверие: низкое]**.

**iOS Chrome (и другие не-Safari).** Библиотека для них сгенерированный файл тоже не отдаёт («Unfortunately, iOS has some problems generating and opening the calendar file outside of Safari. Open Safari…»), а файл по постоянной `https`-ссылке (`icsFile`) открывает напрямую (`src/generators/ical.ts`: условие `!isIOS() || !isWebView()`; UA Chrome iOS содержит `Safari`). Отсюда вывод: на iOS вне Safari выручает только `.ics`, отдаваемый сервером по `https`.

**Android Chrome.** Chrome скачивает файл в «Загрузки» и показывает сообщение о загрузке с «Открыть»; по «Открыть» система предлагает приложение для `text/calendar` — Samsung Calendar или Google Calendar, который умеет показать событие из файла и сохранить его **[доверие: среднее: справка Google про импорт говорит только «To import events, open Google Calendar on your computer» ([Google, Import events](https://support.google.com/calendar/answer/37118)), поведение с открытием файла описано во вторичных источниках]**. Разницы между вкладкой и ярлыком с экрана нет: у нас не PWA (см. выше). Даже у установленного PWA загрузку обслуживает тот же браузер **[доверие: среднее]**. `add-to-calendar-button` на Android убирает пункт «Apple» и оставляет «iCal File» как обычное скачивание.

**Десктоп.** Везде файл просто скачивается, сам календарь не открывается: Chrome кладёт его в загрузки, Safari на macOS — в «Загрузки» (автооткрытие «безопасных» файлов на `.ics`, судя по всему, не распространяется **[доверие: низкое]**). Дальше пользователь открывает файл сам:
- macOS — Календарь показывает диалог импорта с выбором календаря;
- Windows — классический Outlook открывает событие двойным щелчком; новый Outlook на двойной щелчок «will not show anything», событие приходится импортировать через «Add calendar → Upload from file» ([Microsoft Q&A, Issue to open an ics file in new outlook](https://learn.microsoft.com/answers/a/12174640)) **[доверие: среднее: ответ сообщества на сайте Microsoft]**. Приложение «Календарь» Windows снято с поддержки 31 декабря 2024, его заменил новый Outlook ([Microsoft, Windows Mail, Calendar and People are becoming new Outlook](https://support.microsoft.com/en-us/outlook/windows-mail-calendar-and-people-are-becoming-new-outlook));
- Linux — зависит от того, что стоит у пользователя (Thunderbird, GNOME Calendar), часто ничего.

Поэтому на десктопе `.ics` — запасной путь для Apple Calendar и классического Outlook, а не «кнопка сразу».

## 2. Web Share API с файлом .ics

**Chromium (Android, Windows, macOS, ChromeOS): не работает.** В браузерном процессе файл проверяется по белым спискам расширений и MIME-типов; `.ics` и `text/calendar` в них нет. Список: изображения, аудио, видео, `pdf`, `txt`, `csv`, `css`, `html` ([`share_service_impl.cc`](https://chromium.googlesource.com/chromium/src/+/main/chrome/browser/webshare/share_service_impl.cc), [`ShareServiceImpl.java` для Android](https://chromium.googlesource.com/chromium/src/+/main/components/browser_ui/webshare/android/java/src/org/chromium/components/browser_ui/webshare/ShareServiceImpl.java)). Неподходящий файл → `ShareError::PERMISSION_DENIED` → `NotAllowedError`. Ловушка: `navigator.canShare({ files })` в Blink тип не проверяет (`CanShareInternal` в [`navigator_share.cc`](https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/modules/webshare/navigator_share.cc) смотрит только на наличие полей и URL) и вернёт `true`, так что по `canShare` поддержку `.ics` не определить.

**WebKit (Safari iOS/macOS): тип не фильтруется.** `Navigator::canShare` и `share` проверяют только наличие данных и активацию пользователем ([`Navigator.cpp`](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/page/Navigator.cpp)), файл уходит в системный лист «Поделиться». Но Календарь на iOS не цель «Поделиться» для файлов: в листе будут «Сохранить в Файлы», Почта, Сообщения **[доверие: низкое: не проверено на устройстве]**. Прямой путь `.ics` в Safari (раздел 1) и так открывает Календарь, так что Web Share ничего не добавляет.

Вывод: Web Share для этой задачи не используем.

## 3. Ссылки на веб-календари

### Google Calendar

Официального описания нет. Формат по [IDF docs, Google](https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/main/services/google.md) и коду `add-to-calendar-button` (`src/generators/google.ts`) и `calendar-link`:

- База: `https://calendar.google.com/calendar/render?action=TEMPLATE`. Вариант `calendar/r/eventedit?` библиотека берёт только на десктопе; про `render` IDF пишет, что он «reported to be the only one that reaches the event editor on Android». Берём `render` везде.
- `text` — название, `details` — описание (принимает простой HTML, перевод строки — `%0A`), `location` — место.
- `dates=START/END`:
  - момент в UTC: `YYYYMMDDTHHmmSSZ/YYYYMMDDTHHmmSSZ`; `ctz` не передаём (с `Z` он не нужен, а библиотека для UTC его и не ставит);
  - весь день: `YYYYMMDD/YYYYMMDD`, конец **исключающий**: «You must use the following date as the end date for a one day all day event».

```
Весь день, срок 2026-10-09:
https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pay%20rent&dates=20261009%2F20261010&details=Do%20First%20%C2%B7%20Eisenhower%20Matrix%0Ahttps%3A%2F%2Fhowereisen.com

Со временем, срок 2026-10-09 14:30 UTC, 30 минут:
https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pay%20rent&dates=20261009T143000Z%2F20261009T150000Z&details=Do%20First%20%C2%B7%20Eisenhower%20Matrix%0Ahttps%3A%2F%2Fhowereisen.com
```

**Android: приложение, а не сайт.** `add-to-calendar-button` на Android (кроме WebView) заворачивает ссылку в intent с запасным URL:

```
intent://calendar.google.com/calendar/render?action=TEMPLATE&…#Intent;scheme=https;package=com.google.android.calendar;S.browser_fallback_url=<encodeURIComponent(https-ссылка)>;end
```

Синтаксис `intent:` и `S.browser_fallback_url` — [Chrome, Android Intents with Chrome](https://developer.chrome.com/docs/android/intents). То, что библиотека принудительно указывает пакет, говорит о том, что обычная `https`-ссылка приложение не открывает, а ведёт на мобильный сайт **[доверие: среднее: вывод из кода, App Links Google Calendar не документированы]**. Без приложения Chrome уйдёт на `browser_fallback_url`. Firefox и Samsung Internet понимают `intent:` **[доверие: среднее]**.

### Outlook.com и Microsoft 365

Официального описания тоже нет. Формат по [IDF docs, Outlook web](https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/main/services/outlook-web.md) и `src/generators/outlook.ts`:

- База: `https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent` — личные аккаунты (Outlook.com, Hotmail); `https://outlook.office.com/calendar/0/deeplink/compose?…` — рабочие и учебные (Microsoft 365). Это два разных хоста, документированного перехода между ними нет.
- `subject` — название, `body` — описание (принимает HTML; как ведёт себя `%0A`, не проверено **[доверие: низкое]**), `location`.
- `startdt`/`enddt`: момент — `YYYY-MM-DDTHH:mm:SSZ` в UTC; весь день — `YYYY-MM-DD` плюс `allday=true`.
- Конец события на весь день расходится: `add-to-calendar-button` на десктопе шлёт следующий день, на телефоне — тот же день, с комментарием «TODO: remove Microsoft from this list as soon as they fixed their bugs» (`src/core/dates.ts`). Там же: «Microsoft is routing mobile traffic differently» (`src/core/decorate-options.ts`). **[доверие: среднее: проверять руками на телефоне]**

```
Весь день (десктоп):
https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=Pay%20rent&startdt=2026-10-09&enddt=2026-10-10&allday=true&body=Do%20First%20%C2%B7%20Eisenhower%20Matrix%0Ahttps%3A%2F%2Fhowereisen.com

Со временем:
https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=Pay%20rent&startdt=2026-10-09T14%3A30%3A00Z&enddt=2026-10-09T15%3A00%3A00Z&body=Do%20First%20%C2%B7%20Eisenhower%20Matrix%0Ahttps%3A%2F%2Fhowereisen.com
```

### Yahoo

`add-to-calendar-button` и `calendar-link` его поддерживают (`https://calendar.yahoo.com/?v=60&…`), но в нашем выборе он не нужен: малая доля, а `.ics` покрывает остальных. Не стоит.

## 4. Минимальный корректный .ics

Правила RFC 5545:
- в `VCALENDAR` обязательны `VERSION:2.0` и `PRODID`; в `VEVENT` — `UID` и `DTSTAMP`, а `DTSTART` — когда нет `METHOD` ([RFC 5545 §3.6, §3.6.1](https://www.rfc-editor.org/rfc/rfc5545#section-3.6.1));
- строки разделяются CRLF; длиннее 75 октетов (не символов: кириллица и эмодзи занимают по 2–4 байта) — складывать: CRLF + пробел ([§3.1](https://www.rfc-editor.org/rfc/rfc5545#section-3.1));
- кодировка по умолчанию UTF-8 ([§3.1.4](https://www.rfc-editor.org/rfc/rfc5545#section-3.1.4)); отдавать как `text/calendar;charset=utf-8`;
- в `TEXT` экранировать `\` → `\\`, `;` → `\;`, `,` → `\,`, перевод строки → `\n` ([§3.3.11](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.11));
- событие на весь день: `DTSTART;VALUE=DATE`, `DTEND;VALUE=DATE` — следующий день, конец не входит в событие ([§3.6.1](https://www.rfc-editor.org/rfc/rfc5545#section-3.6.1), [§3.8.2.2](https://www.rfc-editor.org/rfc/rfc5545#section-3.8.2.2));
- момент в UTC: `YYYYMMDDTHHMMSSZ`, без `VTIMEZONE` ([§3.3.5](https://www.rfc-editor.org/rfc/rfc5545#section-3.3.5), форма «UTC time»).

`METHOD:PUBLISH` необязателен; `add-to-calendar-button` ставит его для событий без организатора. `UID` должен быть уникальным: например, `<id задачи>-<время генерации>@howereisen.com`. Раз отправка одноразовая и событие мы не обновляем, повтор не должен перезаписывать прошлое событие, поэтому в `UID` нужно время генерации.

```
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//howereisen.com//Eisenhower Matrix//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:task-42-20261005T101500Z@howereisen.com
DTSTAMP:20261005T101500Z
DTSTART;VALUE=DATE:20261009
DTEND;VALUE=DATE:20261010
SUMMARY:Pay rent\, utilities
DESCRIPTION:Do First · Eisenhower Matrix\nhttps://howereisen.com
END:VEVENT
END:VCALENDAR
```

Со временем — отличаются только строки дат:

```
DTSTART:20261009T143000Z
DTEND:20261009T150000Z
```

Все строки разделены `\r\n`, файл заканчивается `\r\n`. Ни `VALARM`, ни `TRANSP`, ни `X-`-полей не нужно. `X-ALT-DESC` (HTML-описание) библиотека добавляет для Outlook, нам он ни к чему.

## 5. Узнать, что календарь по умолчанию — Google

Надёжного способа без прав нет. Ни один веб-API не говорит, какое приложение обрабатывает `text/calendar`, и не раскрывает аккаунты устройства. Остаются эвристики:
- **Android** — почти всегда есть Google Calendar, но у Samsung свой Samsung Calendar по умолчанию, а аккаунт Google синхронизируют оба;
- **вход через Google** в нашем приложении — признак аккаунта, а не календаря: у человека с Google-входом рабочий календарь может быть в Outlook;
- **iOS** — Apple Calendar часто показывает календари Google, подключённые в настройках iOS, так что `.ics` → «Add» → выбор календаря Google работает и для них.

Пользоваться этим для выбора действия по умолчанию не стоит: ошибка молча кладёт событие не туда. Допустимо только для **порядка пунктов**: на Android и при входе через Google первым идёт Google. `add-to-calendar-button` тоже ничего не угадывает, а только прячет пункты, которые на платформе не работают.

## 6. Как это решают готовые кнопки

**`add-to-calendar-button` (v3.3.0)** всегда показывает список, сразу не действует ни на одной платформе. Пункты по умолчанию: Apple, Google, iCal File, Microsoft 365, Outlook.com, Microsoft Teams, Yahoo (разработчик выбирает подмножество). Платформенные правила (`src/core/decorate-options.ts`, `src/core/globals.ts`):
- **iOS**: «iCal File» заменяется на «Apple», потому что на iOS это одно и то же (`.ics` открывает Календарь);
- **Android**: «Apple» заменяется на «iCal File»; Google открывается через `intent://` с пакетом `com.google.android.calendar`;
- **встроенные браузеры и iOS вне Safari**: вместо сгенерированного `.ics` — модальное окно «откройте Safari / другой браузер» и ссылка в буфере;
- **Outlook на телефоне**: другой конец события на весь день, подписки на календарь убраны — обход поломок Microsoft;
- Google: `render?action=TEMPLATE` на телефоне, `r/eventedit` на десктопе;
- `.ics` генерируется в `data:text/calendar;charset=utf-8,…` и скачивается программным кликом по `<a download>`: `target="_self"` на телефоне (иначе iOS не откроет), `_blank` на десктопе.

**`calendar-link`** (npm) — только генератор ссылок Google, Outlook (live/office, `action/compose` и `deeplink/compose`), Yahoo и `.ics`; без интерфейса и без платформенных правил.

Причина, почему у всех выбор, а не одна кнопка: нет способа узнать календарь пользователя, а `.ics` сам открывает календарь только в Safari на iOS.

## Рекомендация

**Сразу действует (без выбора):**
- **iOS/iPadOS в Safari (вкладка).** Кнопка «Add to calendar» генерирует `.ics` и открывает его через `<a download>` с `target="_self"` → лист Календаря с «Add». Это покрывает и Google-аккаунты, подключённые в iOS. Toast не нужен: лист виден сам. Если пользователю нужен именно веб-Google или Outlook, в листе ему их не предложат; можно добавить под кнопкой второстепенную ссылку «Other calendars…», открывающую тот же выбор, что на остальных платформах. Решить при grilling.

**Короткий выбор (меню из трёх пунктов) — везде остальное:**
- **Android (Chrome, ярлык):** 1) **Google Calendar** — `intent://…render?action=TEMPLATE…` с пакетом `com.google.android.calendar` и `browser_fallback_url` на ту же `https`-ссылку; 2) **Outlook** — `deeplink/compose`; 3) **Other calendar (.ics)** — скачивание файла и toast «Calendar file downloaded» (дальше «Открыть» → Samsung Calendar и т. п.). Google первым.
- **Десктоп (macOS, Windows, Linux):** 1) **Google Calendar** — `render?action=TEMPLATE` в новой вкладке; 2) **Outlook** — `deeplink/compose` в новой вкладке; 3) **Apple Calendar & others (.ics)** — скачивание и toast. На macOS пункт `.ics` можно назвать «Apple Calendar (.ics)», на Windows — «Outlook desktop & others (.ics)», но проще один текст на всех.
- **iOS вне Safari (Chrome, встроенные браузеры) и iOS web app с экрана «Домой»:** тот же выбор, что на Android, без `intent://` (Google и Outlook — обычные `https`-ссылки). Пункт `.ics` здесь ненадёжен для файла, сгенерированного в браузере. Два варианта: а) отдавать `.ics` с нашего сервера по `https` (Next.js route handler, все данные в query-параметрах, без хранения — так `add-to-calendar-button` работает в Chrome iOS); б) прятать пункт `.ics` в этих окружениях. Решить после ручной проверки на iOS 26: web app и Chrome.

**Не использовать:** Web Share с файлом (Chromium отклоняет `text/calendar`, а `canShare` врёт `true`; в Safari Календаря в листе нет), угадывание календаря по умолчанию, Yahoo.

**Outlook — один пункт или два?** `outlook.live.com` (личный) и `outlook.office.com` (рабочий) — разные хосты. Предлагаю один пункт «Outlook» на `outlook.live.com`, а рабочие пользователи пойдут через `.ics` (классический Outlook открывает его двойным щелчком). Если рабочих пользователей много, нужен второй пункт «Microsoft 365». Решить при grilling.

**Определение платформы:** iOS — `/iPad|iPhone|iPod/` в UA или `Macintosh` + `navigator.maxTouchPoints > 1` (iPadOS); Safari — `safari` в UA без `chrome|crios|fxios|android`; web app с экрана «Домой» — `navigator.standalone === true` или `matchMedia('(display-mode: standalone)')`; Android — `/android/i`. Так же делает `add-to-calendar-button` (`src/core/globals.ts`).

## Открытые вопросы для ручной проверки

1. iOS 26 Safari: `<a download target="_self">` с `data:` или `blob:` → открывается ли лист Календаря сразу (в коде библиотеки — да).
2. iOS 26 web app с экрана «Домой» и Chrome iOS: что происходит со сгенерированным `.ics` и с `.ics` по `https` от нашего сервера.
3. Android: открывает ли `intent://` форму нового события в Google Calendar с заполненными полями и на весь день; что делает Samsung Internet.
4. Outlook на телефоне: конец события на весь день (тот же день или следующий), не уводит ли мобильный трафик на страницу «скачайте приложение»; перенос строки в `body`.
5. Новый Outlook на Windows: что видит пользователь после скачивания `.ics`.
