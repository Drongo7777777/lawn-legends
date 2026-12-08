# Аналитика Lawn Legends

## Что уже работает

Игра записывает события на каждом устройстве. В тестовой сборке (`BETA = true`) их видно в **Profile → Game analytics**:

- воронка: создал игрока → начал заказ → закончил заказ → 5 заказов → 10 заказов;
- заказы по локациям: сколько, средние звёзды, процент покоса, брошенные, с повреждениями;
- поломки: ремень, бензин, тупые ножи;
- траты: детали, косилки, улучшения, команда, реклама;
- прочее: сколько раз открывали справку, срочные заказы, порванный клевер, достижения, постоянные клиенты.

Кнопка **Copy data (JSON)** копирует все события устройства: тестер может прислать их сообщением.

## Как собирать данные со всех игроков (PostHog)

1. Зарегистрируйтесь на posthog.com (бесплатно до 1 млн событий в месяц, можно выбрать хранение в ЕС).
2. Создайте проект и скопируйте **Project API key** (начинается с `phc_`).
3. В `index.html` вставьте ключ: `const ANALYTICS={posthogKey:'phc_...', posthogHost:'https://eu.i.posthog.com'};` (для американского региона `https://us.i.posthog.com`).
4. Игроки увидят на стартовом экране вопрос «Help improve Lawn Legends?». События уходят только после «Allow».
5. Обновите `privacy.html` (раздел про статистику уже есть) и в App Store Connect укажите: Usage Data → Product Interaction, не связано с личностью, не для трекинга. В Google Play: Data safety → App activity.

## События

| Событие | Когда | Главные поля |
|---|---|---|
| `session_start` / `session_end` | открыл / закрыл игру | device, размер экрана, установлено ли как приложение |
| `player_created`, `career_started` | новый игрок, новая карьера | |
| `job_started` | начал заказ | theme, rain, pattern, evening, regular, mower, day |
| `job_finished` | закончил или бросил | stars, cover, quality, abandon, dmg, mood, pay, time_used |
| `breakdown` | ремень порвался, кончился бензин, затупились ножи | type, theme |
| `rush_order`, `part_installed` | срочная доставка, установка детали | pn, fits, via |
| `purchase` | любая покупка | kind (part, mower, upgrade, crew, marketing, drink, bagger), item, price |
| `milestone`, `tier_reached` | достижение, новый уровень | id, tier |
| `regular_won` / `regular_lost`, `crew_income` | бизнес | pay |
| `thick_tear`, `help_opened`, `day_end` | | |

## Какие отчёты построить в PostHog

- **Воронка онбординга:** session_start → career_started → job_started (tut) → job_finished (pass) → второй job_finished. Где отваливаются новички.
- **Удержание D1 / D7:** возвращаются ли игроки через день и неделю (Retention по session_start).
- **Сложность локаций:** средние звёзды и доля брошенных заказов (job_finished по theme). Если на какой-то локации много брошенных, её надо упростить.
- **Экономика:** траты по kind и деньги на руках (day_end.cash). Если денег копится слишком много, цены низкие.
- **Понятность:** как часто открывают справку и после каких событий; доля заказов с поломкой ремня.
