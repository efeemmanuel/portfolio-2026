import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, ChevronRight, MoveRight } from 'lucide-react'
import { ArrowRight, Out, Tile } from '../components/ui.jsx'
import { CASES } from '../data/cases.js'
import { field } from '../lib/field.js'
import { WIDE, enter, gsap, useScene } from '../lib/motion.js'

const MESSAGE = ['Good morning, abeg deliver ', ['2 bags of rice', 3], ' to ', ['Mama Tolu', 0], ', ', ['14 Bode Thomas Surulere, opposite the yellow church', 2], '. Collect ', ['20k', 4], ' from her. Her number na ', ['0803 111 2222', 1], ', ', ['call first', 5]]
const FIELDS = [['Receiver', 'Mama Tolu'], ['Phone', '0803 111 2222'], ['Address', '14 Bode Thomas Surulere, opposite the yellow church'], ['Items', '2 × bags of rice'], ['Cash to collect', '₦20,000'], ['Note for the rider', 'Call first']]

/** A message taken apart as you scroll: each piece lights up and lands in its field. */
function Reader() {
  const ref = useScene((el) => {
    const q = gsap.utils.selector(el)
    const wide = window.matchMedia(WIDE).matches, far = wide ? 260 : 60
    // Follows the scroll on wide screens; elsewhere it plays by itself once it is in view.
    const tl = gsap.timeline({ scrollTrigger: wide ? { trigger: el, start: 'top 25%', end: 'bottom bottom', scrub: 0.4 } : { trigger: q('.msg'), start: 'top 75%', once: true } })
    if (!wide) tl.timeScale(2)
    tl.from(q('.msg'), { rotateY: 30, x: -80, opacity: 0, duration: 1 }, 0).from(q('.form'), { rotateY: -30, x: 80, opacity: 0, duration: 1 }, 0)
    FIELDS.forEach((_, i) => {
      tl.to(q(`.bit-${i}`), { backgroundColor: '#0b7a48', color: '#ffffff', duration: 0.4 }, 1 + i * 0.7)
        .from(q(`.val-${i}`), { x: -far, z: far, rotateY: 40, opacity: 0, duration: 0.7, ease: 'power2.out' }, 1.15 + i * 0.7)
    })
    tl.from(q('.approve'), { opacity: 0, y: 24, duration: 0.5 }).to({}, { duration: 0.6 })
  })
  return (
    <section ref={ref} className="relative wide:h-[220vh]">
      <div className="wide:sticky wide:top-0 wide:flex wide:h-screen wide:items-center wide:overflow-hidden"><div className="wrap py-12 wide:py-20">
        <h2 className="h-section max-w-[620px]">How a WhatsApp message becomes a delivery</h2>
        <div className="stage3d mt-8 grid items-center gap-5 md:mt-10 md:grid-cols-2 md:gap-10">
          <div className="msg rounded-2xl rounded-bl-md bg-[#ececee] p-5 text-[15px] leading-7 md:p-7 md:text-lg md:leading-9">
            {MESSAGE.map((m, i) => (Array.isArray(m) ? <span key={i} className={`bit-${m[1]} box-decoration-clone rounded px-1 py-0.5`}>{m[0]}</span> : m))}
          </div>
          <div className="form card preserve p-5 md:p-7">
            <dl>{FIELDS.map(([k, v], i) => <div key={k} className="grid grid-cols-[112px_1fr] gap-3 border-b border-line py-2 text-[15px] md:grid-cols-[140px_1fr] md:py-3"><dt className="text-soft">{k}</dt><dd className={`val-${i} font-medium`}>{v}</dd></div>)}</dl>
            <p className="approve mt-4 text-[15px] font-medium">A dispatcher checks it, then saves.</p>
          </div>
        </div>
        <p className="mt-5 text-[15px] text-soft">An example message, not a real customer.</p>
      </div></div>
    </section>
  )
}

const Part = ({ title, children }) => (
  <section className="wrap relative grid gap-5 border-t border-line py-10 md:grid-cols-[280px_1fr] md:gap-12 md:py-16">
    <h2 className="font-head text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] md:sticky md:top-24 md:self-start md:text-[2rem]">{title}</h2><div>{children}</div>
  </section>
)

