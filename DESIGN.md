---
version: alpha
name: Дизайн-система
description: Светлая и тёмная темы для веб-интерфейсов с таблицами, списками и формами.
---

# Дизайн-система

## Overview

В таблицах, списках и формах выделяйте данные и главное действие. Разделяйте группы отступами и тоном поверхности. На экране со списком документов зелёная кнопка «Добавить» выделяется на фоне нейтральной карточки. Выбор фильтра виден по заливке и подчёркиванию, статус документа — по тексту и цвету.

Здесь собраны основные значения для макета. В приложении используйте [`@tokens.json`](tokens.json), [правила](docs/README.md) и [ресурсы](resources/) одной версии. При расхождениях берите значения из токенов, поведение — из спецификации компонента.

При [чтении токенов](docs/tokens/README.md) начните с ключа `ds`. Фон страницы в светлой теме задан в `ds.sys.color.surface.$value.light`. В собранном CSS используйте `var(--ds-sys-color-surface)` для обеих тем.

## Colors

По умолчанию следуйте теме браузера. Для ручного выбора задайте `color-scheme: light` или `color-scheme: dark`. В YAML цвета вне групп `light` и `dark` общие для обеих тем. Берите [цвета](docs/foundations/colors/color-roles.md) фона и содержимого из одной темы.

| Элемент | Фон | Текст и иконки |
| --- | --- | --- |
| Страница | `surface` | `on-surface` |
| Карточка или панель | `surface-container` | `on-surface` |
| Менее заметная область | `surface-container-low` | `on-surface` |
| Более заметная область | `surface-container-high` | `on-surface` |
| Главное действие | `primary` | `on-primary` |
| Выбранный фильтр | `secondary-container` | `on-secondary-container` |
| Метка «Новый» | `tertiary-container` | `on-tertiary-container` |
| Успех | `success` | `on-success` |
| Предупреждение | `warning` | `on-warning` |
| Уведомление о событии | `info` | `on-info` |
| Ошибка | `error` | `on-error` |

На нейтральных поверхностях используйте `on-surface-variant` для пояснений, `caption` для дат и подписей, `link` с подчёркиванием для ссылок. Для значимой границы поля возьмите `outline`, для декоративного разделителя строк — `outline-variant`.

```yaml
colors:
  primary: "#038A25"
  on-primary: "#FFFFFF"
  light:
    surface: "#F2F3F6"
    surface-container: "#FFFFFF"
    surface-container-low: "#F9F9FC"
    surface-container-high: "#E2E2E5"
    on-surface: "#262626"
    on-surface-variant: "#4D4D4D"
    caption: "#5E5E5E"
    link: "#1E405A"
    outline: "#737373"
    outline-variant: "#EBEBEB"
    focus: "#737373"
    secondary-container: "#DFE0FF"
    on-secondary-container: "#303D98"
    tertiary-container: "#BCEBF0"
    on-tertiary-container: "#1F4D52"
    success: "#00855C"
    on-success: "#FFFFFF"
    warning: "#C15800"
    on-warning: "#FFFFFF"
    info: "#0274E8"
    on-info: "#FFFFFF"
    error: "#E42B21"
    on-error: "#FFFFFF"
    error-container: "#FFDAD4"
    on-error-container: "#7D2B21"
  dark:
    surface: "#131618"
    surface-container: "#262C31"
    surface-container-low: "#1B2025"
    surface-container-high: "#30353A"
    on-surface: "#F2F2F2"
    on-surface-variant: "#BFC5CA"
    caption: "#AFB7BF"
    link: "#4DC0FF"
    outline: "#BFC5CA"
    outline-variant: "#3A424A"
    focus: "#10BF6A"
    secondary-container: "#303D98"
    on-secondary-container: "#DFE0FF"
    tertiary-container: "#1F4D52"
    on-tertiary-container: "#BCEBF0"
    success: "#00855C"
    on-success: "#FFFFFF"
    warning: "#C15800"
    on-warning: "#FFFFFF"
    info: "#0274E8"
    on-info: "#FFFFFF"
    error: "#E42B21"
    on-error: "#FFFFFF"
    error-container: "#7D2B21"
    on-error-container: "#FFDAD4"
```

## Typography

Подключите [SB Sans Text](resources/fonts/README.md) из ресурсов приложения с начертаниями 400, 500 и 700. Запасные шрифты — `system-ui, sans-serif`. Размеры ниже даны при базовом кегле 16 px. В CSS используйте относительные единицы, чтобы кегль, высота строки и межбуквенный интервал масштабировались вместе.

