import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Check, CircleDot, GraduationCap } from 'lucide-react'
import { ArrowRight, GithubIcon, Heading, LinkedinIcon, Mail, Mark, Out, Tile, Tilt } from '../components/ui.jsx'
import { ATLAS_STEPS, BENEFITS, EXPERIENCE, FLOATERS, GITHUB, LINKEDIN, MAILTO, PROBLEMS, PROCESS, PROJECTS, RESUME, SKILLS, STATEMENT } from '../data/content.js'
import { STEPS, field, shapeAt } from '../lib/field.js'
import { ScrollTrigger, WIDE, enter, gsap, useScene } from '../lib/motion.js'

const Floaters = () => (
  <div className="preserve pointer-events-none absolute inset-0 hidden min-[1200px]:block">
    {FLOATERS.map((f, i) => (
      <div key={f.title} className={`near preserve absolute ${['right-[4%] top-[13%]', 'right-[-4%] top-[29%]', 'right-[1%] top-[45%]'][i]}`}><div className="float-in"><div className="bob card flex w-[290px] items-center gap-3 p-3.5 shadow-lift">
        <Tile icon={f.icon} />
        <span className="text-[15px] leading-snug"><span className="block font-medium">{f.title}</span><span className={`mt-0.5 flex items-center gap-1.5 text-[13px] ${f.state === 'Solved' ? 'text-go' : 'text-soft'}`}>{f.state === 'Solved' ? <Check size={14} strokeWidth={2.5} /> : <CircleDot size={13} />}{f.state}, {f.at}</span></span>
      </div></div></div>
    ))}
  </div>
)

/** The opening: the title comes at you and passes by, the dots with it, and what I do is left standing. */
function Hero() {
  const ref = useScene((el) => {
    const q = gsap.utils.selector(el)
    gsap.from(q('.w'), { yPercent: 110, rotateX: -80, opacity: 0, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.035, ease: 'power3.out', delay: 0.05 })
    gsap.from(q('.late'), { y: 24, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out', delay: 0.3 })
    gsap.from(q('.float-in'), { z: -900, rotateX: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.25 })
    q('.bob').forEach((b, i) => gsap.to(b, { y: 14, rotateZ: i % 2 ? 1.2 : -1.2, duration: 2.6 + i * 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }))
    gsap.set(q('.say'), { autoAlpha: 0 })
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5, onUpdate: (s) => { field.hero = s.progress }, onRefresh: (s) => { field.hero = s.progress } } })
      .to(q('.first'), { z: 900, rotateX: 10, ease: 'power2.in', duration: 0.42 }, 0)
      .to(q('.near'), { z: (i) => [260, 620, 420][i], x: (i) => [180, 60, 300][i], y: (i) => [-160, 40, 220][i], ease: 'power2.in', duration: 0.3 }, 0)
      .to(q('.first'), { autoAlpha: 0, duration: 0.12 }, 0.28)
      .fromTo(q('.say'), { autoAlpha: 0, z: -900, rotateX: -24 }, { autoAlpha: 1, z: 0, rotateX: 0, ease: 'power2.out', duration: 0.3 }, 0.34)
      .fromTo(q('.sw'), { opacity: 0.14 }, { opacity: 1, stagger: 0.012, duration: 0.03, ease: 'none' }, 0.5)
      .to({}, { duration: 0.08 })
  })
  return (
    <section ref={ref} className="track-hero relative">
      <div className="stick stage3d stack">
        <div className="first preserve wrap relative flex flex-col justify-center pb-20 pt-[4.5rem]">
          <Floaters />
          <Mark size="late h-16 w-16 rounded-2xl text-[34px] lg:h-20 lg:w-20 lg:text-[42px] leading-none shadow-lift" />
          <h1 data-calm className="h-hero stage3d mt-6 max-w-[800px]">
            {'I turn hard business problems into software people rely on.'.split(' ').map((w, i) => (
              <span key={i}><span className="inline-block"><span className="w inline-block">{w}</span></span> </span>
            ))}
          </h1>
          <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_minmax(0,380px)] sm:gap-12">
            <div className="late flex gap-3">
              {[[GITHUB, 'GitHub', <GithubIcon key="g" />], [LINKEDIN, 'LinkedIn', <LinkedinIcon key="l" />], [MAILTO, 'Email', <Mail key="m" />]].map(([href, label, icon]) => (
                <a key={label} href={href} aria-label={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card grid h-11 w-11 place-items-center !rounded-full transition-transform hover:-translate-y-1">{icon}</a>
              ))}
            </div>
            <div className="late"><div data-calm>
              <p className="text-soft">I’m Efe Emmanuel Obaro, a fullstack software engineer in Lagos, Nigeria. I’ve spent four years building for banks, electric bikes, logistics and healthcare. I own the work from the first conversation to live support, and I helped put nearly 4,000+ users on one platform.</p>
            </div></div>
          </div>
        </div>
        <div className="say wrap flex items-center py-16">
          <p className="mx-auto max-w-[900px] text-center font-head font-semibold text-[clamp(1.6rem,3.9vw,2.95rem)] leading-[1.22] tracking-[-0.025em]">
            {STATEMENT.split(' ').map((w, i) => <span key={i} className="sw">{w} </span>)}
          </p>
        </div>
      </div>
    </section>
  )
}

