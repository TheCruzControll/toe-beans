// The generated module supplies ids, createMotion() and surface().
// The canvas is decorative inside a labeled control, or has its own accessible name.
// A remount can reuse the WebGL program and context handlers on this canvas.
const surfaces = new WeakMap()
export function mountModel(canvas, id) {
  if (!ids.includes(id)) throw new RangeError('This build does not include ' + id)
  const motion = createMotion()
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const on = (target, event, fn) => target.addEventListener(event, fn, {signal: events.signal})
  const tile = {k:id, tx:0, ty:0, lookX:0, lookY:0, active:0, held:0, force:0, zoom:0}
  let visible = false, hovered = false, focused = false, frame = 0, last = 0, elapsed = 0
  let state = surfaces.get(canvas)
  if (!state) {
    state = {}
    state.gpu = surface(canvas, () => state.update?.())
    surfaces.set(canvas, state)
  }
  state.dispose?.()
  const gpu = state.gpu
  const cpu = !gpu && canvas.getContext('2d')
  if (!gpu && !cpu) throw new Error('A WebGL or 2D canvas is required')

  function paint(now) {
    frame = 0
    const size = Math.min(canvas.clientWidth, canvas.clientHeight)
    if (!size || !visible || document.hidden || events.signal.aborted) return
    const dt = last ? Math.min(64, now - last) : 0
    elapsed += dt
    last = now
    const active = !reduce.matches && (hovered || focused)
    const selected = active ? id : ''
    if (active && !tile.held) tile.active = elapsed
    tile.held = active ? Infinity : 0
    motion.animate(tile, selected, selected, elapsed, elapsed / 1000, dt)
    const {model, yaw, pitch, dx, dy, scale, dynamic} = tile
    // Keep the open letter and the outer cards inside the canvas.
    const fit = id === 'contact' || id === 'boris' ? .83 : .93
    if (gpu) {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (gpu.begin(w, h)) gpu.draw(model, w/2 + dx*size, h/2 + dy*size, size*fit*scale, yaw, pitch, dynamic)
    } else {
      const ratio = Math.min(devicePixelRatio || 1, 384/size)
      const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio)
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      const n = Math.min(w,h)
      const pixels = model.draw(w, h, yaw, fit*scale*n/h, pitch, dy*n/h)
      cpu.clearRect(0, 0, w, h)
      cpu.putImageData(new ImageData(pixels, w, h), Math.round(dx*n), 0)
    }
    if (!reduce.matches) frame = requestAnimationFrame(paint)
  }
  function update() {
    cancelAnimationFrame(frame)
    last = 0
    if (visible && !document.hidden && !events.signal.aborted) frame = requestAnimationFrame(paint)
  }
  on(canvas, 'pointerenter', () => { hovered = true })
  on(canvas, 'pointerleave', () => { hovered = false })
  on(canvas, 'pointercancel', () => { hovered = false })
  on(canvas, 'pointermove', e => {
    const rect = canvas.getBoundingClientRect()
    tile.tx = 2*(e.clientX-rect.left)/rect.width - 1
    tile.ty = 2*(e.clientY-rect.top)/rect.height - 1
  })
  on(canvas, 'focus', () => { focused = true })
  on(canvas, 'blur', () => { focused = false })
  on(document, 'visibilitychange', update)
  on(reduce, 'change', update)
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
  const resize = new ResizeObserver(update)
  visibility.observe(canvas)
  resize.observe(canvas)
  state.update = update
  return state.dispose = () => {
    if (events.signal.aborted) return
    events.abort()
    visibility.disconnect()
    resize.disconnect()
    cancelAnimationFrame(frame)
    state.update = state.dispose = null
  }
}
