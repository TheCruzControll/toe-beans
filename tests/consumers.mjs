import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { copyFoundations } from 'toe-beans-ui/static'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { build } from 'esbuild'

test('The static theme is self-contained, repeatable and opt-in for branding', t => {
  const dir = mkdtempSync(join(tmpdir(), 'tb-consumer-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const read = path => readFileSync(join(dir, path), 'utf8')
  writeFileSync(join(dir, 'index.html'), 'Local content')
  const plain = copyFoundations(dir)
  assert.ok(!plain.includes('mark.svg'))
  assert.ok(!existsSync(join(dir, 'mark.svg')))
  assert.equal(plain.filter(f => f.endsWith('-OFL.txt')).length, 3)
  const css = read('toe-beans.css')
  assert.match(css, /--tb-font-display:/)
  assert.doesNotMatch(css, /\.tb-btn|https?:|@import/)
  const urls = [...css.matchAll(/url\(([^)]+)\)/g)]
  assert.equal(urls.length, 3)
  for (const [,file] of urls) assert.ok(existsSync(join(dir,file)))
  for (let i=0; i<2; i++) {
    const files = copyFoundations(dir,{brand:true})
    assert.equal(files.length,14)
    assert.equal(read('index.html'),'Local content')
    assert.equal(read('toe-beans.css'),css)
    assert.match(read('mark.svg'), /Toe Beans/)
  }
})

test('The four demos render through the package exports', async () => {
  for (const name of ['AskYuzu', 'Workspace', 'Questions', 'Lift']) {
    const {default: Demo} = await import('toe-beans-ui/examples/'+name)
    assert.ok(renderToStaticMarkup(createElement(Demo)).includes('tb-card'),name)
  }
})

test('A browser app can consume the styles and components as installed', async () => {
  const result = await build({
    stdin:{resolveDir:process.cwd(),contents:`
      import 'toe-beans-ui/styles.css'
      import 'toe-beans-ui/examples.css'
      import 'toe-beans-ui/shadcn.css'
      export {Button, Tabs, Dialog} from 'toe-beans-ui'
      export {default as Chat} from 'toe-beans-ui/examples/AskYuzu'
    `},
    bundle:true, write:false, outdir:'out',format:'esm',platform:'browser',
    loader:{'.svg':'file','.woff':'file','.ttf':'file','.png':'file'}
  })
  assert.ok(result.outputFiles.some(f => f.path.endsWith('.css')))
})
