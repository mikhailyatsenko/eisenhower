# Каналы внешних ссылок для howereisen.com

Исследование к задаче [03-backlink-channels-research](../issues/03-backlink-channels-research.md). Дата: 2026-10-07.

Атрибуты `rel` проверены 2026-10-07 запросом страниц площадок через `curl`: смотрели, что стоит на внешних ссылках у реальных карточек и постов. Где проверить не удалось (площадка отдаёт 403 ботам), так и написано.

## 1. Что говорит Google

### Покупные и обменные ссылки

Раздел «Link spam» в [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies) прямо запрещает:

- **покупку и продажу ссылок для ранжирования**: «Exchanging money for links, or posts that contain links; Exchanging goods or services for links; Sending someone a product in exchange for them writing about it and including a link»;
- **чрезмерный обмен ссылками**: «Excessive link exchanges ("Link to me and I'll link to you") or partner pages exclusively for the sake of cross-linking»;
- **автоматическое создание ссылок**: «Using automated programs or services to create links to your site»;
- **низкокачественные каталоги**: «Low-quality directory or bookmark site links»;
- **форумный спам**: «Forum comments with optimized links in the post or signature»;
- нативную рекламу и платные статьи со ссылками без пометки.

Разрешено: оплаченная ссылка не нарушает правила, если она помечена: «It's not a violation of our policies to have such links as long as they are qualified with a `rel="nofollow"` or `rel="sponsored"` attribute value». Значит, платное размещение в каталоге само по себе не наказуемо, если каталог ставит `nofollow`/`sponsored`. Покупать dofollow-ссылку ради ранжирования нельзя.

[SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) советует продвигаться через соцсети, сообщества и сарафанное радио и предупреждает: «you can overdo promoting your site and actually harm it… search engines may perceive some of the practices as manipulation of search results».

### Атрибуты rel

По [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links):

- `sponsored` ставят на рекламу и платные размещения;
- `ugc` ставят на пользовательский контент: комментарии, посты на форумах;
- `nofollow` используют, когда другие значения не подходят.
- «Links marked with these rel attributes will generally not be followed», но страницу всё равно могут найти через sitemap или другие ссылки.

С [анонса 2019 года «Evolving nofollow»](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify) все три значения считаются **подсказками** (hints) для ранжирования, а с 1 марта 2020 года и для сканирования и индексации. То есть Google сам решает, учитывать ли ссылку. Ссылка с `nofollow`/`ugc` не бесполезна, но и рост позиций не гарантирует.

### Как это связано с «Обнаружена, не проиндексирована»

