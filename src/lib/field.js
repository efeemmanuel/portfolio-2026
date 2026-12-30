/** What the dots behind the page should show. Scenes write their own progress here, the canvas reads it every frame. */
export const field = {
  hero: 0, // 0..1 through the opening
  process: 0, // 0..1 through the process scene
  processOn: 0, // how visible that scene is
  end: 0, // how visible the closing is
  quiet: false, // case study pages: a still, faint field behind the title
}
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t) }
export const STEPS = 5
/** Each step holds, then turns into the next. */
export const shapeAt = (p) => {
  const s = clamp(p) * (STEPS - 0.4), i = Math.min(STEPS - 1, Math.floor(s))
  return Math.min(STEPS - 1, i + smooth((s - i - 0.6) / 0.4))
}
