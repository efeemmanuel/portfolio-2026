import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom'
import DotField from './components/DotField.jsx'
import { Footer, Nav, Reach } from './components/Shell.jsx'
import { CASES } from './data/cases.js'
import { ScrollTrigger, goTo } from './lib/motion.js'
import { watchPage } from './lib/track.js'
import CaseStudy from './pages/CaseStudy.jsx'
import Home from './pages/Home.jsx'

const Case = () => {
  const { slug } = useParams()
  return Object.hasOwn(CASES, slug) ? <CaseStudy key={slug} slug={slug} /> : <Navigate to="/" replace />
}

// Where the visitor was on each page, so the browser's back button returns them there.
const places = new Map()

export default function App() {
  const { pathname, hash, key } = useLocation(), type = useNavigationType()
  useEffect(() => {
    const slug = pathname.split('/')[2]
    document.title = CASES[slug] ? `${CASES[slug].name} case study | Efe Emmanuel Obaro` : 'Efe Emmanuel Obaro | Fullstack Software Engineer'
    const back = type === 'POP' ? places.get(key) : undefined
    const save = () => places.set(key, window.scrollY)
    goTo(0, true)
    window.addEventListener('scroll', save, { passive: true })
    // The new page has other heights: measure first, then go to the section that was asked for.
    const id = requestAnimationFrame(() => { ScrollTrigger.refresh(); if (back) goTo(back, true); else if (hash && document.getElementById(hash.slice(1))) goTo(hash, true) })
    return () => { cancelAnimationFrame(id); window.removeEventListener('scroll', save) }
  }, [pathname, hash])
  useEffect(() => watchPage(pathname), [pathname])
  return (
    <>
      <DotField />
      <Nav />
      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<Case />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Reach />
    </>
  )
}
