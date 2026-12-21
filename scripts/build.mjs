import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8')
fs.rmSync('dist',{recursive:true,force:true})
for(const dir of ['icons','sounds','identity']) fs.mkdirSync('dist/'+dir,{recursive:true})
await import('./assets.mjs')

const kitCSS=read('ui/components.css').replaceAll('url(./fonts/', 'url(../assets/fonts/')
const fonts=kitCSS.match(/^@font-face[^\n]+/gm)
if(fonts?.length!==3) throw new Error('Expected all three font faces')
const tokens=read('dist/tokens.css')
fs.writeFileSync('dist/foundations.css',fonts.join('\n')+'\n'+tokens)
fs.writeFileSync('dist/styles.css',tokens+'\n'+kitCSS)
fs.writeFileSync('dist/examples.css',read('ui/examples.css')
  .replaceAll('url(./objects/','url(../assets/objects/')
  .replaceAll('url(./identity/','url(../assets/identity/'))
fs.copyFileSync('ui/shadcn.css','dist/shadcn.css')

// Keep both React and Radix external to share the host application's instances.
await build({entryPoints:['ui/index.tsx',...fs.readdirSync('examples').filter(n=>n.endsWith('.tsx')).map(n=>'examples/'+n)],
  bundle:true,packages:'external',external:['toe-beans-ui'],target:'es2022',format:'esm',outbase:'.',outdir:'dist',jsx:'automatic'})
execFileSync(process.execPath,['node_modules/typescript/bin/tsc','--project','tsconfig.json'],{stdio:'inherit'})
const decl='dist/ui/index.d.ts'
const keys=Object.keys(JSON.parse(read('ui/icons.json')))
const dts=read(decl).replace(/import paths from ['"]\.\/icons.json['"];/,
  'declare const paths: Record<'+keys.map(k=>JSON.stringify(k)).join(' | ')+',string>;')
if(dts.includes('./icons.json')) throw new Error('Missing icon declarations')
fs.writeFileSync(decl,dts)
await import('./build-models.mjs')
