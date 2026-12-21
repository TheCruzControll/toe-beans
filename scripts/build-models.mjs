import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {png, integer} from './png.mjs'
import {textureStudy} from './texture-studies.mjs'
import {library, sources} from '../models/library.mjs'

const style = JSON.parse(readFileSync('models/style.json', 'utf8'))
const {width: stride} = style.texture
const {webglChannelSteps: steps, webglBlackFloor: floor} = style.light
const {centerY, unitsPerFrame} = style.projection
const {minis, portraits, accessories} = runInNewContext(
  Object.values(sources()).join('\n') + '\n;({minis,portraits,accessories})', {atob})

// The web renderer shades each face separately, sometimes above 1.0.
// A normalized glTF vertex color would clip those highlights. Repack each
// painted patch with its own light baked in and a gutter for linear sampling.
function atlas({geo, texture}) {
  const w = 512
  const patches = geo.map(({uv, light}) => {
    const u = uv.map(p => p[0]), v = uv.map(p => p[1])
    const x = Math.floor(Math.min(...u))-1, y = Math.floor(Math.min(...v))-1
    return {x, y, width: Math.floor(Math.max(...u))+2-x, height: Math.floor(Math.max(...v))+2-y, light}
  })
  let column = 0, row = 0, h = 0
  for (const p of [...patches].sort((a,b) => b.height - a.height)) {
    if (column + p.width > w) { column = 0; row = h }
    p.left = column
    p.top = row
    h = Math.max(h, row + p.height)
    column += p.width
  }
  const pixels = Buffer.alloc(h*(3*w+1))
  const clip = (x,n) => Math.max(0, Math.min(x, n-1))
  for (const p of patches) {
    for (let j=0; j<p.height; j++) for (let i=0; i<p.width; i++) {
      const y = clip(p.y+j, texture.length/(3*stride))
      const from = 3*(y*stride + clip(p.x+i,stride))
      const to = (p.top+j)*(3*w+1) + 1 + 3*(p.left+i)
      for (let c=0; c<3; c++) {
        const level = Math.round(texture[from+c]*p.light*steps/255)/steps
        pixels[to+c] = Math.round(255*Math.min(1, Math.max(floor, level)))
      }
    }
  }
  return {
    image: png(w,h,pixels),
    uv(face,[u,v]) {
      const p = patches[face]
      return [(p.left+u-p.x)/w, (p.top+v-p.y)/h]
    }
  }
}

// Part boundaries match the runtime's rig. Keep separate objects selectable
// in Blender without claiming that glTF stores the procedural animation.
function parts(id, model) {
  const count = model.geo.length
  switch (id) {
    case 'loCats': return [['Yuzu',0,528], ['Boh Boh',528,count]]
    case 'loBust': return [['Jacket',0,368], ['Head',368,count]]
    case 'github': return [['Keyboard',0,1972], ['Display',1972,count]]
    case 'contact': return [['Back',0,126], ['Letter',126,280], ['Pocket',280,446], ['Flap',446,1075], ['Front',1075,count]]
    case 'boris': return [0,1,2].map(n => ['Card ' + (n+1), ...model.groups['card'+n]])
    default: return [[library[id][0],0,count]]
  }
}

function glb(id, model) {
  const paint = atlas(model)
  const json = {
    asset: {version:'2.0', generator:'Toe Beans', copyright:library[id][1]==='project' ?
      'Model by Niko Cruz. League of Legends card artwork belongs to Riot Games.' :
      'Niko Cruz. Third-party marks belong to their respective owners.'},
    scene:0, scenes:[{name:library[id][0],nodes:[]}], nodes:[], meshes:[],
    extensionsUsed:['KHR_materials_unlit'],
    materials:[{name:'Paint',doubleSided:true,extensions:{KHR_materials_unlit:{}},
      pbrMetallicRoughness:{baseColorTexture:{index:0}, metallicFactor:0,roughnessFactor:1}}],
    textures:[{sampler:0,source:0}],
    samplers:[{magFilter:9729,minFilter:9729,wrapS:33071,wrapT:33071}],
    accessors:[], bufferViews:[]
  }
  const bytes = []
  let offset = 0
  function store(buffer, target) {
    const view = {buffer:0, byteOffset:offset, byteLength:buffer.length}
    if (target) view.target = target
    const pad = (4-buffer.length%4)%4
    bytes.push(buffer, Buffer.alloc(pad))
    offset += buffer.length+pad
    return json.bufferViews.push(view)-1
  }
  function floats(array, n) {
    const buffer = Buffer.alloc(array.length*4)
    array.forEach((v,i) => buffer.writeFloatLE(v, i*4))
    const attr = {bufferView:store(buffer,34962), componentType:5126, count:array.length/n, type:'VEC'+n}
    if (n===3) {
      const axes = [0,1,2].map(i => array.filter((_,j)=>j%3===i))
      attr.min = axes.map(a => Math.min(...a))
      attr.max = axes.map(a => Math.max(...a))
    }
    return json.accessors.push(attr)-1
  }
  for (const [name, start, end] of parts(id,model)) {
    const xyz = [], uv = []
    for (let f=start; f<end; f++) {
      const face = model.geo[f]
      face.pos.forEach(([x,y,z], i) => {
        // Convert screen Y-down and forward -Z into glTF +Y up and +Z front.
        xyz.push(x/unitsPerFrame, (centerY-y)/unitsPerFrame, -z/unitsPerFrame)
        uv.push(...paint.uv(f,face.uv[i]))
      })
    }
    const attributes = {POSITION:floats(xyz,3), TEXCOORD_0:floats(uv,2)}
    const mesh = json.meshes.push({name,primitives:[{attributes, material:0}]})-1
    json.scenes[0].nodes.push(json.nodes.push({name,mesh})-1)
  }
  json.images = [{bufferView:store(paint.image),mimeType:'image/png'}]
  json.buffers = [{byteLength:offset}]
  const manifest = Buffer.from(JSON.stringify(json))
  const padded = Buffer.concat([manifest,Buffer.alloc((4-manifest.length%4)%4,32)])
  return Buffer.concat([Buffer.from('glTF'),integer(2,true),integer(28+padded.length+offset,true),
    integer(padded.length,true),Buffer.from('JSON'),padded,integer(offset,true),Buffer.from('BIN\0'),...bytes])
}

mkdirSync('dist/models',{recursive:true})
const catalog = {}
for (const [id,[name,scope,description]] of Object.entries(library)) {
  const m = id === 'me' ? portraits.figure() : accessories.has(id) ? accessories.get(id) : minis.get(id)
  writeFileSync('dist/models/'+id+'.glb', glb(id,m))
  textureStudy(id, m)
  catalog[id] = {name,scope,description, triangles:m.geo.length, texture:[stride,m.texture.length/(3*stride)],
    yaw:m.yaw, pitch:m.pitch, file:id+'.glb', poster:id+'.png', animated:id!=='me',
    parts:parts(id,m).map(p=>p[0])}
}
writeFileSync('dist/models/catalog.json',JSON.stringify(catalog,null,2)+'\n')