- [How Search works](https://developers.google.com/search/docs/fundamentals/how-search-works): Google находит новые URL по ссылкам с уже известных страниц и через sitemap. При этом «Google doesn't guarantee that it will crawl, index, or serve your page».
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): «the vast majority of the new pages Google finds every day are through links».
- [Отчёт Page indexing](https://support.google.com/webmasters/answer/7440203): статус «Discovered – currently not indexed» означает «The page was found by Google, but not crawled yet… Google rescheduled the crawl».

Вывод. Обнаружение у нас уже работает: Google знает `/eisenhower-matrix` и `/privacy`. Не хватает приоритета сканирования и сигнала, что сайт кому-то нужен. Внешние ссылки здесь помогают косвенно: Google видит, что на сайт ссылаются, и на сайт приходят люди. Этого не сделает ни один отдельный канал из списка, тут нужна сумма нескольких. Тонкий контент (диагноз из map.md) ссылки не исправят.

## 2. Каналы

### GitHub: README, About репозитория, профиль

- **Что есть сейчас.** Репозиторий [mikhailyatsenko/eisenhower](https://github.com/mikhailyatsenko/eisenhower) публичный. В поле `homepage` указан `https://howereisen.com/`, а `description` и `topics` пустые. В README **нет ссылки на сайт**, а в инструкции по установке остался шаблонный `git clone https://github.com/yourusername/eisenhower.git`.
- **rel.** Ссылка из About: `rel="noopener noreferrer nofollow"`. Ссылки в README и в профиле пользователя: `rel="nofollow"` (у профиля `nofollow me`).
- **Правила.** Свой репозиторий, ограничений нет.
- **Стоимость.** 15–30 минут, бесплатно.
- **Польза.** Ссылки nofollow, зато домен очень авторитетный, а страница репо индексируется сама. Ещё репозиторий вызывает доверие у людей с HN, Reddit и Product Hunt, а заодно годится как «ссылка на себя» в профилях других площадок. Риска нет.
- **Сделать:** заполнить description и topics (`eisenhower-matrix`, `productivity`, `task-management`, `nextjs`), первой строкой README поставить ссылку на сайт и скриншот, исправить `yourusername`, закрепить репо в профиле.

### Awesome-списки на GitHub

- Например, [awesome-productivity](https://github.com/jyguyomarch/awesome-productivity): в нём есть раздел про task management и файл CONTRIBUTING.md. Добавиться можно через pull request.
- **rel.** Ссылки в README на GitHub ставятся с `rel="nofollow"` (проверено на [sindresorhus/awesome](https://github.com/sindresorhus/awesome)).
- **Стоимость.** 30 минут на один PR. Примут или нет, решает мейнтейнер, и ждать можно долго.
- **Польза.** Немного трафика от людей, которые просматривают списки. Риска нет, если соблюдать CONTRIBUTING (обычно требуют алфавитный порядок и одну строку описания).

### Product Hunt

- **Правила.** Постить может только личный аккаунт: «Company accounts cannot hunt or post products» ([How to post a product](https://help.producthunt.com/en/articles/479557-how-to-post-a-product)). Нужны URL, тэглайн, картинка 240×240, галерея не меньше чем из 2 изображений 1270×760 и описание до 260 символов. Можно поставить метку «free». Публикация бесплатная. [Community Guidelines](https://help.producthunt.com/en/articles/3615694-community-guidelines) и [справка](https://help.producthunt.com/en/articles/484935-can-i-ask-my-community-friends-family-to-upvote-a-product) запрещают просить апвоуты, рассылать массовые сообщения и накручивать активность. За нарушение пост понижают или снимают с главной.
- **rel.** Кнопка «Visit website» на странице продукта: `rel="noreferrer noopener ugc"`, к ссылке дописывается `?ref=producthunt`.
- **Стоимость.** 2–4 часа на подготовку медиа и текста, плюс день запуска, когда надо отвечать на комментарии. Денег не нужно.
- **Польза.** Ссылка ugc с сильного домена и всплеск трафика в день запуска. Иногда за этим следуют упоминания в подборках и рассылках, а они бывают dofollow. Для нишевой бесплатной утилиты попасть в топ дня маловероятно. Риск санкций есть только при накрутке.

### AlternativeTo

- **Правила** ([FAQ](https://alternativeto.net/faq/)). Подать приложение можно после подтверждения email. Обычная очередь — «several thousand apps», сроков не обещают. Приоритетная проверка стоит $5 и обычно занимает 1–2 рабочих дня, но «moves you up the queue — it does not buy approval». В описании нельзя ставить ссылки, для них есть отдельные поля. Рекламировать продукты через профиль запрещено, за это блокируют. Поощрять апвоуты тоже нельзя.
- **rel.** Не проверено: сайт отдаёт 403 автоматическим запросам.
- **Стоимость.** 30–45 минут, $0 или $5.
- **Польза.** Здесь важно то, что карточку можно привязать как альтернативу к Todoist, TickTick, Eisenhower.me и подобным. Так приходят люди, которые ищут «alternative to X», а сама карточка ранжируется в Google. Риска нет.

### SaaSHub

- **Правила** ([Submit](https://www.saashub.com/services/submit)). Подача бесплатная, всё проходит модерацию. Обязательно указать конкурентов, без них одобряют медленнее. Если подтвердить продукт почтой на домене, приоритет выше. **Не принимают** лендинги с листом ожидания, невыпущенные продукты, неанглоязычные продукты и сайты на бесплатных поддоменах вроде Vercel. Для нас это значит: подавать только `howereisen.com`, а не `*.vercel.app`. Есть платное «Feature My Product».
- **rel.** На внешних ссылках карточек стоит `rel="nofollow"` (проверено на карточке Todoist).
- **Стоимость.** 20–30 минут. Для верификации нужна почта на домене howereisen.com.
- **Польза.** Как у AlternativeTo: страницы «X alternatives» с хорошим трафиком. Риска нет.

### Hacker News: Show HN

- **Правила** ([Show HN](https://news.ycombinator.com/showhn.html)). Show HN предназначен для того, что можно попробовать самому: «something you've made that other people can play with». Просят обходиться без барьеров: «ideally without barriers such as signups or emails», и это наш случай. Лендинги запрещены. Просить друзей голосовать или комментировать запрещено. Автор должен быть в треде и отвечать. [Guidelines](https://news.ycombinator.com/newsguidelines.html): «It's ok to post your own stuff part of the time».
- **rel.** В `/shownew` ссылки заголовков стоят с `rel="nofollow"`. У постов на главной `/` атрибута rel нет, то есть ссылка dofollow. Похоже, nofollow снимают, когда пост набирает вес. Это вывод по наблюдению, не документированное правило.
- **Стоимость.** 1 час на пост, потом несколько часов отвечать в треде. Бесплатно.
- **Польза.** Это лотерея. Если пост попадёт на главную, будет единственная реально dofollow-ссылка из всего списка, большой трафик и вторичные упоминания. Скорее всего пост утонет, и тогда останется ссылка nofollow без последствий. Для простой матрицы Эйзенхауэра шанс невысокий. Его повышает рассказ о технике (local-first, без регистрации, работа с клавиатуры) или о личном опыте. Риска нет, если публиковаться один раз.

### Indie Hackers

- Карточку продукта в [каталоге](https://www.indiehackers.com/products) можно добавить после бесплатной регистрации. Посты на форуме тоже возможны.
- **rel.** Кнопка сайта в каталоге: `rel="nofollow noopener"`.
- **Стоимость.** 20–30 минут.
- **Польза.** Немного. Аудитория — другие разработчики, а не пользователи матрицы. Риска нет.

### Reddit

- **Правила.** [Reddit Rules](https://redditinc.com/policies/reddit-rules), правило 2: «post authentic content into communities where you have a personal interest, and do not cheat or engage in content manipulation (including spamming…)». Каждый сабреддит вводит свои правила самопродвижения. Известный ориентир из reddiquette: собственные материалы — не больше примерно 10% активности, связь с продуктом раскрывать. Сами страницы правил прочитать не удалось: reddit.com отдаёт 403 автоматическим запросам. Формулировки взяты из вторичного пересказа [redship.io](https://redship.io/blog/reddit-self-promotion-rules), перед действиями их стоит перечитать.
- **rel.** Не проверено (403). По общеизвестной практике внешние ссылки на Reddit nofollow.
- **Стоимость.** Высокая. Нужен аккаунт с историей, иначе пост от нового аккаунта со ссылкой на свой сайт фильтруется как спам. В map.md работа с аудиторией на форумах вынесена в Out of scope.
- **Польза.** Трафик бывает, ссылочного веса нет. Есть риск бана аккаунта или домена в сабреддите. На санкции Google это не влияет.

### Quora

- Официальную справку про спам получить не удалось: help.quora.com отдаёт 403. Вторичные источники пишут, что самопродвижение разрешили, но ответы со ссылками часто сворачивают или удаляют.
- **rel.** Не проверено.
- **Польза** низкая, усилий много: нужны регулярные ответы, а это Out of scope по map.md.

### Wikipedia и вики-списки

- [WP:External links](https://en.wikipedia.org/wiki/Wikipedia:External_links): «avoid linking to a site that you own, maintain, or represent». Ссылки, которые «mainly intended to promote a website», запрещены. Отдельно сказано: «Google and other search engines ignore links on Wikipedia». Сами ссылки ставятся с `rel="mw:ExtLink nofollow"` (проверено на статье Time management). См. также [WP:Conflict of interest](https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest).
- **Вывод.** Не трогать. Ставить ссылку на свой сайт — конфликт интересов, её откатят, а пользы для SEO нет.

### There's An AI For That и другие AI-каталоги

- По вторичным данным ([G2](https://www.g2.com/products/there-s-an-ai-for-that/pricing), [geekflare](https://geekflare.com/directories-to-submit-your-ai-app-on)) размещение платное, от $49 разово, и принимают только AI-инструменты. Страница подачи отдаёт 403 автоматическим запросам, первоисточник не прочитан.
- **Вывод.** Не подходит: в приложении нет AI. Платить за каталог, в который не проходишь по профилю, бессмысленно.

### Нишевые каталоги продуктивности (productivity.directory и подобные)

- [productivity.directory](https://productivity.directory/) принимает заявки (кнопка «Submit Yours»). `rel` его внешних ссылок не проверен. Условия подачи прочитать не удалось: страница `/submit` отдала 404.
- **Общее правило из spam policies:** каталог полезен, только если его открывают люди. Массовая регистрация в десятках «SEO-каталогов» и каталогов закладок прямо названа link spam («Low-quality directory or bookmark site links»). Платный каталог допустим, если ссылка в нём `nofollow`/`sponsored`. Платить за dofollow — нарушение.
- **Как отличить живой каталог от фермы:** у каталога есть собственный органический трафик, карточки модерируют, по смыслу это не «submit to 500 directories». Кандидатов брать 1–2, не больше.

## 3. Сводная таблица

Польза, усилие и риск оценены по шкале 1–3 (3 — высокая/много/высокий).

| Канал | rel | Польза | Усилие | Деньги | Риск | Итог |
|---|---|---|---|---|---|---|
| GitHub: README + About + профиль | nofollow | 2 | 1 | $0 | 1 | **делать первым** |
| AlternativeTo | не проверено | 2 | 1 | $0–5 | 1 | **делать** |
| SaaSHub | nofollow | 2 | 1 | $0 | 1 | **делать** |
| Product Hunt | ugc | 2 | 2 | $0 | 1 | **делать**, после контента |
| Show HN | nofollow → dofollow на главной | 2 (лотерея, потолок 3) | 2 | $0 | 1 | **делать**, один раз |
| Awesome-списки (PR) | nofollow | 1 | 1 | $0 | 1 | делать, если есть подходящий список |
| Нишевый каталог продуктивности | обычно nofollow | 1 | 1 | $0 | 1–2 | 1–2 живых, не больше |
| Indie Hackers (каталог) | nofollow | 1 | 1 | $0 | 1 | по желанию |
| Reddit | не проверено (обычно nofollow) | 1–2 | 3 | $0 | 2 | не брать (Out of scope) |
| Quora | не проверено | 1 | 3 | $0 | 2 | не брать |
| Wikipedia / вики-списки | nofollow, Google их игнорирует | 0 | 2 | $0 | 2 (COI, откат) | не брать |
| There's An AI For That | — | 0 | 1 | $49+ | 1 | не подходит (только AI) |
| Покупные или обменные dofollow-ссылки, массовые каталоги | — | — | — | $ | 3 (link spam) | **нельзя** |

## 4. Лучшие 5–8 каналов, по порядку

1. **GitHub.** Ссылка на сайт первой строкой README, description, topics, исправить `yourusername`, закрепить репо в профиле.
2. **AlternativeTo.** Карточка как альтернатива к Todoist, TickTick, Eisenhower.me и похожим.
3. **SaaSHub.** Карточка с конкурентами, верификация почтой на домене.
4. **Product Hunt.** Запускать, когда появятся статьи и скриншоты: галерея и описание выйдут сильнее, а после всплеска трафика людям будет что посмотреть на сайте.
5. **Show HN.** Один пост с акцентом на «без регистрации, данные локально» и с личной историей. Автор весь день в треде.
6. **Одно-два awesome-списка или нишевых каталога продуктивности** с живой модерацией.
7. **Indie Hackers** — карточка в каталоге, по желанию.

Порядок связан с остальной картой. Пункты 1–3 можно делать сразу. Пункты 4–5 стоит отложить, пока на сайте не появится контент, иначе трафик с них упрётся в одну страницу-приложение. От всех каналов вместе нельзя ждать прямого «dofollow-веса»: почти все ссылки nofollow или ugc. Их ценность в подсказке Google, реальных визитах и шансе на вторичные естественные упоминания.

## Не проверено

- `rel` на AlternativeTo, Reddit и Quora: площадки отдают 403 автоматическим запросам. Проверить вручную в браузере (DevTools → ссылка на сайт продукта).
- Официальные правила Reddit и Quora прочитаны только во вторичном пересказе.
- Условия There's An AI For That и productivity.directory известны из вторичных источников или не получены.
- Правило HN «nofollow снимается после набора веса» выведено из наблюдения (`/shownew` против `/`), в документации его нет.
