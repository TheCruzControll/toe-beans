// A Node-only export for static sites. No import of the React entry point.
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

const get = path => readFileSync(new URL(path, import.meta.url))
const fonts = ['Lora_400Regular.ttf', 'SansDM.woff', 'Mono.woff', 'Lora-OFL.txt', 'DM-Sans-OFL.txt', 'DM-Mono-OFL.txt']
const identity = ['mark.svg', 'apple-touch-icon.png', 'favicon.ico', 'favicon.svg', 'favicon-16.png', 'favicon-32.png', 'favicon-48.png']

/** Copy a small self-contained theme next to a site's own stylesheet. */
export function copyFoundations(directory, {brand = false} = {}) {
  if (!directory || typeof directory !== 'string') throw new TypeError('Choose an output directory')
  const files = new Map()
  const css = get('./dist/foundations.css').toString().replaceAll('../assets/fonts/', './')
  files.set('toe-beans.css', css)
  for (const file of fonts) files.set(file, get('./assets/fonts/' + file))
  if (brand) for (const file of identity) files.set(file, get('./assets/identity/' + file))
  mkdirSync(directory, {recursive:true})
  for (const [file, data] of files) writeFileSync(resolve(directory, file), data)
  return [...files.keys()]
}

export {copyModels, copyAnimatedModels, copyPortfolioModels} from './models/library.mjs'