/** Atlas: on wide screens its screens float apart in depth and take turns at the front. Elsewhere each sits under its own words. */
function Atlas() {
  const ref = useScene((el) => {
    const q = gsap.utils.selector(el), mm = gsap.matchMedia()
    mm.add(WIDE, () => {
      const shots = q('.shot'), says = q('.step'), n = shots.length
      const away = (d) => ({ x: d * 46, y: d * -62, z: d * -208, rotateX: 22, rotateY: -24, rotateZ: 5, opacity: 1 - d * 0.18 })
      shots.forEach((s, i) => gsap.set(s, { ...away(i), zIndex: n - i }))
      gsap.set(says.slice(1), { autoAlpha: 0, y: 40 })
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom bottom', scrub: 0.4 } })
      tl.from(q('.pile'), { rotateX: 38, y: 160, scale: 0.8, duration: 0.8, ease: 'power2.out' }, 0)
      shots.forEach((s, i) => {
        const t = 0.4 + i * 1.5
        tl.to(s, { x: 0, y: 0, z: 40, rotateX: 0, rotateY: -5, rotateZ: 0, opacity: 1, duration: 0.7 }, t)
        if (i) tl.to(says[i - 1], { autoAlpha: 0, y: -40, duration: 0.3 }, t).to(says[i], { autoAlpha: 1, y: 0, duration: 0.35 }, t + 0.3)
        if (i < n - 1) {
          // Past the camera and gone, while the ones behind move up a place.
          tl.to(s, { z: 420, x: 620, y: 40, rotateY: -48, opacity: 0, duration: 0.7, ease: 'power2.in' }, t + 1.2)
          shots.slice(i + 2).forEach((o, k) => tl.to(o, { ...away(k + 1), duration: 0.7 }, t + 1.3))
        }
      })
      tl.to({}, { duration: 0.5 })
    })
    mm.add(`not all and ${WIDE}`, () => { q('.step').forEach((s) => enter(s)) })
  })
  return (
    <section ref={ref} id="work-atlas" className="relative scroll-mt-20 wide:h-[290vh] wide:scroll-mt-0" aria-labelledby="atlas">
      <div className="wide:sticky wide:top-0 wide:flex wide:h-screen wide:items-center wide:overflow-hidden">
        <div className="wrap grid gap-8 pb-10 pt-8 wide:grid-cols-[360px_1fr] wide:items-center wide:gap-16 wide:pt-20">
          <div className="relative z-10">
            <div className="flex items-center gap-3"><h3 id="atlas" className="font-head text-4xl font-semibold tracking-[-0.03em] lg:text-5xl">Atlas</h3><span className="soon">Coming soon</span></div>
            <p className="mt-3 max-w-[560px] text-soft">Dispatch companies in Nigeria lose parcels and cash between a WhatsApp chat and a rider’s pocket. I’m building the system that shows who has both.</p>
            <div className="stage3d mt-6 grid gap-9 border-t border-line pt-6 wide:gap-0">
              {ATLAS_STEPS.map((s) => (
                <div key={s.title} className="step grid gap-4 md:grid-cols-2 md:items-center md:gap-8 wide:block wide:[grid-area:1/1]">
                  <div className="flex gap-4"><Tile icon={s.icon} go /><div><h4 className="text-lg font-semibold leading-snug">{s.title}</h4><p className="mt-1.5 text-soft">{s.text}</p></div></div>
                  <img src={s.image} alt={s.alt} width="1440" height="900" loading="lazy" className="w-full rounded-xl border border-line bg-white shadow-card wide:hidden" />
                </div>
              ))}
            </div>
            <Link to="/projects/atlas" className="btn-dark mt-6">Read the Atlas case study <ArrowRight /></Link>
          </div>
          <div className="stage3d hidden wide:block">
            <div className="pile preserve grid">
              {ATLAS_STEPS.map((s) => <img key={s.image} src={s.image} alt={s.alt} width="1440" height="900" className="shot w-full rounded-2xl border border-line bg-white shadow-lift [grid-area:1/1]" />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const ref = useScene((el) => {
    gsap.utils.toArray('.deal', el).forEach((c, i) => {
      enter(c, { rotateX: 26, rotateY: i % 2 ? -10 : 10, y: 70, z: -160 }, c.parentElement)
    })
  })
  return (
    <div ref={ref} className="wrap relative grid gap-5 pb-6 pt-4 md:grid-cols-2 md:gap-6">
      {PROJECTS.map((p) => (
        <div key={p.name} id={`work-${p.name.toLowerCase()}`} className="stage3d scroll-mt-20"><div className="deal h-full"><Tilt className="h-full">
          <article className="card flex h-full flex-col overflow-hidden p-2.5">
            <div className="grid aspect-[16/9] place-items-center rounded-xl bg-[#f1f1f3] p-2.5 sm:p-4"><img src={p.image} alt={`${p.name} screenshot`} width={p.size[0]} height={p.size[1]} loading="lazy" className="w-full rounded-lg shadow-card" /></div>
            <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
              <div className="flex items-baseline justify-between gap-3"><h3 className="text-xl font-semibold">{p.name}</h3><span className="text-[15px] text-soft">{p.kind}</span></div>
              <p className="mt-1.5 text-soft">{p.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-auto flex flex-wrap items-center gap-5 pt-5 font-medium">
                {p.to && <Link to={p.to} className="link">Case study</Link>}
                <Out href={p.live} className="link">{p.to ? 'Live demo' : 'Visit site'}</Out>
              </div>
            </div>
          </article>
        </Tilt></div></div>
      ))}
    </div>
  )
}

function Experience() {
  const ref = useScene((el) => {
    gsap.from(el.querySelector('.rail'), { scaleY: 0, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: el.querySelector('.jobs'), start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } })
    gsap.utils.toArray('.swing', el).forEach((c) => enter(c, { rotateX: 0, rotateY: -16, x: 50, y: 0, transformOrigin: '0% 50%' }, c.parentElement))
  })
  return (
    <section ref={ref} id="experience" className="wrap relative scroll-mt-6 py-14 md:py-20">
      <Heading intro="Two companies, both building products that people depend on to get through their working day.">Where I’ve done this for a living</Heading>
      <div className="jobs relative mt-10 grid gap-10 md:mt-14 md:gap-14">
        <span className="absolute bottom-0 left-0 top-2 w-px bg-line md:left-[280px]" aria-hidden="true" /><span className="rail absolute bottom-0 left-0 top-2 w-px bg-ink md:left-[280px]" aria-hidden="true" />
        {EXPERIENCE.map((j) => (
          <div key={j.company} className="grid gap-5 pl-5 md:grid-cols-[252px_1fr] md:gap-14 md:pl-0">
            <div className="md:sticky md:top-24 md:self-start"><h3 className="font-head text-[1.7rem] font-semibold leading-tight tracking-[-0.02em]">{j.company}</h3><p className="mt-1.5">{j.role}</p><p className="text-soft">{j.dates}</p></div>
            <div className="grid gap-5">
              {j.products.map((p) => (
                <div key={p.name} className="stage3d"><div className="swing group/card card dotted p-5 md:p-7">
                  <div className="flex gap-4"><Tile icon={p.icon} /><div><h4 className="text-xl font-semibold">{p.link ? <Out href={p.link} className="link">{p.name}</Out> : p.name}</h4>
                  <p className="mt-1 text-soft">{p.about}</p></div></div>
                  {p.points && <ul className="mt-4 grid gap-2.5 border-t border-line pt-4">{p.points.map((t) => <li key={t} className="flex gap-3"><Check size={18} strokeWidth={2.2} className="mt-1 shrink-0 text-go" aria-hidden />{t}</li>)}</ul>}
                </div></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Problems() {
  const ref = useScene((el) => {
    gsap.utils.toArray('.col', el).forEach((c, i) => [...c.children].forEach((p) => enter(p, { delay: window.innerWidth < 900 ? 0 : i * 0.07 }, p)))
  })
  return (
    <section ref={ref} className="wrap relative py-14 md:py-20">
      <Heading intro="Real problems from my work, and what I did about each one.">Problems I was handed, and solved</Heading>
      <div className="cols stage3d mt-10 grid gap-4 md:mt-14 md:gap-5 min-[900px]:grid-cols-3">
        {PROBLEMS.map((col, i) => (
          <div key={i} className="col stage3d grid content-start gap-4 md:gap-5">
            {col.map((p) => <article key={p.title} className="prob group/card card dotted p-5 md:p-6"><div className="flex items-center justify-between"><Tile icon={p.icon} /><span className="chip border border-line !bg-white">{p.at}</span></div><h3 className="mt-4 text-lg font-semibold leading-snug">{p.title}</h3><p className="mt-2 text-soft">{p.text}</p></article>)}
          </div>
        ))}
      </div>
    </section>
  )
}

/** On wide screens the same dots are put in order step by step. Elsewhere it is a short list. */
function Process() {
  const ref = useScene((el) => {
    const steps = gsap.utils.toArray('.pstep', el), marks = gsap.utils.toArray('.pmark', el), mm = gsap.matchMedia()
    const on = (v) => { field.processOn = v }
    mm.add(WIDE, () => {
      let now = -1
      const show = (i) => {
        if (i === now) return
        const down = i > now
        steps.forEach((s, k) => gsap.to(s, { autoAlpha: k === i ? 1 : 0, rotateX: k === i ? 0 : (k < i) === down ? 50 : -50, y: k === i ? 0 : k < i ? -60 : 60, duration: now < 0 ? 0 : 0.4, ease: 'power3.out', overwrite: true }))
        marks.forEach((m, k) => { m.style.opacity = k <= i ? 1 : 0.18 })
        now = i
      }
      show(0)
      ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { field.process = s.progress; show(Math.min(STEPS - 1, Math.round(shapeAt(s.progress)))) }, onRefresh: (s) => { field.process = s.progress } })
      ScrollTrigger.create({ trigger: el, start: 'top 70%', end: 'top top', onUpdate: (s) => on(s.progress), onRefresh: (s) => on(s.progress) })
      ScrollTrigger.create({ trigger: el, start: 'bottom bottom', end: 'bottom 45%', onUpdate: (s) => on(1 - s.progress), onRefresh: (s) => s.progress > 0 && on(1 - s.progress) })
      return () => { on(0); gsap.killTweensOf(steps); gsap.set(steps, { clearProps: 'all' }) }
    })
    mm.add(`not all and ${WIDE}`, () => { steps.forEach((s) => enter(s)) })
  })
  useEffect(() => () => { field.processOn = 0 }, [])
  return (
    <section ref={ref} id="process" className="relative scroll-mt-6 py-14 wide:h-[300vh] wide:scroll-mt-0 wide:py-0">
      <div className="wide:sticky wide:top-0 wide:flex wide:h-screen wide:items-center wide:overflow-hidden wide:pb-16 wide:pt-24">
        <div className="wrap stage3d">
          <div className="clear wide:max-w-[460px]">
            <h2 className="h-section process-title">How I work through a problem</h2>
            <div className="mt-4 hidden gap-1.5 wide:flex" aria-hidden="true">{PROCESS.map((p) => <span key={p.title} className="pmark h-1 flex-1 rounded-full bg-ink transition-opacity duration-300" />)}</div>
            <ol className="mt-7 grid gap-6 md:grid-cols-2 md:gap-8 wide:mt-6 wide:grid-cols-1 wide:gap-0">
              {PROCESS.map((p) => <li key={p.title} className="pstep flex gap-4 wide:block wide:[grid-area:1/1]"><Tile icon={p.icon} go className="wide:mb-5 wide:!h-14 wide:!w-14 wide:[&>svg]:h-7 wide:[&>svg]:w-7" /><div><h3 className="text-lg font-semibold leading-snug wide:font-head wide:text-5xl wide:tracking-[-0.03em]">{p.title}</h3><p className="mt-1 text-soft wide:mt-4 wide:text-lg">{p.text}</p></div></li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  const ref = useScene((el) => {
    const cards = gsap.utils.toArray('.ben', el)
    cards.forEach((c, i) => {
      enter(c, {}, c.parentElement)
      if (i < cards.length - 1 && window.matchMedia(WIDE).matches) gsap.to(c.firstChild, { scale: 0.93 + i * 0.02, rotateX: -6, ease: 'none', scrollTrigger: { trigger: cards[i + 1].parentElement, start: 'top 60%', end: 'top 20%', scrub: 0.5 } })
    })
    gsap.utils.toArray('.skill', el).forEach((s) => enter(s, { x: -24, y: 0, rotateX: 0 }))
  })
  return (
    <section ref={ref} className="wrap relative py-14 md:py-20">
      <Heading>What your team gets</Heading>
      <div className="mx-auto mt-10 grid max-w-[760px] gap-4 md:gap-5">
        {BENEFITS.map((b, i) => (
          <div key={b.title} className="stage3d wide:sticky" style={{ top: `calc(24vh + ${i * 26}px)` }}><div className="ben"><div className="card dotted flex gap-4 p-5 md:gap-7 md:p-9">
            <Tile icon={b.icon} go className="md:!h-14 md:!w-14" /><div><h3 className="font-head text-xl font-semibold leading-tight tracking-[-0.02em] md:text-[2rem]">{b.title}</h3><p className="mt-2 text-soft md:text-lg">{b.text}</p></div>
          </div></div></div>
        ))}
      </div>
      <div className="mx-auto max-w-[760px] pt-14 md:pt-24">
        <h2 className="font-head text-3xl font-semibold tracking-[-0.025em]">Tools I work with</h2>
        <dl className="mt-6 border-t border-line">{SKILLS.map(([k, v]) => <div key={k} className="skill grid gap-1 border-b border-line py-4 sm:grid-cols-[180px_1fr] sm:items-baseline"><dt className="font-medium">{k}</dt><dd className="flex flex-wrap gap-2 max-sm:mt-2">{v.map(([n, Logo]) => <span key={n} className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-1.5 text-[15px] shadow-card transition-transform hover:-translate-y-1"><Logo size={17} aria-hidden />{n}</span>)}</dd></div>)}</dl>
      </div>
    </section>
  )
}

function Education() {
  const ref = useScene((el) => {
    enter(el.querySelector('.degree'), {}, el.querySelector('.stage'))
  })
  return (
    <section ref={ref} id="education" className="wrap relative py-14 md:py-20">
      <Heading>Education</Heading>
      <div className="stage stage3d mt-8 md:mt-12"><div className="degree group/card card dotted flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:gap-8 md:p-10">
        <Tile icon={GraduationCap} go className="!h-16 !w-16 !rounded-2xl [&>svg]:h-8 [&>svg]:w-8" />
        <div className="flex-1"><h3 className="font-head text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-[2rem]">B.Sc. Computer Science</h3><p className="mt-2 text-lg text-soft">Ambrose Alli University, Ekpoma, Nigeria</p></div>
        <p className="text-lg font-medium">2020 – 2024</p>
      </div></div>
    </section>
  )
}

function Contact() {
  const ref = useScene((el) => {
    enter(el.querySelector('.ticket'), { rotateX: 34, scale: 0.9, y: 60 }, el)
    ScrollTrigger.create({ trigger: el, start: 'top 90%', end: 'top 30%', onUpdate: (s) => { field.end = s.progress }, onRefresh: (s) => { field.end = s.progress } })
  })
  useEffect(() => () => { field.end = 0 }, [])
  return (
    <section ref={ref} id="contact" className="stage3d relative">
      <div className="wrap pb-20 pt-6 md:pb-28">
        <div className="ticket relative">
          <div className="absolute inset-x-6 -bottom-3 top-6 rounded-3xl border border-line bg-white/70" aria-hidden="true" />
          <div className="card night dotted relative !rounded-3xl px-6 py-14 text-center md:py-24">
            {['left-5 top-5', 'right-5 top-5', 'left-5 bottom-5', 'right-5 bottom-5'].map((c) => <span key={c} className={`absolute h-3 w-3 rounded-full border border-[#4a4a50] ${c}`} aria-hidden="true" />)}
            <h2 className="h-section mx-auto max-w-[680px]">Tell me what’s not working. Let’s fix it.</h2>
            <p className="mx-auto mt-4 max-w-[460px] text-[#b9b9bf]">I’m open to full-time roles with companies and startups abroad. Send me the role, or the problem you’re hiring someone to solve.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3"><a href={MAILTO} className="btn bg-white text-ink"><Mail />Let’s talk</a><a href={RESUME} target="_blank" rel="noreferrer" className="btn border border-[#4a4a50] text-white">View my resume</a></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <section id="projects" className="relative scroll-mt-4 pt-14 md:pt-20"><div className="wrap"><Heading intro="Atlas is the one I’m working on now. The others are live.">What I’m building, and what I’ve shipped</Heading></div></section>
      <Atlas />
      <Projects />
      <Experience />
      <Problems />
      <Process />
      <Benefits />
      <Education />
      <Contact />
    </>
  )
}
