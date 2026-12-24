# План внешних ссылок

Type: grilling
Status: resolved
Blocked by: 03

## Question

Какие каналы из исследования берём, в каком порядке и с какими текстами (описание продукта, скриншоты), что делает агент, а что только автор (аккаунты, публикации от своего имени)? Что нужно подготовить на сайте до запуска на Product Hunt и в каталогах?

## Answer

Решено в grilling-сессии 2026-10-07. Опирается на [Каналы внешних ссылок для бесплатного веб-инструмента](03-backlink-channels-research.md).

**Денег не тратим.** Ни платных каталогов, ни $5 за приоритетную очередь AlternativeTo, ни «Feature My Product» на SaaSHub. Если бесплатная очередь долгая, ждём.

**Каналы:** GitHub, AlternativeTo, SaaSHub, Product Hunt, один Show HN, один PR в [awesome-productivity](https://github.com/jyguyomarch/awesome-productivity) (раздел task management). Не берём Indie Hackers (аудитория — разработчики), нишевые каталоги вроде productivity.directory (условия подачи не прочитаны), а также всё, что исследование отбросило (Reddit, Quora, Wikipedia, AI-каталоги, покупные ссылки).

**Порядок и привязка к срезам seo-r1:**
1. **GitHub — сразу**, ни от чего не зависит: ссылка на сайт и скриншот первой строкой README, исправить `yourusername`, description и topics (`eisenhower-matrix`, `productivity`, `task-management`, `nextjs`), закрепить репо в профиле.
2. **AlternativeTo, SaaSHub, PR в awesome-список — после среза**, в котором выходят OG-картинки, новые title и description главной и FAQ: карточки каталогов подтягивают description и превью. AlternativeTo — альтернатива к Todoist, TickTick, Eisenhower.me. SaaSHub — только `howereisen.com`, с конкурентами, без верификации почтой (MX у домена нет, пересылку не заводим).
3. **Product Hunt — после выхода всех статей, `/help` и печати**, чтобы трафик дня запуска приходил на сайт с контентом.
4. **Show HN — через 1–2 недели после Product Hunt**, не в один день: два треда сразу автору не потянуть.

**Кто что делает.**
- **Агент:** правит README и задаёт description и topics через `gh repo edit` (с подтверждения автора: изменение видно снаружи); пишет все тексты; снимает скриншоты галерей нужных размеров через chrome-devtools; делает иконку 240×240 из `favicon-256x256.png`; готовит PR в awesome-список (форк на аккаунте автора, тоже с подтверждения).
- **Автор:** заводит аккаунты на AlternativeTo, SaaSHub и Product Hunt; отправляет формы; закрепляет репо в профиле; публикует на Product Hunt и HN от своего имени и весь день отвечает в треде; вычитывает тексты.

**Тексты живут в `docs/launch-kit.md`**: тэглайн, описания трёх длин (≈60, ≤260, ≈500 символов), список конкурентов, черновики поста Show HN и первого комментария мейкера на Product Hunt, строка для awesome-списка, пути к скриншотам. Скриншоты — в `docs/launch-kit/`, не в `public/`. Каждый шаг публикации — HITL-тикет спеки со ссылкой на этот файл.

**Позиционирование.** Каталоги и Product Hunt: «Free Eisenhower Matrix online — no sign-up», в тон title главной. Show HN: акцент на технике (без регистрации, задачи на устройстве, работа с клавиатуры, Google-синхронизация по желанию) и одна фраза личной истории; заголовок в духе `Show HN: A no-sign-up Eisenhower Matrix that keeps tasks on your device`.

**На сайте под запуски ничего сверх спеки.** Нет landing-страницы (Show HN её запрещает, ведём на `/`), нет бейджа Product Hunt (первый экран не трогаем), нет UTM: Product Hunt дописывает `?ref=producthunt`, остальное GA4 видит по referrer.
