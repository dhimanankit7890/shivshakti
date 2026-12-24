import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Footer } from './components/Footer'
import { Contact } from './components/ContactSections'
import { Hero } from './components/Hero'
import { About, ServicesMarquee } from './components/IntroSections'
import { LogoLoader } from './components/LogoLoader'
import { Navbar } from './components/Navbar'
import { Portfolio, Services } from './components/WorkSections'
import { WhyChooseUs } from './components/ContactSections'
import { company } from './data/company'
import { projects } from './data/projects'
import { services } from './data/services'
import { useScrollReveals } from './hooks/useScrollReveals'

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
    let descriptionTag = document.querySelector('meta[name="description"]')
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }
    descriptionTag.content = description
    return () => {
      document.title = `${company.name} | Build. Promote. Grow.`
    }
  }, [title, description])
}

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const transitionDelay = window.setTimeout(() => {
      if (hash) {
        requestAnimationFrame(() => {
          document.querySelector(hash)?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          })
        })
      } else if (pathname !== '/') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }, 260)
    return () => window.clearTimeout(transitionDelay)
  }, [pathname, hash])
  return null
}

function HomePage({ ready }) {
  usePageMeta(`${company.name} | Build. Promote. Grow.`, company.description)
  useScrollReveals(ready)
  return (
    <main id="top">
      <Hero ready={ready} />
      <ServicesMarquee />
      <About />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Contact />
    </main>
  )
}

const sectionLabelClass =
  "flex items-center gap-[9px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent before:h-px before:w-[17px] before:bg-current before:content-[''] max-[560px]:text-[9px]"
const primaryButtonClass =
  'group inline-flex min-h-[51px] cursor-pointer items-center justify-center gap-[13px] rounded-full border border-transparent bg-foreground px-[23px] text-[12px] font-bold text-background transition-[transform,color,background-color,border-color] duration-[220ms] hover:-translate-y-[2px] hover:bg-accent hover:text-background max-[560px]:min-h-[47px] max-[560px]:px-[17px] max-[560px]:text-[10px]'
const backLinkClass =
  'group mb-[61px] inline-flex w-fit items-center gap-2 text-[11px] font-bold text-muted transition-[color,gap] duration-200 hover:gap-[11px] hover:text-accent max-[800px]:mb-12 max-[560px]:mb-[41px] max-[560px]:text-[10px]'
const iconHoverClass =
  'origin-center transition-[transform,scale,color] duration-200 group-hover:translate-x-[3px] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]'

