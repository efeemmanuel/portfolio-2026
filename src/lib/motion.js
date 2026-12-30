import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export const MOTION = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
let lenis = null

export function startMotion() {
  if (!MOTION) return
  document.documentElement.classList.add('motion')
  history.scrollRestoration = 'manual'
  lenis = new Lenis({ lerp: 0.09 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}

export function goTo(target, instant = false) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(el ?? 0, { immediate: instant, force: true, duration: 1.6 })
  } else if (el?.scrollIntoView) el.scrollIntoView()
  else window.scrollTo(0, 0)
}

/** Runs a scene's animations inside its own element and cleans them up with it. Does nothing for reduced motion. */
export function useScene(build) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (!MOTION) return
    const ctx = gsap.context(() => build(ref.current), ref)
    return () => ctx.revert()
  }, [])
  return ref
}

export { gsap, ScrollTrigger }
