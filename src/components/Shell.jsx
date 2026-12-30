import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { EMAIL, GITHUB, LINKEDIN, MAILTO, RESUME } from '../data/content.js'
import { goTo } from '../lib/motion.js'
import { ArrowLeft } from 'lucide-react'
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
        <div className="flex items-center gap-2">
          {pathname !== '/' && <Link to={`/#work-${pathname.split('/')[2]}`} aria-label="Back to projects" className="-ml-2 grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[#ededef]"><ArrowLeft size={20} aria-hidden /></Link>}
          <Link to="/" onClick={() => pathname === '/' && goTo(0)} className={`whitespace-nowrap font-medium ${pathname === '/' ? '' : 'max-sm:hidden'}`}>Efe <span className="hidden sm:inline">Emmanuel </span>Obaro</Link>
        </div>
        <nav className="flex items-center gap-4 text-soft sm:gap-6" aria-label="Main">
          {LINKS.map(([l, h]) => <a key={h} href={`/${h}`} onClick={go(h)} className={`transition-colors hover:text-ink ${h === '#process' ? 'hidden sm:block' : ''}`}>{l}</a>)}
          <a href={RESUME} target="_blank" rel="noreferrer" className="font-medium text-ink">Resume</a>
        </nav>
      </div>
    </header>
  )
}

/** Always within reach, and out of the way once the closing section says the same thing. */
export function Reach() {
  const [atEnd, setHide] = useState(false), [away, setAway] = useState(false)
  const hide = atEnd || away
  const { pathname } = useLocation()
  useEffect(() => {
    const el = document.querySelector('#contact')
    if (!el) return
    const o = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { rootMargin: '0px 0px -15% 0px' })
    o.observe(el)
    return () => o.disconnect()
  }, [pathname])
  // On a phone it would sit on the text, so it leaves on the way down and comes back on the way up.
  useEffect(() => {
    let last = window.scrollY
    const move = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setAway(window.innerWidth < 768 && y > last && y > 160)
      last = y
    }
    setAway(false)
    window.addEventListener('scroll', move, { passive: true })
    return () => window.removeEventListener('scroll', move)
  }, [pathname])
  return (
    <div className={`fixed inset-x-0 bottom-5 z-40 flex justify-center transition-all duration-300 ${hide ? 'pointer-events-none translate-y-16 opacity-0' : ''}`} inert={hide ? '' : undefined}>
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
