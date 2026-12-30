import { useEffect, useRef } from 'react'
import { MOTION } from '../lib/motion.js'
import { clamp, field, shapeAt, smooth } from '../lib/field.js'

/** One set of dots and five arrangements of it: scattered, grouped, on a grid, a solid, a flowing surface. */
function makeShapes(n) {
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const g = () => (rnd() + rnd() + rnd() - 1.5) / 1.5
  const shapes = Array.from({ length: 5 }, () => new Float32Array(n * 3))
  const put = (s, i, x, y, z) => shapes[s].set([x, y, z], i * 3)
  const centres = [[-0.75, -0.5, 0.2], [0.65, -0.62, -0.3], [0, 0.05, 0.5], [-0.62, 0.62, -0.4], [0.78, 0.5, 0.1]]
  const cols = Math.ceil(Math.sqrt(n * 1.2)), rows = Math.ceil(n / cols)
  const side = Math.ceil(Math.cbrt(n)), wide = Math.ceil(Math.sqrt(n * 1.6)), deep = Math.ceil(n / wide)
  for (let i = 0; i < n; i++) {
    put(0, i, Math.round(g() * 60) / 26, Math.round(g() * 40) / 26, g() * 1.9)
    const c = centres[i % 5]
    put(1, i, c[0] + g() * 0.27, c[1] + g() * 0.27, c[2] + g() * 0.27)
    put(2, i, ((i % cols) / (cols - 1) - 0.5) * 2, (Math.floor(i / cols) / (rows - 1) - 0.5) * 1.65, 0)
    const k = side - 1
    put(3, i, ((i % side) / k - 0.5) * 1.25, ((Math.floor(i / side) % side) / k - 0.5) * 1.25, (Math.floor(i / (side * side)) / k - 0.5) * 1.25)
    put(4, i, ((i % wide) / (wide - 1) - 0.5) * 3.4, 0, (Math.floor(i / wide) / (deep - 1) - 0.5) * 2.6)
  }
  const order = Float32Array.from({ length: n }, () => rnd())
  return { shapes, order }
}

export default function DotField() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d')
    const n = window.innerWidth < 768 ? 700 : 1500
    const { shapes, order } = makeShapes(n)
    let w = 0, h = 0, raf = 0, mx = 0, my = 0, tx = 0, ty = 0, blank = false
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      cv.width = w * d; cv.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      if (!MOTION) draw(0)
    }
    const move = (e) => { tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5 }

    function draw(ms) {
      const t = ms / 1000, small = w < 768
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05
      const heroOn = field.quiet ? 0.45 * (1 - smooth(window.scrollY / (h * 0.7))) : 1 - smooth((field.hero - 0.45) / 0.3)
      const alpha = Math.max(heroOn, field.processOn, field.end * 0.75)
      if (alpha < 0.01) { if (!blank) ctx.clearRect(0, 0, w, h); blank = true; return }
      blank = false
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#0f0f10'

      const mode = field.processOn > 0.01 ? 1 : field.end > 0.01 ? 2 : 0
      const shape = mode === 1 ? shapeAt(field.process) : mode === 2 ? 4 : 0
      const from = Math.floor(shape), to = Math.min(4, from + 1), f = shape - from
      const A = shapes[from], B = shapes[to]
      const R = Math.min(w, h) * (small ? 0.4 : 0.36), F = 3.2
      const cx = mode === 1 && !small ? w * 0.7 : mode === 0 ? w * (small ? 0.6 : 0.72) : w / 2
      const cy = mode === 1 ? h * (small ? 0.3 : 0.5) : mode === 0 ? h * 0.32 : h * 0.62
      const zoom = mode === 0 ? field.hero * 5.2 : 0
      // The solid turns; the surface is seen from slightly above; the rest only leans with the cursor.
      const solid = 1 - Math.min(1, Math.abs(shape - 3)), flat = smooth(shape - 3)
      const ry = mx * 0.5 + solid * (0.6 + t * 0.25) + (mode === 0 ? Math.sin(t * 0.12) * 0.12 : 0)
      const rx = my * -0.35 + solid * 0.5 + flat * 0.42
      const cY = Math.cos(ry), sY = Math.sin(ry), cX = Math.cos(rx), sX = Math.sin(rx)

      // Around words in the opening the dots step back, and half of them wait until the scroll starts.
      const calm = mode === 0 ? 1 - smooth(field.hero / 0.22) : 0
      const words = calm > 0 ? [...document.querySelectorAll('[data-calm]')].map((e) => e.getBoundingClientRect()) : []
      const gap = small ? 36 : 80

      for (let i = 0; i < n; i++) {
        const j = i * 3, k = smooth(f * 1.6 - order[i] * 0.6)
        let x = A[j] + (B[j] - A[j]) * k, y = A[j + 1] + (B[j + 1] - A[j + 1]) * k, z = A[j + 2] + (B[j + 2] - A[j + 2]) * k
        // Crossing dots take a small arc, so a change reads as movement through space.
        z -= Math.sin(k * Math.PI) * (order[i] - 0.3) * 1.1
        if (flat) y += flat * (Math.sin(x * 2.4 + t * 0.9) + Math.cos(z * 2.8 + t * 0.7)) * 0.13
        if (shape < 1) y += Math.sin(t * 0.5 + order[i] * 40) * 0.02 * (1 - shape)
        const X = x * cY + z * sY, Z1 = -x * sY + z * cY
        const Y = y * cX - Z1 * sX, Z = y * sX + Z1 * cX + F - zoom
        if (Z < 0.15) continue
        const s = F / Z, px = cx + X * s * R, py = cy + Y * s * R
        if (px < -9 || px > w + 9 || py < -9 || py > h + 9) continue
        const near = clamp(1.35 - Z / (F * 1.55), 0.08, 1) * clamp((Z - 0.15) * 2)
        ctx.fillStyle = i % 9 ? '#0f0f10' : '#0b7a48'
        let seen = i % 2 ? 1 - calm : 1
        for (const r of words) {
          const dx = Math.max(r.left - px, 0, px - r.right), dy = Math.max(r.top - py, 0, py - r.bottom)
          seen *= 1 - calm * (1 - smooth((Math.hypot(dx, dy) - 10) / gap))
        }
        if (seen < 0.02) continue
        ctx.globalAlpha = alpha * near * seen * (0.35 + order[i] * 0.65)
        const d = Math.min(7, (small ? 1.7 : 2.1) * s)
        ctx.fillRect(px - d / 2, py - d / 2, d, d)
      }
      ctx.globalAlpha = 1
    }
    const loop = (ms) => { draw(ms); raf = requestAnimationFrame(loop) }
    size()
    window.addEventListener('resize', size)
    if (MOTION) {
      window.addEventListener('pointermove', move, { passive: true })
      raf = requestAnimationFrame(loop)
    }
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none inset-0 h-screen w-full ${MOTION ? 'fixed' : 'absolute'}`} />
}
