# Дизайн-система

[Как применять оформление](design/docs/README.md) · [Роли цветов](design/docs/foundations/colors/color-roles.md) · [Кнопка](design/docs/components/button/README.md)

В светлой и тёмной темах главные действия выделены бирюзовым. В комплект входят семь основ, пять вариантов оформления кнопки, шрифт Golos Text и пять иконок. Спецификация кнопки описывает поведение и проверку реализации в приложении.

## Подключить к приложению

Для разработки возьмите из `design/` папки [docs](design/docs/) и [resources](design/resources/) вместе с [tokens.json](design/tokens.json). Сохраните их взаимное расположение. Для веба добавьте [tokens.css](design/tokens.css). Готовые файлы работают без установки зависимостей.

Если папка `design/` лежит рядом с HTML, подключите стили так.

```html
<link rel="stylesheet" href="./design/resources/fonts/fonts.css">
<link rel="stylesheet" href="./design/tokens.css">
<style>
  body {
    font-family: "Golos Text", sans-serif;
    font-size: var(--ds-sys-typescale-body-large-size);
    font-weight: var(--ds-sys-typescale-body-large-weight);
    line-height: var(--ds-sys-typescale-body-large-line-height);
    letter-spacing: var(--ds-sys-typescale-body-large-tracking);
    background: var(--ds-sys-color-surface);
    color: var(--ds-sys-color-on-surface);
  }
  a { color: var(--ds-sys-color-link); text-decoration: underline; }
</style>
```

По умолчанию браузер использует системную тему. Для ручного выбора задайте `color-scheme: light` или `color-scheme: dark` на нужной области.

## Изменить оформление

Нужны Node.js 24 и npm. Из корня репозитория один раз выполните `npm ci`. Команда устанавливает [конкретную версию design-forge](https://github.com/KrtNinja/design-forge/tree/20117805fbbec58b4111e3a588c3b8b3733960ea) в `node_modules/`. Копировать ядро и генератор CSS не требуется.

1. Измените [палитру](design/foundations/colors.json), [параметры других основ](design/foundations/) или [токены кнопки](design/tokens/comp/button.json). Обновите затронутые статьи и ресурсы.
2. Выполните `npm run build`. После расчёта основ команда собирает JSON, затем CSS. Папка `design/tokens/generated/` заменяется целиком. Храните собственные токены за её пределами в `design/tokens/`.
3. Выполните `npm test`. Проверки повторят сборку в пустой папке и сравнят JSON и CSS побайтно, проверят SVG, ссылки, имена токенов в статьях и контраст надписей кнопки в покое, при наведении и нажатии.
4. [Проверьте оформление на экране](design/docs/README.md#проверка-на-экране). Сохраните изменения исходных данных, документации и обоих собранных файлов вместе.

### Подобрать цвет главного действия

Проверьте заливку и надпись до правки палитры. Команда `match` предлагает замену, если контраста недостаточно. Файл остаётся без изменений.

```sh
node node_modules/design-forge/core/foundations/colors/scripts/palette.js match "#006B64" "#FFFFFF"
```

В [палитре](design/foundations/colors.json) задайте `primary` и `on-primary` каждой темы. Согласуйте с ними контейнеры, инверсный и фиксированные акценты. После сборки проверьте состояния кнопки на фактическом фоне. [Что охватывает проверка палитры](https://github.com/KrtNinja/design-forge/blob/20117805fbbec58b4111e3a588c3b8b3733960ea/core/foundations/colors/check-palette.md).

## Источники

- [Шаблоны статей, кнопка и состояния](https://github.com/KrtNinja/design-forge/blob/20117805fbbec58b4111e3a588c3b8b3733960ea/core/README.md#как-скопировать-шаблоны) получены через `copy-docs.js design button`. Стартовый файл цветов создан командой `palette.js init design/foundations/colors.json`. Эти команды предназначены для первого запуска в новом проекте.
- [Golos Text](https://www.npmjs.com/package/@fontsource-variable/golos-text/v/5.3.1) версии v7 из `@fontsource-variable/golos-text@5.3.1`, [лицензия](design/resources/fonts/OFL.txt). Исходные SVG находятся в [resources/icons](design/resources/icons/).
