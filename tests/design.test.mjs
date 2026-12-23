import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'
import { test } from 'node:test'

const read = file => readFileSync(file, 'utf8')
function run(script, ...args) {
  execFileSync(process.execPath, [join('node_modules/design-forge', script), ...args], { stdio: 'inherit' })
}

function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  return dir
}

test('Сборка с нуля совпадает с сохранёнными JSON и CSS', t => {
  const dir = temporary(t)
  cpSync('design/foundations', join(dir, 'foundations'), { recursive: true })
  cpSync('design/tokens', join(dir, 'tokens'), {
    recursive: true,
    filter: path => resolve(path) !== resolve('design/tokens/generated')
  })
  run('core/scripts/generate.js', dir)
  run('core/scripts/assemble.js', dir)
  run('web/build.js', join(dir, 'tokens.json'), join(dir, 'tokens.css'))
  for (const file of ['tokens.json', 'tokens.css']) {
    assert.ok(readFileSync(join(dir, file)).equals(readFileSync(join('design', file))),
      'Обновите ' + file + ' командой npm run build')
  }
})

test('Все SVG проходят проверку', () => {
  const files = readdirSync('design/resources/icons').filter(file => file.endsWith('.svg'))
  assert.ok(files.length > 0)
  run('core/scripts/check.js', 'svg', ...files.map(file => join('design/resources/icons', file)))
})

test('В комплекте без ядра доступны ссылки, ресурсы и токены из статей', t => {
  const dir = temporary(t)
  for (const path of ['docs', 'resources', 'tokens.json']) {
    cpSync(join('design', path), join(dir, path), { recursive: true })
  }
  const tokens = JSON.parse(read(join(dir, 'tokens.json'))).ds
  const linked = new Set()
  for (const path of readdirSync(join(dir, 'docs'), { recursive: true })) {
    if (!path.endsWith('.md')) continue
    const file = join(dir, 'docs', path)
    const md = read(file)
    for (const [, href] of md.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(href)) continue
      const [target, anchor] = href.split('#')
      const dest = target ? resolve(dirname(file), target) : file
      assert.ok(dest.startsWith(dir + sep) && statSync(dest).isFile(), path + ' → ' + href)
      linked.add(dest)
      if (anchor) {
        const headers = [...read(dest).matchAll(/^#+ (.+)$/gm)].map(([, h]) =>
          h.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replaceAll(' ', '-'))
        assert.ok(headers.includes(anchor), path + ' → ' + href)
      }
    }
    for (const [, name] of md.matchAll(/`((?:sys|comp)\.[a-z0-9.-]+)`/g)) {
      assert.notEqual(name.split('.').reduce((value, key) => value?.[key], tokens), undefined, path + ' → ' + name)
    }
  }
  for (const file of readdirSync(join(dir, 'resources'), { recursive: true })) {
    const path = join(dir, 'resources', file)
    if (statSync(path).isFile()) assert.ok(linked.has(path), 'Нет ссылки на ' + file)
  }
})
