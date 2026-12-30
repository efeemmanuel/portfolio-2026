/**
 * Visitor numbers through Umami: no cookies, no names.
 * It only counts on the live address, so local and preview visits stay out of the figures.
 */
const WEBSITE_ID = 'f8700d2f-feca-413b-8951-a55ddf43b00f' // Public: it is visible in the page, not a secret.
const LIVE = 'efeemmanuelportfolio.vercel.app'

const SECTIONS = { 'work-atlas': 'Atlas', 'work-referchain': 'Other projects', experience: 'Experience', problems: 'Problems solved', process: 'Process', team: 'What your team gets', education: 'Education', contact: 'Contact' }

const send = (name, data) => { try { window.umami?.track(name, data) } catch { /* Never let counting break the page. */ } }

function clicked(e) {
  const a = e.target.closest?.('a[href]')
  if (!a) return
  if (a.protocol === 'mailto:') send('Clicked email')
  else if (a.pathname.endsWith('.pdf')) send('Opened resume')
  else if (a.origin !== location.origin) send('Opened link', { to: a.hostname.replace('www.', '') + a.pathname.replace(/\/$/, '') })
}

export function startTracking() {
  if (!WEBSITE_ID || location.hostname !== LIVE) return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://cloud.umami.is/script.js'
  s.dataset.websiteId = WEBSITE_ID
  s.dataset.excludeHash = 'true'
  document.head.append(s)
  document.addEventListener('click', clicked, true)
  document.addEventListener('auxclick', (e) => e.button === 1 && clicked(e), true)
}

/** Sections a visitor stops at, and the seconds the page was really in front of them. Returns its own clean-up. */
export function watchPage(page) {
  if (!WEBSITE_ID || location.hostname !== LIVE) return
  const waits = new Map()
  // A section counts once it has been on screen for a second, so jumping past one from the menu does not.
  const seen = new IntersectionObserver((list) => list.forEach(({ target, isIntersecting }) => {
    clearTimeout(waits.get(target))
    if (isIntersecting) waits.set(target, setTimeout(() => { seen.unobserve(target); send(`Reached ${SECTIONS[target.id]}`) }, 1000))
  }), { rootMargin: '-65% 0px -35% 0px' })
  Object.keys(SECTIONS).forEach((id) => { const el = document.getElementById(id); if (el) seen.observe(el) })

  let since = document.hidden ? 0 : performance.now()
  const report = () => {
    const seconds = since ? Math.round((performance.now() - since) / 1000) : 0
    since = 0
    if (seconds) send('Time on page', { page, seconds })
  }
  const flip = () => { if (document.hidden) report(); else since = performance.now() }
  document.addEventListener('visibilitychange', flip)
  return () => { report(); seen.disconnect(); waits.forEach(clearTimeout); document.removeEventListener('visibilitychange', flip) }
}
