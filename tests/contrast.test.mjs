import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { contrast } from 'design-forge/core/foundations/colors/scripts/color-contrast.js'

const tokens = JSON.parse(readFileSync('design/tokens.json', 'utf8'), (_, value) => value?.$value ?? value)
const { color } = tokens.ds.sys
const surfaces = Object.keys(color).filter(name => name.startsWith('surface'))

// Непрозрачный фон и слой состояния в sRGB, как в спецификации кнопки.
function overlay(background, layer, percent) {
  function mix(channel, index) {
    const base = parseInt(channel, 16)
    const ink = parseInt(layer.slice(1 + index * 2, 3 + index * 2), 16)
    return Math.round(base + (ink - base) * percent / 100).toString(16).padStart(2, '0')
  }
  return '#' + background.slice(1).match(/../g).map(mix).join('')
}

for (const theme of ['light', 'dark']) {
  test('Контраст надписей кнопки с учётом состояний · ' + theme, () => {
    for (const variant of ['filled', 'tonal', 'elevated', 'outlined', 'text']) {
      const button = tokens.ds.comp.button[variant]
      for (const [name, role] of Object.entries({ default: {}, ...button.role })) {
        // Применяем роль до раскрытия ссылок на подпись, иконку и слой состояния.
        const prefix = 'ds.comp.button.' + variant + '.'
        function resolve(value) {
          if (typeof value === 'object') return value[theme]
          if (typeof value !== 'string' || !value.startsWith('{')) return value
          const path = value.slice(1, -1)
          if (path.startsWith(prefix)) {
            const keys = path.slice(prefix.length).split('.')
            const override = keys.reduce((item, key) => item?.[key], role)
            if (override !== undefined) return resolve(override)
          }
          return resolve(path.split('.').reduce((item, key) => item[key], tokens))
        }

        const ink = resolve(role['label-text']?.color ?? button['label-text'].color)
        const fill = resolve(role.container?.color ?? button.container.color)
        assert.equal(resolve(button.icon.color), ink)
        for (const surface of surfaces) {
          const base = fill === 'transparent' ? color[surface][theme] : fill
          for (const state of ['rest', 'hovered', 'pressed']) {
            const layer = button[state]?.['state-layer']
            const bg = layer ? overlay(base, resolve(layer.color), resolve(layer.opacity)) : base
            const ratio = contrast(ink, bg)
            assert.ok(ratio >= 4.5, [variant, name, surface, state, ink, bg, ratio].join(' · '))
          }
        }
      }
    }
  })
}
