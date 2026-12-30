import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Check, MoveRight } from 'lucide-react'
import { ArrowRight, Out, Tile } from '../components/ui.jsx'
import { CASES } from '../data/cases.js'
import { field } from '../lib/field.js'
import { gsap, useScene } from '../lib/motion.js'

const MESSAGE = ['Good morning, abeg deliver ', ['2 bags of rice', 3], ' to ', ['Mama Tolu', 0], ', ', ['14 Bode Thomas Surulere, opposite the yellow church', 2], '. Collect ', ['20k', 4], ' from her. Her number na ', ['0803 111 2222', 1], ', ', ['call first', 5]]
const FIELDS = [['Receiver', 'Mama Tolu'], ['Phone', '0803 111 2222'], ['Address', '14 Bode Thomas Surulere, opposite the yellow church'], ['Items', '2 × bags of rice'], ['Cash to collect', '₦20,000'], ['Note for the rider', 'Call first']]

/** A message taken apart as you scroll: each piece lights up and lands in its field. */
function Reader() {
  const ref = useScene((el) => {
    const q = gsap.utils.selector(el)
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 25%', end: 'bottom bottom', scrub: 0.5 } })
    tl.from(q('.msg'), { rotateY: 30, x: -80, opacity: 0, duration: 1 }, 0).from(q('.form'), { rotateY: -30, x: 80, opacity: 0, duration: 1 }, 0)
    FIELDS.forEach((_, i) => {
      tl.to(q(`.bit-${i}`), { backgroundColor: '#0b7a48', color: '#ffffff', duration: 0.4 }, 1 + i * 0.7)
        .from(q(`.val-${i}`), { x: -260, z: 260, rotateY: 40, opacity: 0, duration: 0.7, ease: 'power2.out' }, 1.15 + i * 0.7)
    })
    tl.from(q('.approve'), { opacity: 0, y: 24, duration: 0.5 }).to({}, { duration: 0.6 })
  })
  return (
    <section ref={ref} className="track-reader relative">
      <div className="stick flex items-center"><div className="wrap py-20">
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
  <section className="wrap relative grid gap-6 border-t border-line py-16 md:grid-cols-[280px_1fr] md:gap-12 md:py-20">
    <h2 className="font-head text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] md:sticky md:top-24 md:self-start md:text-[2rem]">{title}</h2><div>{children}</div>
  </section>
)

export default function CaseStudy({ slug }) {
  const c = CASES[slug], next = CASES[c.following]
  const ref = useScene((el) => {
    const q = gsap.utils.selector(el)
    gsap.from(q('.top > *'), { y: 50, rotateX: -40, opacity: 0, transformOrigin: '50% 100%', duration: 0.9, stagger: 0.09, ease: 'power3.out' })
    gsap.fromTo(q('.shot'), { rotateX: 42, scale: 0.86, y: -20 }, { rotateX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: q('.shot')[0].parentElement, start: 'top 95%', end: 'top 18%', scrub: 0.5 } })
    q('.rise').forEach((r) => gsap.from(r, { rotateX: 32, y: 80, z: -120, opacity: 0, ease: 'power1.out', scrollTrigger: { trigger: r.parentElement, start: 'top 100%', end: 'top 68%', scrub: 0.5 } }))
  })
  useEffect(() => { field.quiet = true; return () => { field.quiet = false } }, [])
  return (
    <article ref={ref}>
      <header className="wrap relative pb-12 pt-32">
        <div className="top stage3d">
          <p className="flex items-center gap-3 text-lg">{c.name}{c.soon && <span className="soon">Coming soon</span>}</p>
          <h1 data-calm className="h-display mt-4 max-w-[860px]">{c.title}</h1>
          <p data-calm className="mt-6 max-w-[620px] text-lg text-soft">{c.summary}</p>
          {c.live && <div className="mt-7 flex flex-wrap gap-3"><Out href={c.live} className="btn-dark">Live demo</Out><Out href={c.code} className="btn-light">View the code</Out></div>}
          <dl className="mt-12 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">{c.facts.map(([k, v]) => <div key={k}><dt className="text-[15px] text-soft">{k}</dt><dd className="mt-1 font-medium leading-snug">{v}</dd></div>)}</dl>
        </div>
      </header>
      <div className="wrap stage3d relative pb-20"><img src={c.image} alt={c.alt} width="1500" height="800" className="shot w-full rounded-xl border border-line bg-white shadow-lift md:rounded-2xl" />{c.note && <p className="mt-4 text-[15px] text-soft">{c.note}</p>}</div>

      <Part title="The problem"><div className="grid max-w-[640px] gap-4 text-lg">{c.problem.map((p) => <p key={p}>{p}</p>)}</div></Part>
      <Part title="Who it is for"><dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">{c.users.map(([icon, k, v]) => <div key={k} className="flex gap-4"><Tile icon={icon} /><div><dt className="text-lg font-semibold">{k}</dt><dd className="mt-1 text-soft">{v}</dd></div></div>)}</dl></Part>
      {c.reader && <Reader />}
      <Part title="Decisions that mattered"><div className="grid gap-5 sm:grid-cols-2">{c.decisions.map(([icon, k, v]) => <div key={k} className="stage3d"><div className="rise group/card card dotted h-full p-6"><Tile icon={icon} go /><h3 className="mt-5 text-lg font-semibold leading-snug">{k}</h3><p className="mt-2 text-soft">{v}</p></div></div>)}</div></Part>
      {c.gallery && <div className="wrap relative grid gap-8 pb-20 md:grid-cols-2">{c.gallery.map(([src, cap]) => <figure key={src} className="stage3d"><div className="rise"><img src={src} alt={cap} width="2160" height="1350" loading="lazy" className="w-full rounded-xl border border-line shadow-card" /></div><figcaption className="mt-3 text-[15px] text-soft">{cap}</figcaption></figure>)}</div>}
      <Part title="What I built"><ul className="grid max-w-[680px]">{c.built.map((t) => <li key={t} className="flex gap-3.5 border-b border-line py-3.5 text-lg first:pt-0"><Check size={20} strokeWidth={2.2} className="mt-1 shrink-0 text-go" aria-hidden />{t}</li>)}</ul></Part>
      <Part title="What comes next"><ul className="grid max-w-[680px] gap-4 text-lg">{c.next.map((t) => <li key={t} className="flex gap-3.5"><MoveRight size={20} className="mt-1 shrink-0 text-soft" aria-hidden />{t}</li>)}</ul></Part>

      <section className="wrap relative pb-32 pt-8">
        <Link to={`/projects/${c.following}`} className="card dotted group flex items-center justify-between gap-6 p-7 md:p-10">
          <span><span className="text-soft">Next case study</span><span className="mt-1 block font-head text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{next.name}</span></span>
          <span className="transition-transform duration-300 group-hover:translate-x-2"><ArrowRight /></span>
        </Link>
      </section>
    </article>
  )
}
