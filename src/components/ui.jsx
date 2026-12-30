import { ArrowDown as DownI, ArrowRight as RightI, ArrowUpRight as OutI, Mail as MailI } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { useRef } from 'react'
import { MOTION, gsap, useScene } from '../lib/motion.js'

export const Mail = () => <MailI size={18} strokeWidth={1.8} aria-hidden />
export const ArrowDown = () => <DownI size={17} aria-hidden />
export const ArrowRight = () => <RightI size={17} aria-hidden />
export const ArrowOut = () => <OutI size={16} aria-hidden />
/** An icon on a small raised tile. */
export const Tile = ({ icon: Icon, go = false, className = '' }) => <span className={`${go ? 'tile-go' : 'tile'} ${className}`} aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
export const GithubIcon = () => <FaGithub size={19} aria-hidden />
export const LinkedinIcon = () => <FaLinkedinIn size={18} aria-hidden />

export const Mark = ({ size = 'h-9 w-9 text-lg rounded-[10px]' }) => (
  <span className={`grid shrink-0 place-items-center bg-ink font-head font-bold text-white ${size}`} aria-hidden="true">E</span>
)

export const Out = ({ href, children, className = '' }) => (
  <a href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 ${className}`}>{children}<ArrowOut /></a>
)

/** A section title that tips up from flat as it enters. */
export function Heading({ children, intro, center = true }) {
  const ref = useScene((el) => {
    gsap.from(el.children, { rotateX: -55, y: 70, z: -120, opacity: 0, transformOrigin: '50% 100%', stagger: 0.12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 55%', scrub: 0.6 } })
  })
  return (
    <div ref={ref} className={`stage3d ${center ? 'mx-auto max-w-[720px] text-center' : 'max-w-[640px]'}`}>
      <h2 className="h-section">{children}</h2>
      {intro && <p className={`mt-4 max-w-[540px] text-soft ${center ? 'mx-auto' : ''}`}>{intro}</p>}
    </div>
  )
}

/** Leans towards the cursor. */
export function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    if (!MOTION || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(1000px) rotateX(${y * -7}deg) rotateY(${x * 7}deg) translateZ(8px)`
  }
  const leave = () => { ref.current.style.transform = '' }
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className}`}>{children}</div>
}