- Для заголовка рабочей страницы возьмите `title-large`, для заголовка раздела — `title-medium`.
- Для основного текста используйте `body-large`, для ячеек и дат — `body-medium`, для второстепенной подписи — `body-small`.
- Для короткой метки подойдёт `label-small`. Для выделения текста возьмите вариант `emphasized` того же [стиля](docs/foundations/typography/README.md).

```yaml
typography:
  title-large: { fontFamily: "SB Sans Text", fontSize: 22px, lineHeight: 28px, fontWeight: 400, letterSpacing: 0px }
  title-medium: { fontFamily: "SB Sans Text", fontSize: 16px, lineHeight: 24px, fontWeight: 500, letterSpacing: 0.15px }
  body-large: { fontFamily: "SB Sans Text", fontSize: 16px, lineHeight: 24px, fontWeight: 400, letterSpacing: 0.5px }
  body-medium: { fontFamily: "SB Sans Text", fontSize: 14px, lineHeight: 20px, fontWeight: 400, letterSpacing: 0.25px }
  body-small: { fontFamily: "SB Sans Text", fontSize: 12px, lineHeight: 16px, fontWeight: 400, letterSpacing: 0.4px }
  label-large: { fontFamily: "SB Sans Text", fontSize: 14px, lineHeight: 20px, fontWeight: 500, letterSpacing: 0.1px }
  label-small: { fontFamily: "SB Sans Text", fontSize: 11px, lineHeight: 16px, fontWeight: 500, letterSpacing: 0.5px }
```

## Layout

В таблице начните с компактных [отступов](docs/foundations/spacing/README.md), в форме — с обычных. Выбирайте плотность независимо от ширины экрана. Базовый шаг `space100` равен 8 px. Внутри группы оставляйте меньше места, чем между группами.

**Пример списка документов.** На широком экране поставьте название и дату в один ряд. На узком перенесите дату под название, сохраните рядом статус. Если название занимает несколько строк, увеличьте высоту записи. Между соседними записями достаточно одного разделителя.

```yaml
spacing:
  space0: 0px
  space25: 2px
  space50: 4px
  space75: 6px
  space100: 8px
  space125: 10px
  space150: 12px
  space175: 14px
  space200: 16px
  space250: 20px
  space300: 24px
  space400: 32px
  space450: 36px
  space500: 40px
  space600: 48px
  space700: 56px
  space800: 64px
  space900: 72px
```

Берите SVG из [набора иконок](resources/icons/). Встроенный одноцветный SVG наследует цвет через `currentColor`. Совмещайте центр иконки с серединой первой строки. Для даты в `body-medium` подойдут [часы](resources/icons/access-time.svg) 16 × 16 px с промежутком `space100`. При увеличении текста масштабируйте иконку вместе со строкой, оставляйте промежуток прежним.

## Elevation & Depth

Таблица и обычная панель лежат на уровне 0 без тени. Для приподнятой карточки используйте уровень 1, для меню — 2, для модального окна — 3. Уровни 4 и 5 нужны только при перетаскивании.

Если край поверхности теряется, примените оба слоя [тени](docs/foundations/elevation/README.md) нужного уровня, например `sys.shadow.level2` для меню. Ниже приведены значения `box-shadow` для макета.

| Уровень | Тень |
| --- | --- |
| 1 | `0 1px 2px rgb(0 0 0 / 30%), 0 1px 3px 1px rgb(0 0 0 / 15%)` |
| 2 | `0 1px 2px rgb(0 0 0 / 30%), 0 2px 6px 2px rgb(0 0 0 / 15%)` |
| 3 | `0 1px 3px rgb(0 0 0 / 30%), 0 4px 8px 3px rgb(0 0 0 / 15%)` |

Когда модальное окно блокирует страницу, затемните фон под ним чёрным слоем `scrim` с непрозрачностью 32 %. Само окно оставьте непрозрачным.

## Shapes

Для метки начните с `small`, для поля — с `medium`, для внешнего контура панели — с `large`. У группы без зазоров скругляйте только внешние углы. Для четырёх одинаковых углов ограничьте радиус половиной меньшей стороны. При [полном скруглении](docs/foundations/shape/README.md) `full` сразу берите этот предел.

```yaml
rounded: { none: 0px, small: 4px, medium: 8px, large: 16px }
```

## Motion & Micro-interaction

При нажатии и отпускании кнопки плавно меняйте только радиус. При `prefers-reduced-motion: reduce` меняйте его сразу.

```yaml
motion:
  button-shape: { duration: 100ms, timingFunction: ease-out }
```

