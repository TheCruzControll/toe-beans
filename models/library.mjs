// Build-time data only. The React and CSS entry points never import this module.
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

export const library = {
  loCats:  ['Yuzu and Boh Boh', 'portrait', 'Yuzu washes a paw. Boh Boh yawns.'],
  loBust:  ['Niko in denim', 'portrait', 'Look, nod and wink.'],
  me:      ['Niko standing', 'portrait', 'Full figure for the detail view.'],
  contact: ['Airmail', 'object', 'Open the flap and lift the letter.'],
  lift:    ['Dumbbell', 'object', 'Lift from the handle and lower under control.'],
  github:  ['GitHub laptop', 'brand', 'Wake the screen and light the grid.'],
  postman: ['Postman', 'brand', 'Flip and catch a highlight.'],
  meta:    ['Meta', 'brand', 'Ease into a traveling highlight.'],
  blend:   ['Blend', 'brand', 'Turn the intact mark.'],
  sfsu:    ['San Francisco State', 'brand', 'Sweep light across the lettering.'],
  boris:   ['Boris', 'project', 'Fan the three cards. Card art belongs to Riot Games.']
}
const read = path => readFileSync(new URL(path, import.meta.url))
const text = path => read(path).toString()
const base64 = file => read('data/' + file).toString('base64')
// Stable order keeps the portfolio output byte-identical across migrations.
const all = ['loCats', 'loBust', 'me', 'github', 'contact', 'postman', 'meta', 'blend', 'sfsu', 'lift', 'boris']
const tiles = all.filter(id => id !== 'me')
function select(ids, allowed) {
  if (!Array.isArray(ids) || !ids.length) throw new TypeError('Choose at least one model ID')
  for (const id of ids) {
    if (!allowed.includes(id)) throw new RangeError('Unknown model ID: ' + id)
  }
  return [...new Set(ids)]
}

// Preserve the existing script boundaries and lazy decoding on the portfolio.
// The smaller module for other sites omits unrelated meshes and texture sheets.
export function sources(ids = all) {
  const actors = {}, objects = {}
  for (const id of select(ids, all)) {
    if (id === 'me') continue
    const group = library[id][1] === 'portrait' ? actors : objects
    group[id] = JSON.parse(text('data/' + id + '.json'))
  }
  const modelSource = text('runtime/models.js')
    .replace('__PORTRAITS__', JSON.stringify(actors))
    .replace('__PORTRAIT_RGB__', Object.keys(actors).length ? base64('portraits.rgb') : '')
    .replace('__FIGURE_RGB__', ids.includes('me') ? base64('me.rgb') : '')
    .replace('__FIGURE_MESH__', ids.includes('me') ? base64('me.bin') : '')
  return {
    'models.js': modelSource,
    'trinkets.js': text('runtime/trinkets.js').replace('__OBJECTS__', JSON.stringify(objects)),
    'motion.js': text('runtime/motion.js') + '\n',
    'stage.js': text('runtime/stage.js') + '\n'
  }
}

function write(directory, files) {
  if (typeof directory !== 'string' || !directory) throw new TypeError('Choose an output directory')
  const names = Object.keys(files)
  for (const name of names) {
    const path = resolve(directory, name)
    mkdirSync(resolve(path, '..'), {recursive: true})
    writeFileSync(path, files[name])
  }
  return names
}
const poster = id => read('../assets/objects/' + id + '.png')

/** Portable, self-contained glTF files and their fallback posters. */
export function copyModels(directory, ids) {
  const files = {}
  for (const id of select(ids, all)) {
    files[id + '.glb'] = read('../dist/models/' + id + '.glb')
    files[id + '.png'] = poster(id)
  }
  return write(directory, files)
}

/** A standalone, scoped browser module. One isolated set of joints per mount. */
export function copyAnimatedModels(directory, ids) {
  const keys = select(ids, tiles)
  const scripts = sources(keys)
  const code = [
    'const ids = ' + JSON.stringify(keys),
    'function createMotion() {',
    scripts['models.js'], scripts['trinkets.js'], scripts['motion.js'],
    'return motion', '}',
    scripts['stage.js'], text('runtime/mount.js')
  ].join('\n')
  const files = {'toe-beans-models.mjs': code}
  for (const id of keys) files[id + '.png'] = poster(id)
  return write(directory, files)
}

/** The existing static shelf owns its layout, input handling and video fallbacks. */
export function copyPortfolioModels(directory) {
  const files = sources()
  for (const id of [...all, 'up', 'down']) files['posters/' + id + '.png'] = poster(id)
  return write(directory, files)
}
