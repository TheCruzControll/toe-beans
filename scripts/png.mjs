import {crc32, deflateSync} from 'node:zlib'

export function integer(value, little = false) {
  const b = Buffer.alloc(4)
  if (little) b.writeUInt32LE(value)
  else b.writeUInt32BE(value)
  return b
}

export function png(w, h, rows) {
  function chunk(type, data) {
    const bytes = Buffer.concat([Buffer.from(type), data])
    return Buffer.concat([integer(data.length), bytes, integer(crc32(bytes))])
  }
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([integer(w), integer(h), Buffer.from([8,2,0,0,0])])),
    chunk('IDAT', deflateSync(rows)), chunk('IEND', Buffer.alloc(0))
  ])
}
