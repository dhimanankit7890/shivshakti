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
    <section className="marquee-section" aria-label="Complete IT and digital solutions">
      <p className="marquee-caption">Complete IT &amp; Digital Solutions</p>
      <div className="marquee-window">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
              {specialties.map(({ label, icon: Icon }) => (
                <span className="marquee-item" key={label}>
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />{label}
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
    <section className="about-section section-pad" id="about" aria-labelledby="about-title">
      <div className="about-copy" data-reveal>
        <p className="section-label">About us</p>
        <h2 id="about-title">Turning Ideas Into<br /><span>Digital Experiences.</span></h2>
        <p className="body-copy">{company.name} combines technology, creativity, and strategy to help businesses establish a strong digital presence. From development to digital marketing and design, we provide complete solutions under one roof.</p>
        <Link className="text-link" to="/#contact">Let&apos;s get to know each other <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <figure className="about-visual" data-reveal>
        <img src="/images/studio-team.png" alt="A collaborative team sharing ideas in a bright creative studio" loading="lazy" />
        <figcaption><span className="caption-dot" />Thoughtful work. Built together.</figcaption>
      </figure>
    </section>
  )
}
