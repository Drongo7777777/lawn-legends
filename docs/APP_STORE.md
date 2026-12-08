# Как выпустить Lawn Legends в App Store и Google Play

Игра уже готова к упаковке: локальные файлы без CDN, иконки, политика конфиденциальности, офлайн-режим, безопасные отступы под «чёлку» iPhone. Приложение собирается через Capacitor: это нативная оболочка вокруг той же веб-игры.

## Что понадобится

| | iOS (App Store) | Android (Google Play) |
|---|---|---|
| Аккаунт разработчика | Apple Developer Program, $99 в год | Google Play Console, $25 один раз |
| Компьютер | Mac с Xcode 15 или новее | любой с Android Studio |
| Прочее | Node.js 18+ | Node.js 18+ |

## Перед сборкой

1. В `capacitor.config.json` замените `appId` на свой, например `com.вашакомпания.lawnlegends`. После публикации его нельзя поменять.
2. В `privacy.html` и `support.html` замените `support@example.com` на настоящую почту.
3. Выложите сайт (см. [WEBSITE.md](WEBSITE.md)): App Store требует ссылки на политику конфиденциальности и поддержку.
4. Решите с алкоголем: `ADULT_DRINKS = true` даёт рейтинг примерно 12+/13+, `false` позволяет получить 4+ или 9+.
5. Проверьте, что название «Lawn Legends» свободно: поиск в App Store и Google Play, а также по базе товарных знаков USPTO (tmsearch.uspto.gov) в классе 9 и 41.

## iOS

```
git clone https://github.com/Drongo7777777/lawn-legends.git
cd lawn-legends
npm install
npx cap add ios          # один раз: создаёт папку ios/
npm run ios              # собирает www/, синхронизирует и открывает Xcode
```

В Xcode:
1. **Signing & Capabilities**: выберите свою команду (Team).
2. **App Icon**: в `App/Assets.xcassets/AppIcon` перетащите `icons/icon-1024.png`.
3. **Deployment Info**: iPhone и iPad, все ориентации.
4. Запустите на своём iPhone и проверьте управление и звук.
5. **Product → Archive → Distribute App → App Store Connect**.

В App Store Connect:
- Новое приложение с тем же Bundle ID, категория Games → Simulation.
- Privacy Policy URL: `https://ваш-сайт/privacy.html`; Support URL: `https://ваш-сайт/support.html`.
- App Privacy: **Data Not Collected** (игра ничего не собирает, всё хранится на устройстве).
- Возрастной рейтинг: при `ADULT_DRINKS = true` в анкете отметьте «Alcohol, Tobacco or Drug Use or References: Infrequent/Mild».
- Скриншоты: iPhone 6.9″ и 6.5″, iPad 13″ (если поддерживаете iPad).
- Сначала TestFlight для коллег, потом отправка на ревью.

## Android

```
npx cap add android      # один раз
npm run android          # открывает Android Studio
```

В Android Studio: **Build → Generate Signed App Bundle** (AAB), сохраните ключ подписи в надёжном месте. В Play Console: Data safety → данные не собираются; рейтинг контента через анкету IARC; затем внутреннее тестирование → продакшн.

## Обновления

После правок в игре: увеличьте `VERSION` в `sw.js` и `version` в `package.json`, затем `npm run ios` / `npm run android` и новая сборка через Archive / AAB.

## На что смотрят при ревью

- Игра работает полностью офлайн и не похожа на «просто сайт в обёртке»: у неё своя иконка, полный экран, сохранения на устройстве. Это закрывает требование Apple 4.2 (minimum functionality).
- В игре нет чужих марок: косилки, детали и компании выдуманы.
- Если позже добавите вход через Google, в iOS-версии обязательно нужен и «Sign in with Apple», а также удаление аккаунта прямо в приложении.
