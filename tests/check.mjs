import fs from 'node:fs'
import assert from 'node:assert/strict'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'

const read=path=>fs.readFileSync(path,'utf8')
const kit='dist/'
const data=JSON.parse(read(kit+'tokens.json'))
const luminance=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((v,n,i)=>v+n*[.2126,.7152,.0722][i],0)
for(const [mode,palette] of Object.entries(data.color)){
 const ratio=(a,b)=>{const x=luminance(palette[a]),y=luminance(palette[b]);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
 for(const role of ['ink','body','quiet','blue','positive','negative','caution'])for(const surface of ['paper','surface','soft']){
  assert(ratio(role,surface)>=4.5,mode+' '+role+'/'+surface)
 }
 assert(ratio('blue','on-blue')>=4.5)
 assert(ratio('edge','surface')>=3)
 console.log(mode,'text pairs passed')
}
for(const [key,value] of Object.entries(JSON.parse(read('ui/icons.json'))))assert(read(kit+'icons/'+key+'.svg').includes(value))
for(const key of Object.keys(JSON.parse(read('dist/sounds.json')))){
 const b=fs.readFileSync(kit+'sounds/'+key+'.wav')
 assert.equal(b.toString('ascii',0,4),'RIFF')
 assert.equal(b.length-44,b.readUInt32LE(40))
 assert.equal(b.readUInt32LE(24),44100)
 let max=0
 for(let n=44;n<b.length;n+=2)max=Math.max(max,Math.abs(b.readInt16LE(n)))
 assert(max>400&&max<16000)
}
console.log('Icons and audio passed')
{
 const components=await import('toe-beans-ui/examples/Controls')
 const rendered=Object.fromEntries(Object.entries(components).map(([name,Widget])=>[name,renderToStaticMarkup(React.createElement(Widget))]))
 for(const [name,html] of Object.entries(rendered))assert(html.length>0,name)
 assert.match(rendered.Meter,/<progress [^>]*aria-label="Working sets"[^>]*value="2"[^>]*max="4"/)
 assert.match(rendered.Menu,/aria-current="page"/)
 assert.match(rendered.Edit,/aria-haspopup="dialog"/)
 assert.equal(rendered.Details.match(/aria-expanded="true"/g)?.length,1)
 assert.equal(rendered.Details.match(/inert=""/g)?.length,2)
 assert.equal(rendered.Views.match(/role="tab"/g)?.length,3)
 assert.equal(rendered.Views.match(/aria-selected="true"/g)?.length,1)
 assert.match(rendered.Views,/class="tb-indicator" aria-hidden="true"/)
 assert.match(rendered.Conversation,/role="log"/)
 for(const css of [kit+'styles.css',kit+'examples.css']){
   assert.doesNotMatch(read(css),/transition\s*:\s*all\b|scale\(0\)/,css)
 }
 console.log('Rendered',Object.keys(components).length,'component examples and checked semantics and motion')
}