export default function CaseStudy({ slug }) {
  const c = CASES[slug], next = CASES[c.following]
  const ref = useScene((el) => {
    const q = gsap.utils.selector(el)
    gsap.from(q('.top > *'), { y: 50, rotateX: -40, opacity: 0, transformOrigin: '50% 100%', duration: 0.6, stagger: 0.05, ease: 'power3.out' })
    enter(q('.shot'), { rotateX: 30, scale: 0.94, duration: 0.8 }, q('.shot')[0].parentElement)
    q('.rise').forEach((r) => enter(r, {}, r.parentElement))
  })
  useEffect(() => { field.quiet = true; return () => { field.quiet = false } }, [])
  return (
    <article ref={ref}>
      <header className="wrap relative pb-8 pt-20 md:pb-12 md:pt-24">
        <div className="top stage3d">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-4 gap-y-3 text-[15px]">
            <Link to={`/#work-${slug}`} className="btn-light !px-3.5 !py-2"><ArrowLeft size={17} aria-hidden />Back</Link>
            <ol className="flex items-center gap-1.5 text-soft">
              <li><Link to="/" className="hover:text-ink">Home</Link></li><li aria-hidden="true"><ChevronRight size={14} /></li>
              <li><Link to="/#projects" className="hover:text-ink">Projects</Link></li><li aria-hidden="true"><ChevronRight size={14} /></li>
              <li aria-current="page" className="font-medium text-ink">{c.name}</li>
            </ol>
          </nav>
          {c.soon && <p className="mt-7"><span className="soon">Coming soon</span></p>}
          <h1 data-calm className="h-display mt-5 max-w-[860px]">{c.title}</h1>
          <p data-calm className="mt-6 max-w-[620px] text-lg text-soft">{c.summary}</p>
          {c.live && <div className="mt-7 flex flex-wrap gap-3"><Out href={c.live} className="btn-dark">Live demo</Out><Out href={c.code} className="btn-light">View the code</Out></div>}
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 md:mt-12 md:gap-x-8 lg:grid-cols-4">{c.facts.map(([k, v]) => <div key={k}><dt className="text-[15px] text-soft">{k}</dt><dd className="mt-1 font-medium leading-snug">{v}</dd></div>)}</dl>
        </div>
      </header>
      <div className="wrap stage3d relative pb-10 md:pb-16"><img src={c.image} alt={c.alt} width="1500" height="800" className="shot w-full rounded-xl border border-line bg-white shadow-lift md:rounded-2xl" />{c.note && <p className="mt-4 text-[15px] text-soft">{c.note}</p>}</div>

      <Part title="The problem"><div className="grid max-w-[640px] gap-4 text-lg">{c.problem.map((p) => <p key={p}>{p}</p>)}</div></Part>
      <Part title="Who it is for"><dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">{c.users.map(([icon, k, v]) => <div key={k} className="flex gap-4"><Tile icon={icon} /><div><dt className="text-lg font-semibold">{k}</dt><dd className="mt-1 text-soft">{v}</dd></div></div>)}</dl></Part>
      {c.reader && <Reader />}
      <Part title="Decisions that mattered"><div className="grid gap-5 sm:grid-cols-2">{c.decisions.map(([icon, k, v]) => <div key={k} className="stage3d"><div className="rise group/card card dotted h-full p-6"><Tile icon={icon} go /><h3 className="mt-5 text-lg font-semibold leading-snug">{k}</h3><p className="mt-2 text-soft">{v}</p></div></div>)}</div></Part>
      {c.gallery && <div className="wrap relative grid gap-7 pb-12 md:grid-cols-2">{c.gallery.map(([src, cap]) => <figure key={src} className="stage3d"><div className="rise"><img src={src} alt={cap} width="2160" height="1350" loading="lazy" className="w-full rounded-xl border border-line shadow-card" /></div><figcaption className="mt-3 text-[15px] text-soft">{cap}</figcaption></figure>)}</div>}
      <Part title="What I built"><ul className="grid max-w-[680px]">{c.built.map((t) => <li key={t} className="flex gap-3.5 border-b border-line py-3.5 text-lg first:pt-0"><Check size={20} strokeWidth={2.2} className="mt-1 shrink-0 text-go" aria-hidden />{t}</li>)}</ul></Part>
      <Part title="What comes next"><ul className="grid max-w-[680px] gap-4 text-lg">{c.next.map((t) => <li key={t} className="flex gap-3.5"><MoveRight size={20} className="mt-1 shrink-0 text-soft" aria-hidden />{t}</li>)}</ul></Part>

      <section className="wrap relative grid gap-5 pb-24 pt-4 md:pb-32">
        <Link to={`/projects/${c.following}`} className="card dotted group flex items-center justify-between gap-6 p-7 md:p-10">
          <span><span className="text-soft">Next case study</span><span className="mt-1 block font-head text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{next.name}</span></span>
          <span className="transition-transform duration-300 group-hover:translate-x-2"><ArrowRight /></span>
        </Link>
        <Link to="/#projects" className="btn-light justify-self-start"><ArrowLeft size={17} aria-hidden />All projects</Link>
      </section>
    </article>
  )
}
