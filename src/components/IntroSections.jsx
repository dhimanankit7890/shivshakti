import { useEffect, useRef } from 'react'
import { ArrowRight, Asterisk, Code2, Megaphone, MousePointer2, Search, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../data/company'

const specialties = [
  { label: 'Digital Marketing', icon: Megaphone },
  { label: 'Web Development', icon: Code2 },
  { label: 'SEO', icon: Search },
  { label: 'Graphic Design', icon: Asterisk },
  { label: 'App Development', icon: Smartphone },
  { label: 'UI/UX Design', icon: MousePointer2 },
]

export function ServicesMarquee() {
  const trackRef = useRef(null)
  const firstHalfRef = useRef(null)
  const isPausedRef = useRef(false)
  const offsetRef = useRef(0)

  const pause = () => {
    isPausedRef.current = true
  }

  const play = () => {
    isPausedRef.current = false
  }

  useEffect(() => {
    const track = trackRef.current
    const firstHalf = firstHalfRef.current
    if (!track || !firstHalf) return undefined

    let frameId = 0
    let lastTime = performance.now()
    let halfWidth = firstHalf.getBoundingClientRect().width
    const speedPxPerSec = 55

    const measure = () => {
      halfWidth = firstHalf.getBoundingClientRect().width
    }

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(firstHalf)
    window.addEventListener('resize', measure, { passive: true })
    window.addEventListener('pointerup', play, { passive: true })
    window.addEventListener('pointercancel', play, { passive: true })
    window.addEventListener('touchend', play, { passive: true })
    window.addEventListener('touchcancel', play, { passive: true })

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (!isPausedRef.current && halfWidth > 0) {
        offsetRef.current += speedPxPerSec * dt
        if (offsetRef.current >= halfWidth) {
          offsetRef.current -= halfWidth
        }
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frameId)
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointerup', play)
      window.removeEventListener('pointercancel', play)
      window.removeEventListener('touchend', play)
      window.removeEventListener('touchcancel', play)
    }
  }, [])

  return (
    <section
      className="overflow-hidden border-y border-border bg-surface pt-[17px] pb-[21px] max-[560px]:pt-[15px] max-[560px]:pb-[18px]"
      aria-label="Complete IT and digital solutions"
    >
      <p className="mb-[14px] text-center font-sans font-semibold text-[10px] uppercase tracking-[0.12em] text-muted">
        Complete IT &amp; Digital Solutions
      </p>
      <div
        data-marquee
        className="w-full overflow-hidden select-none touch-pan-y cursor-pointer [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') pause()
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') play()
        }}
        onPointerDown={pause}
        onPointerUp={play}
        onPointerCancel={play}
        onTouchStart={pause}
        onTouchEnd={play}
        onTouchCancel={play}
      >
        <div
          ref={trackRef}
          className="flex w-max flex-nowrap items-center will-change-transform"
        >
          {[0, 1].map((half) => (
            <div
              ref={half === 0 ? firstHalfRef : undefined}
              className="flex flex-none flex-nowrap items-center"
              key={half}
              aria-hidden={half === 1}
            >
              {[0, 1].map((repeat) =>
                specialties.map(({ label, icon: Icon }) => (
                  <span
                    className="group inline-flex flex-none items-center gap-3 whitespace-nowrap px-[31px] text-[12px] font-semibold tracking-[0.04em] text-[#474747] max-[560px]:gap-[9px] max-[560px]:px-5 max-[560px]:text-[10px]"
                    key={`${half}-${repeat}-${label}`}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      data-icon-shrink
                      className="shrink-0 origin-center text-accent transition-transform duration-200 group-hover:scale-75"
                      aria-hidden="true"
                    />
                    {label}
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section
      className="mx-auto grid min-h-[560px] w-[min(100%,var(--container))] grid-cols-[1fr_1.02fr] items-center gap-[clamp(2.5rem,8vw,8rem)] px-[var(--page-gutter)] pt-[106px] pb-[112px] max-[1050px]:gap-12 max-[800px]:grid-cols-1 max-[800px]:gap-[34px] max-[800px]:pt-[78px] max-[800px]:pb-[82px] max-[560px]:gap-[27px] max-[560px]:pt-16 max-[560px]:pb-[68px]"
      id="about"
      aria-labelledby="about-title"
    >
      <div data-reveal>
        <p className="mb-5 flex items-center gap-[9px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent before:h-px before:w-[17px] before:bg-current before:content-[''] max-[560px]:mb-[15px] max-[560px]:text-[9px]">
          About us
        </p>
        <h2
          id="about-title"
          className="m-0 font-serif italic text-[clamp(42px,4.9vw,66px)] font-bold leading-[1.1] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]"
        >
          Turning Ideas Into<br />
          <span className="text-accent">Digital Experiences.</span>
        </h2>
        <p className="mt-[21px] mb-0 font-sans font-semibold text-[13px] leading-[1.9] tracking-[0.06em] text-muted [text-wrap:pretty] max-[560px]:text-[12px]">
          {company.name} combines technology, creativity, and strategy to help businesses establish a strong digital presence. From development to digital marketing and design, we provide complete solutions under one roof.
        </p>
        <Link
          className="group mt-[25px] inline-flex w-fit items-center gap-[9px] border-b border-accent/45 pb-1 text-[12px] font-bold transition-[gap,color] duration-200 hover:gap-[13px] hover:text-accent"
          to="/#contact"
        >
          Let&apos;s get to know each other{' '}
          <ArrowRight
            size={16}
            data-icon-shrink
            className="origin-center transition-[scale,color] duration-[240ms] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
            aria-hidden="true"
          />
        </Link>
      </div>
      <figure className="relative m-0" data-reveal>
        <img
          className="block h-[350px] w-full rounded-[20px] object-cover max-[1050px]:h-[320px] max-[800px]:h-[clamp(260px,53vw,380px)] max-[560px]:h-[250px] max-[560px]:rounded-[16px]"
          src="/images/studio-team.png"
          alt="A collaborative team sharing ideas in a bright creative studio"
          loading="lazy"
          decoding="async"
        />
        <figcaption className="absolute right-4 bottom-[15px] left-4 flex items-center gap-2 rounded-[12px] border border-white/55 bg-white/88 px-[14px] py-3 text-[10px] font-bold text-[#414141] backdrop-blur-[12px] max-[560px]:right-[10px] max-[560px]:bottom-[10px] max-[560px]:left-[10px] max-[560px]:px-[11px] max-[560px]:py-[10px] max-[560px]:text-[9px]">
          <span className="h-[7px] w-[7px] rounded-full bg-accent" />
          Thoughtful work. Built together.
        </figcaption>
      </figure>
    </section>
  )
}