## Voice & Content Strategy

Подпись кнопки называет действие, например «Добавить» или «Сохранить». Результат покажите отдельно, например «Готово» или «Ошибка загрузки». В сообщении об ошибке объясните причину и подскажите, что делать дальше. Для такого пояснения используйте `error-container` и `on-error-container`.

## Components

### Кнопка

По умолчанию используйте **Filled размера S** без иконки. Ширину определяет содержимое. Кнопка выполняет действие один раз за активацию. Выбор, процент выполнения и результат показывайте отдельно. Подробные правила и проверки — в [спецификации кнопки](docs/components/button/README.md), значения — в `ds.comp.button`.

| Оформление | Когда использовать | Фон | Подпись и иконка |
| --- | --- | --- | --- |
| Filled | Главное действие | `primary` | `on-primary` |
| Tonal | Действие с меньшим акцентом | `secondary-container` | `on-secondary-container` |
| Elevated | Неоднородная поверхность | `surface-container-low` с тенью | `on-surface` |
| Outlined | Дополнительное действие с рамкой | Прозрачный, рамка `outline` | `on-surface` |
| Text | Минимальный акцент | Прозрачный | `on-surface` |

Размеры указаны в px при масштабе 100 %. Отступы измеряйте от внешнего края с каждой стороны. У Outlined вычтите из них 1 px рамки.

| Размер | Мин. высота | По бокам | Сверху и снизу | Подпись | Иконка | Зазор | Радиус в покое → при нажатии |
| --- | ---: | ---: | ---: | --- | ---: | ---: | ---: |
| XS · `xsmall` | 32 | 12 | 6 | `label-large` | 20 | 4 | 8 → 4 |
| S · `small` | 40 | 16 | 10 | `label-large` | 20 | 8 | 8 → 4 |
| M · `medium` | 56 | 24 | 16 | `title-medium` | 24 | 8 | 16 → 8 |

Центрируйте содержимое. Подпись обязательна и видна во всех состояниях, кроме загрузки. Перед ней или после неё допустима одна иконка размером с высоту строки. Без иконки уберите зазор. При переносе подписи кнопка растёт по высоте. Для кнопки на всю ширину заполните доступную область.

- **Цвет.** При явном выборе роли замените только поля из `role` своего оформления. Заново определите зависимые цвета. Сохраните рамку и тень.
- **Наведение и нажатие.** Накладывайте слой в sRGB только на фон. У Filled слой чёрный, у остальных — цвета подписи. При наведении непрозрачность слоя равна 8 %, при нажатии — 12 %. Слои не складываются.
- **Тень.** В покое, при наведении и нажатии используйте уровни 0 → 1 → 0 для Filled и Tonal, 1 → 2 → 1 для Elevated. У Outlined и Text тени нет.
- **Фокус.** Для `:focus-visible` добавьте внешний контур `focus` толщиной 2 px с зазором 2 px. Он повторяет форму кнопки и остаётся видимым при наведении и нажатии.
- **Загрузка.** Заблокируйте повторный запуск. Скройте подпись и иконку, сохранив их место и доступное имя кнопки. Оставьте оформление как в покое. В центре кнопки покажите вращающийся круговой индикатор. Его диаметр и цвет возьмите у иконки этого размера и оформления. При ограничении движения остановите вращение. После завершения или ошибки верните содержимое кнопки.
- **Недоступность.** `disabled` отменяет роль, тень и остальные состояния. Используйте `on-surface` с непрозрачностью 38 % для подписи и иконки, 12 % для заливки или рамки. У Outlined и Text фон остаётся прозрачным.

## Do's and Don'ts

- Подчеркните подпись выбранного фильтра и передайте состояние выбора вспомогательным технологиям. Смысл статуса должен быть понятен без цвета.
- Используйте `<button type="button">` для команды и `<button type="submit">` для отправки формы. Скройте декоративную иконку от программы чтения с экрана. Проверьте Tab, Enter и пробел.
- Проверяйте [область нажатия](docs/foundations/icons/README.md#доступность) отдельно от рисунка иконки. Ориентир для веба — от 24 × 24 px с учётом исключений WCAG 2.2.
- Проверьте обе темы на широком и узком экранах. Увеличьте текст до 200 %. Не обрезайте подписи и не скрывайте действия.
- Измерьте [контраст](docs/foundations/colors/README.md#контраст) на фактическом фоне с учётом состояний. Минимум для обычного текста — 4,5:1, для крупного текста, значимых границ, иконок и фокуса — 3:1. Проверяйте до округления.
