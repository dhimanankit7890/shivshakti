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

function HomePage() {
  usePageMeta(`${company.name} | Build. Promote. Grow.`, company.description)
  useScrollReveals()
  return (
    <main id="top">
      <Hero />
      <ServicesMarquee />
      <About />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Contact />
    </main>
  )
}

function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  usePageMeta(
    service ? `${service.title} | ${company.name}` : `Page not found | ${company.name}`,
    service?.description || 'The page you are looking for could not be found.',
  )
  useScrollReveals()
  if (!service) return <NotFound />
  return (
    <main className="detail-page" id="top">
      <div className="detail-hero section-pad">
        <Link className="back-link" to="/#services"><ArrowLeft size={15} /> All services</Link>
        <p className="section-label">Our expertise · {service.number}</p>
        <h1>{service.title}<br /><span>for what&apos;s next.</span></h1>
        <p className="detail-intro">{service.description}</p>
        <Link className="button button-dark" to="/#contact">Tell us about your project <ArrowRight size={16} /></Link>
      </div>
      <section className="detail-content section-pad" aria-labelledby="deliverables-title">
        <div className="detail-content-heading" data-reveal>
          <p className="section-label">How we can help</p>
          <h2 id="deliverables-title">A thoughtful approach,<br /><span>from idea to impact.</span></h2>
        </div>
        <div className="deliverables-list">
          {service.deliverables.map((item, index) => (
            <div className="deliverable" data-reveal key={item}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item}</h3><ArrowUpRight size={17} aria-hidden="true" /></div>
          ))}
        </div>
      </section>
      <section className="detail-cta section-pad"><p className="section-label">Let&apos;s make it happen</p><h2>Ready to get<br /><span>started?</span></h2><Link className="button button-dark" to="/#contact">Start a conversation <ArrowRight size={16} /></Link></section>
    </main>
  )
}

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageMeta(
    project ? `${project.title} concept | ${company.name}` : `Page not found | ${company.name}`,
    project?.description || 'The page you are looking for could not be found.',
  )
  useScrollReveals()
  if (!project) return <NotFound />
  return (
    <main className="detail-page project-detail-page" id="top">
      <div className="detail-hero section-pad">
        <Link className="back-link" to="/#projects"><ArrowLeft size={15} /> All projects</Link>
        <p className="section-label">{project.kind} · {project.category}</p>
        <h1>{project.title}<br /><span>project concept.</span></h1>
        <p className="detail-intro">{project.description}</p>
        <span className="concept-notice">This is a sample concept, not a completed client project. all</span>
      </div>
      <figure className="project-detail-image section-pad" data-reveal><img src={project.image} alt={project.imageAlt} /><figcaption>{project.kind} · Shiv Shakti IT Solutions LLP</figcaption></figure>
      <section className="project-detail-summary section-pad"><div><p className="section-label">The approach</p><h2>Good work begins<br /><span>with good questions.</span></h2></div><div><p className="body-copy">{project.description}</p><p className="project-services-label">Services in this concept</p><ul>{project.services.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
      <section className="detail-cta section-pad"><p className="section-label">Your idea, next</p><h2>Have something<br /><span>in mind?</span></h2><Link className="button button-dark" to="/#contact">Let&apos;s talk <ArrowRight size={16} /></Link></section>
    </main>
  )
}

function NotFound() {
  return <main className="not-found" id="top"><p className="section-label">That page wandered off</p><h1>Let&apos;s get you<br /><span>back on track.</span></h1><Link className="button button-dark" to="/">Back to home <ArrowRight size={16} /></Link></main>
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const reduceMotion = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), reduceMotion ? 350 : 1650)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <>
      <AnimatePresence>{loading && <LogoLoader key="loader" />}</AnimatePresence>
      <ScrollToHash />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: 0.24 }}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
      <Toaster position="bottom-right" toastOptions={{ duration: 4500, style: { fontFamily: 'Manrope, sans-serif', borderRadius: '14px' } }} />
    </>
  )
}
