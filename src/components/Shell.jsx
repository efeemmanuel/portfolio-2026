import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { EMAIL, GITHUB, LINKEDIN, MAILTO, RESUME } from '../data/content.js'
import { goTo } from '../lib/motion.js'
import { Mail, Mark } from './ui.jsx'

const LINKS = [['Projects', '#projects'], ['Experience', '#experience'], ['Process', '#process']]

export function Nav() {
  const { pathname } = useLocation(), navigate = useNavigate()
  const go = (hash) => (e) => {
    e.preventDefault()
    if (pathname === '/') goTo(hash)
    else navigate('/' + hash)
  }
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-page/85 backdrop-blur-md">
      <div className="wrap flex h-14 items-center justify-between gap-4 text-[15px]">
        <Link to="/" onClick={() => pathname === '/' && goTo(0)} className="font-medium">Efe Emmanuel Obaro</Link>
        <nav className="flex items-center gap-6 text-soft" aria-label="Main">
          {LINKS.map(([l, h]) => <a key={h} href={`/${h}`} onClick={go(h)} className="hidden transition-colors hover:text-ink sm:block">{l}</a>)}
          <a href={RESUME} target="_blank" rel="noreferrer" className="font-medium text-ink">Resume</a>
        </nav>
      </div>
    </header>
  )
}

/** Always within reach, and out of the way once the closing section says the same thing. */
export function Reach() {
  const [hide, setHide] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const el = document.querySelector('#contact')
    if (!el) return
    const o = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { rootMargin: '0px 0px -15% 0px' })
    o.observe(el)
    return () => o.disconnect()
  }, [pathname])
  return (
    <div className={`fixed inset-x-0 bottom-5 z-40 flex justify-center transition-all duration-500 ${hide ? 'pointer-events-none translate-y-16 opacity-0' : ''}`} inert={hide ? '' : undefined}>
      <a href={MAILTO} className="group flex items-center gap-1.5 text-[15px]">
        <Mark size="h-10 w-10 rounded-xl text-xl" />
        <span className="btn-dark h-10 !py-0"><Mail />Reach out via email</span>
      </a>
    </div>
  )
}

export const Footer = () => (
  <footer className="relative border-t border-line bg-page">
    <div className="wrap flex flex-col gap-3 py-8 text-[15px] text-soft sm:flex-row sm:items-center sm:justify-between">
      <span>Efe Emmanuel Obaro, Lagos, Nigeria (UTC+1)</span>
      <span className="flex flex-wrap gap-x-5 gap-y-2"><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a><a className="link" href={GITHUB}>GitHub</a><a className="link" href={LINKEDIN}>LinkedIn</a></span>
    </div>
  </footer>
)