function ServiceDetailPage({ ready }) {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  usePageMeta(
    service ? `${service.title} | ${company.name}` : `Page not found | ${company.name}`,
    service?.description || 'The page you are looking for could not be found.',
  )
  useScrollReveals(ready)
  if (!service) return <NotFound />
  return (
    <main className="min-h-[62vh]" id="top">
      <div className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pt-[66px] pb-[82px] max-[800px]:pt-12 max-[800px]:pb-[67px] max-[560px]:pt-9 max-[560px]:pb-[55px]">
        <Link className={backLinkClass} to="/#services">
          <ArrowLeft size={15} data-icon-shrink className="origin-center transition-[scale,color] duration-[240ms] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]" />
          All services
        </Link>
        <p className={`${sectionLabelClass} mb-[17px]`}>Our expertise · {service.number}</p>
        <h1 className="m-0 max-w-[880px] font-serif italic text-[clamp(54px,7.6vw,92px)] font-bold leading-[1.06] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(44px,11vw,62px)]">
          {service.title}<br />
          <span className="text-accent">for what&apos;s next.</span>
        </h1>
        <p className="mt-[22px] mb-[26px] max-w-[600px] font-sans font-semibold text-[13.5px] leading-[1.85] tracking-[0.06em] text-muted max-[560px]:my-4 max-[560px]:mb-[22px] max-[560px]:text-[12px]">
          {service.description}
        </p>
        <Link className={primaryButtonClass} to="/#contact">
          Tell us about your project <ArrowRight size={16} data-icon-shrink className={iconHoverClass} />
        </Link>
      </div>
      <section
        className="mx-auto grid w-[min(100%,var(--container))] grid-cols-[0.85fr_1.15fr] gap-16 bg-surface px-[var(--page-gutter)] py-20 max-[800px]:grid-cols-1 max-[800px]:gap-[30px] max-[800px]:py-[65px] max-[560px]:gap-[23px] max-[560px]:py-[54px]"
        aria-labelledby="deliverables-title"
      >
        <div data-reveal>
          <p className={`${sectionLabelClass} mb-5 max-[560px]:mb-[15px]`}>How we can help</p>
          <h2
            id="deliverables-title"
            className="m-0 font-serif italic text-[clamp(40px,4.5vw,58px)] font-bold leading-[1.1] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(36px,9.5vw,46px)]"
          >
            A thoughtful approach,<br />
            <span className="text-accent">from idea to impact.</span>
          </h2>
        </div>
        <div className="border-t border-border">
          {service.deliverables.map((item, index) => (
            <div
              className="group grid min-h-[62px] grid-cols-[45px_1fr_22px] items-center gap-3 border-b border-border max-[560px]:min-h-[57px] max-[560px]:grid-cols-[33px_1fr_18px] max-[560px]:gap-[9px]"
              data-reveal
              key={item}
            >
              <span className="text-[10px] font-extrabold text-accent">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="m-0 font-serif italic text-[19px] font-bold leading-[1.2] tracking-[0em] max-[560px]:text-[16px]">{item}</h3>
              <ArrowUpRight
                size={17}
                data-icon-shrink
                className="origin-center text-muted transition-[scale,color] duration-[240ms] group-hover:animate-icon-shrink group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pt-[84px] pb-[100px] text-center max-[560px]:pt-[60px] max-[560px]:pb-[72px]">
        <p className={`${sectionLabelClass} mb-5 justify-center max-[560px]:mb-[15px]`}>Let&apos;s make it happen</p>
        <h2 className="m-0 font-serif italic text-[clamp(48px,6vw,76px)] font-bold leading-[1.08] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]">
          Ready to get<br />
          <span className="text-accent">started?</span>
        </h2>
        <Link className={`${primaryButtonClass} mt-[25px]`} to="/#contact">
          Start a conversation <ArrowRight size={16} data-icon-shrink className={iconHoverClass} />
        </Link>
      </section>
    </main>
  )
}

function ProjectDetailPage({ ready }) {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageMeta(
    project ? `${project.title} concept | ${company.name}` : `Page not found | ${company.name}`,
    project?.description || 'The page you are looking for could not be found.',
  )
  useScrollReveals(ready)
  if (!project) return <NotFound />
  return (
    <main className="min-h-[62vh]" id="top">
      <div className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pt-[66px] pb-[82px] max-[800px]:pt-12 max-[800px]:pb-[67px] max-[560px]:pt-9 max-[560px]:pb-[55px]">
        <Link className={backLinkClass} to="/#projects">
          <ArrowLeft size={15} data-icon-shrink className="origin-center transition-[scale,color] duration-[240ms] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]" />
          All projects
        </Link>
        <p className={`${sectionLabelClass} mb-[17px]`}>{project.kind} · {project.category}</p>
        <h1 className="m-0 max-w-[880px] font-serif italic text-[clamp(54px,7.6vw,92px)] font-bold leading-[1.06] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(44px,11vw,62px)]">
          {project.title}<br />
          <span className="text-accent">project concept.</span>
        </h1>
        <p className="mt-[22px] mb-[26px] max-w-[600px] font-sans font-semibold text-[13.5px] leading-[1.85] tracking-[0.06em] text-muted max-[560px]:my-4 max-[560px]:mb-[22px] max-[560px]:text-[12px]">
          {project.description}
        </p>
        <span className="inline-flex rounded-full border border-border px-[13px] py-[10px] text-[10px] text-muted max-[560px]:items-start max-[560px]:text-[9px] max-[560px]:leading-[1.5]">
          This is a sample concept, not a completed client project.
        </span>
      </div>
      <figure className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pb-[50px] max-[560px]:pb-[35px]" data-reveal>
        <img
          className="block aspect-[1.7] max-h-[680px] w-full rounded-[21px] object-cover max-[560px]:aspect-[1.15] max-[560px]:rounded-[15px]"
          src={project.image}
          alt={project.imageAlt}
          decoding="async"
        />
        <figcaption className="mt-3 text-[10px] text-muted">{project.kind} · Shiv Shakti IT Solutions LLP</figcaption>
      </figure>
      <section className="mx-auto grid w-[min(100%,var(--container))] grid-cols-2 gap-12 px-[var(--page-gutter)] pt-[50px] pb-[77px] max-[800px]:gap-8 max-[560px]:grid-cols-1 max-[560px]:gap-[22px] max-[560px]:pt-[35px] max-[560px]:pb-[50px]">
        <div>
          <p className={`${sectionLabelClass} mb-5 max-[560px]:mb-[15px]`}>The approach</p>
          <h2 className="m-0 font-serif italic text-[clamp(40px,4.5vw,56px)] font-bold leading-[1.1] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(36px,9.5vw,46px)]">
            Good work begins<br />
            <span className="text-accent">with good questions.</span>
          </h2>
        </div>
        <div>
          <p className="m-0 font-sans font-semibold text-[13.5px] leading-[1.85] tracking-[0.06em] text-muted [text-wrap:pretty] max-[560px]:text-[12px]">{project.description}</p>
          <p className="mt-6 mb-[9px] text-[10px] font-extrabold uppercase tracking-[0.08em]">Services in this concept</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {project.services.map((item) => (
              <li className="rounded-full border border-border px-[11px] py-2 text-[10px] text-[#565656]" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pt-[84px] pb-[100px] text-center max-[560px]:pt-[60px] max-[560px]:pb-[72px]">
        <p className={`${sectionLabelClass} mb-5 justify-center max-[560px]:mb-[15px]`}>Your idea, next</p>
        <h2 className="m-0 font-serif italic text-[clamp(48px,6vw,76px)] font-bold leading-[1.08] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]">
          Have something<br />
          <span className="text-accent">in mind?</span>
        </h2>
        <Link className={`${primaryButtonClass} mt-[25px]`} to="/#contact">
          Let&apos;s talk <ArrowRight size={16} data-icon-shrink className={iconHoverClass} />
        </Link>
      </section>
    </main>
  )
}

function NotFound() {
  return (
    <main
      className="flex min-h-[62vh] flex-col items-center justify-center px-[var(--page-gutter)] py-[70px] text-center max-[560px]:min-h-[57vh]"
      id="top"
    >
      <p className={`${sectionLabelClass} mb-5 justify-center max-[560px]:mb-[15px]`}>That page wandered off</p>
      <h1 className="m-0 max-w-[900px] font-serif italic text-[clamp(52px,7.5vw,88px)] font-bold leading-[1.06] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(44px,11vw,62px)]">
        Let&apos;s get you<br />
        <span className="text-accent">back on track.</span>
      </h1>
      <Link className={`${primaryButtonClass} mt-[25px]`} to="/">
        Back to home <ArrowRight size={16} data-icon-shrink className={iconHoverClass} />
      </Link>
    </main>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [loaderDone, setLoaderDone] = useState(false)
  const reduceMotion = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), reduceMotion ? 350 : 5000)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  useEffect(() => {
    const lockClasses = ['overflow-hidden', 'h-[100dvh]']
    const rootElements = [document.documentElement, document.body]
    if (!loaderDone) {
      rootElements.forEach((el) => el.classList.add(...lockClasses))
    } else {
      rootElements.forEach((el) => el.classList.remove(...lockClasses))
    }
    return () => {
      rootElements.forEach((el) => el.classList.remove(...lockClasses))
    }
  }, [loaderDone])

  return (
    <>
      <AnimatePresence onExitComplete={() => setLoaderDone(true)}>
        {loading && <LogoLoader key="loader" />}
      </AnimatePresence>
      <div className="min-h-[100dvh] bg-background border-none outline-none" aria-hidden={loading}>
        <ScrollToHash />
        <Navbar />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: 0.24 }}>
            <Routes location={location}>
              <Route path="/" element={<HomePage ready={!loading} />} />
              <Route path="/services/:slug" element={<ServiceDetailPage ready={!loading} />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage ready={!loading} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
        <Footer />
      </div>
      <Toaster position="bottom-right" toastOptions={{ duration: 4500, style: { fontFamily: 'Manrope, sans-serif', borderRadius: '14px' } }} />
    </>
  )
}
