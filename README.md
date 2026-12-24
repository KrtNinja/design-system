# Дизайн-система для веб-продуктов

Две темы для рабочих экранов с таблицами, списками и сводками. Зелёный выделяет основное действие, синий отмечает выбор. Плотность строк можно менять отдельно от размера текста.

[Как применять оформление](docs/README.md) · [Кнопка](docs/components/button/README.md) · [Готовые токены](tokens.json)

## Подключить в приложении

Возьмите из одной версии [правила](docs/), [иконки](resources/icons/) и [tokens.json](tokens.json). Гарнитуры SB Sans подключает приложение. Без них используется системный шрифт.

Для веба можно получить CSS из готового JSON. В корне репозитория выполните команды с Node.js 24. Файл появится на уровень выше, рядом с папкой проекта.

```sh
npm ci
node node_modules/design-forge/web/build.js tokens.json ../tokens.css
```

Подключите файл один раз. Переменные доступны в `:root`. По умолчанию тема следует настройке браузера. Для ручного выбора задайте `color-scheme: light` или `color-scheme: dark`.

```css
body {
  background: var(--ds-sys-color-surface);
  color: var(--ds-sys-color-on-surface);
  font-family: "SB Sans Text", system-ui, sans-serif;
  font-size: var(--ds-sys-typescale-body-medium-size);
  line-height: var(--ds-sys-typescale-body-medium-line-height);
  font-weight: var(--ds-sys-typescale-body-medium-weight);
  letter-spacing: var(--ds-sys-typescale-body-medium-tracking);
}
```

## Изменить оформление

Сборка использует [Design Forge 0.1.0](https://github.com/KrtNinja/design-forge/tree/7dac66fe20b86b02e448a794195a590a69512924). Версия закреплена в [package-lock.json](package-lock.json).

1. Измените [параметры основ](foundations/), [токены кнопки](tokens/comp/button.json) или рисунки SVG. Сверьте правила в [документации](docs/README.md).
2. После `npm ci` выполните `npm run check` для проверки исходников и ссылок. Соберите `tokens.json` командой `npm run build`. Сохраните результат вместе с исходниками. Папка `tokens/generated/` пересоздаётся при сборке.
3. [Проверьте экран](docs/README.md#проверка-на-экране) в обеих темах. Для отдельной проверки рисунков в Bash выполните `node node_modules/design-forge/core/scripts/check.js svg resources/icons/*.svg`.

Шаблоны статей и кнопки адаптированы из Design Forge по [лицензии MIT](docs/LICENSE).
