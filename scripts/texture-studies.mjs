// Render windows into the actual meshes at large scale. No postprocessing.
import {writeFileSync} from 'node:fs'
import {png} from './png.mjs'

export function textureStudy(id, model) {
  // Center in the original 984-unit orthographic view, plus magnification.
  const windows = {loBust:[0,752,1.20], loCats:[-174,300,1.07], contact:[-34,531,1.22]}
  if (!(id in windows)) return
  const [cx,cy,zoom] = windows[id]
  const w=480, h=340, side=1000, k=side*.932*zoom/984
  const rgba = model.draw(side, side, model.yaw, zoom, model.pitch, -(cy-501)*k/side)
  const rows = Buffer.alloc(h*(w*3+1))
  for (let y=0; y<h; y++) for(let x=0; x<w; x++) {
    const offset = 4*((y+(side-h)/2)*side + x+(side-w)/2+Math.round(cx*k))
    const j = y*(w*3+1)+1+3*x
    const rgb = rgba[offset+3] ? rgba.subarray(offset,offset+3) : [252,252,250]
    rows.set(rgb,j)
  }
  writeFileSync('dist/models/'+id+'-detail.png',png(w,h,rows))
}
