import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync, rmSync, readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {runInNewContext} from 'node:vm'
import {validateBytes} from 'gltf-validator'
import {copyAnimatedModels, copyModels, copyPortfolioModels} from 'toe-beans-ui/static'
import {library, sources} from '../models/library.mjs'

const read = path => readFileSync(path)
const shared = path => read(new URL(import.meta.resolve('toe-beans-ui/'+path)))
const catalog = JSON.parse(shared('models/catalog.json'))
const style = JSON.parse(shared('models/style.json'))
const folder = t => {
  const path = mkdtempSync(join(tmpdir(),'tb-test-'))
  t.after(()=>rmSync(path,{recursive:true,force:true}))
  return path
}

test('Every named GLB validates and includes all original faces and its unlit paint', async () => {
  assert.deepEqual(Object.keys(catalog), Object.keys(library))
  for (const [id,item] of Object.entries(catalog)) {
    const bytes=shared('models/'+item.file)
    const report=await validateBytes(bytes)
    assert.equal(report.issues.numErrors + report.issues.numWarnings,0,id+JSON.stringify(report.issues.messages))
    const info=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)))
    assert.equal(info.images[0].mimeType,'image/png')
    assert.ok(Number.isInteger(info.images[0].bufferView))
    assert.ok(info.materials[0].extensions.KHR_materials_unlit)
    assert.deepEqual(info.nodes.map(n=>n.name),item.parts)
    const sum = info.meshes.reduce((n,m)=>n+info.accessors[m.primitives[0].attributes.POSITION].count/3,0)
    assert.equal(sum,item.triangles,id)
    assert.equal(item.texture[0],style.texture.width)
    assert.equal(shared('objects/'+item.poster).toString('ascii',1,4),'PNG')
  }
})

test('The same scripts render all ten animated tiles in software, including an active pose', t=>{
  const dir=folder(t)
  const files=copyPortfolioModels(dir)
  const code=files.filter(n=>n.endsWith('.js')).map(n=>read(join(dir,n))).join('\n')
  assert.equal(files.filter(n=>n.endsWith('.png')).length,13)
  const {motion}=runInNewContext(code+'\n;({motion})',{atob})
  for(const [id,item] of Object.entries(catalog)){
    if(!item.animated)continue
    const tile={k:id,force:0,zoom:0,tx:0,ty:0,lookX:0,lookY:0,held:0,active:0}
    const render=()=>Buffer.from(tile.model.draw(128,128,tile.yaw,tile.scale,tile.pitch,tile.dy))
    motion.animate(tile,'','',0,0,0)
    const rest=render()
    assert.ok(rest.some((v,i)=>i%4===3 && v>0),id)
    tile.held=2500
    for(let i=1;i<=20;i++) motion.animate(tile,id,id,i*32,i*.032,32)
    assert.notDeepEqual(render(),rest,id)
  }
})

test('Opt-in exports accept only catalog IDs and leave unrelated models out of the module', async t=>{
  const dir=folder(t)
  assert.deepEqual(copyModels(dir,['loCats','loCats']),['loCats.glb','loCats.png'])
  assert.throws(()=>copyModels(dir,['../something']),RangeError)
  assert.throws(()=>copyAnimatedModels(dir,['me']),RangeError)
  const names=copyAnimatedModels(dir,['lift'])
  assert.deepEqual(names,['toe-beans-models.mjs','lift.png'])
  const file=join(dir,names[0])
  const module=await import(pathToFileURL(file))
  assert.equal(typeof module.mountModel,'function')
  assert.throws(()=>module.mountModel({},'loCats'),RangeError)
  const code=read(file).toString()
  assert.ok(!code.includes(JSON.parse(read('models/data/boris.json'))[5]))
  assert.ok(!code.includes(read('models/data/portraits.rgb').toString('base64')))
  assert.ok(code.length<100000)
  assert.doesNotMatch(read('dist/ui/index.js').toString(),/motion\.animate|createMotion|\.glb/)
})

test('Style settings describe the rendering code used in the portfolio',()=>{
  const stage=sources()['stage.js']
  assert.ok(stage.includes('rgb*'+style.light.webglChannelSteps))
  assert.ok(stage.includes(String(style.light.webglBlackFloor)))
  assert.ok(stage.includes('1.0/'+style.texture.width+'.0'))
  for (const [target,key] of [['MIN_FILTER','minFilter'],['MAG_FILTER','magFilter'],['WRAP_S','wrap'],['WRAP_T','wrap']]) {
    assert.ok(stage.includes('gl.TEXTURE_'+target+',gl.'+style.texture[key]))
  }
})
