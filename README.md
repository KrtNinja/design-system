# Дизайн-система

Светлая и тёмная темы для веб-интерфейсов с таблицами, списками и формами.

[Как применять оформление](docs/README.md) · [Цветовые роли](docs/foundations/colors/color-roles.md) · [Кнопка](docs/components/button/README.md)

## Использовать в приложении

Возьмите из одной версии [правила](docs/), [иконки и изображения](resources/) и [tokens.json](tokens.json). Держите их рядом. Готовые токены можно читать без установки зависимостей. Разметку и поведение кнопки реализует приложение.

Чтобы получить переменные CSS, выполните в корне репозитория с Node.js 24 следующие команды. Файл появится рядом с папкой проекта.

```sh
npm ci
node node_modules/design-forge/web/build.js tokens.json ../tokens.css
```

Подключите CSS и [SB Sans Text](resources/fonts/). По умолчанию тема следует настройке браузера. Для ручного выбора задайте свойство `color-scheme` со значением `dark` или `light`.

```css
body {
  background: var(--ds-sys-color-surface);
  color: var(--ds-sys-color-on-surface);
  font-family: 'SB Sans Text', system-ui, sans-serif;
}

.card {
  background: var(--ds-sys-color-surface-container);
}
```

## Изменить оформление

Для сборки используется [Design Forge `c5894eb`](https://github.com/KrtNinja/design-forge/tree/c5894eb6f27ce289ce11af0040a86afa00b2cd93). Версия закреплена в [package-lock.json](package-lock.json).

1. Установите зависимости командой `npm ci`. Измените [параметры основ](foundations/), [цвет бренда](tokens/brand.json) или [токены кнопки](tokens/comp/button.json).
2. Проверьте исходники командой `npm run check`. Соберите `tokens.json` командой `npm run build`. При сборке папка `tokens/generated/` заменяется целиком.
3. [Проверьте экран](docs/README.md#проверка-на-экране) в обеих темах. Сохраните исходники, результат сборки и изменения в правилах вместе.

`npm install` и `npm ci` задают `core.hooksPath=.githooks` для этого репозитория. Перед коммитом Git [проверяет иконки SVG и актуальность `tokens.json`](.githooks/pre-commit) на копии подготовленных к коммиту файлов.

Чтобы запустить проверку вручную, выполните `npm run verify`. Эту же команду выполняет [GitHub Actions](.github/workflows/check.yml) в каждом PR.

### Сменить цвет бренда

Задайте новый цвет в [токене бренда](tokens/brand.json) и укажите его первым аргументом после `match`. Команда проверит контраст с белой подписью и при необходимости подберёт ближайшую подходящую заливку. Перенесите результат в `primary` обеих тем [палитры](foundations/colors.json) и повторите сборку.

```sh
node node_modules/design-forge/core/foundations/colors/scripts/palette.js match "#038A25" "#FFFFFF"
```

Статьи и токены кнопки взяты из базового примера по [лицензии MIT](docs/LICENSE).
