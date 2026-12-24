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
  return (
    <section
      className="overflow-hidden border-y border-border bg-surface pt-[17px] pb-[21px] max-[560px]:pt-[15px] max-[560px]:pb-[18px]"
      aria-label="Complete IT and digital solutions"
    >
      <p className="mb-[14px] text-center text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
        Complete IT &amp; Digital Solutions
      </p>
      <div className="marquee-window group/marquee overflow-hidden">
        <div className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div className="flex flex-none items-center" key={copy} aria-hidden={copy === 1}>
              {specialties.map(({ label, icon: Icon }, index) => (
                <span
                  className="group inline-flex items-center gap-3 whitespace-nowrap px-[31px] text-[12px] font-semibold text-[#474747] max-[560px]:gap-[9px] max-[560px]:px-5 max-[560px]:text-[10px]"
                  key={label}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    data-icon-shrink
                    style={{ animationDelay: `${(index % 3) * 0.45}s` }}
                    className="origin-center animate-icon-breathe-shrink text-accent transition-[scale,color] duration-[240ms] group-hover:animate-icon-shrink"
                    aria-hidden="true"
                  />
                  {label}
                </span>
              ))}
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
