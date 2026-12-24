import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveals(ready = true) {
  useEffect(() => {
    if (!ready) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,willChange',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          },
        )
      })

      gsap.utils.toArray('main [data-icon-shrink], footer [data-icon-shrink]').forEach((icon) => {
        if (icon.closest('.hero') || icon.closest('.marquee-window')) return
        gsap.fromTo(icon,
          { scale: 1.32, autoAlpha: 0 },
          {
            keyframes: [
              { scale: 0.84, autoAlpha: 1, duration: 0.28, ease: 'power2.in' },
              { scale: 1, autoAlpha: 1, duration: 0.26, ease: 'power2.out' },
            ],
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: icon, start: 'top 92%', once: true },
          },
        )
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    const refreshTimer = window.setTimeout(refresh, 150)
    window.addEventListener('load', refresh, { once: true })

    return () => {
      window.clearTimeout(refreshTimer)
      window.removeEventListener('load', refresh)
      context.revert()
    }
  }, [ready])
}
