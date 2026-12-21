import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, Code2, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { projects } from '../data/projects'

const serviceIcons = { chart: ChartNoAxesCombined, code: Code2, sparkles: Sparkles }
const projectFilters = [
  { label: 'All work', value: 'all' },
  { label: 'E-commerce', value: 'ecommerce' },
  { label: 'Mobile & apps', value: 'mobile' },
  { label: 'Identity', value: 'identity' },
]

function matchesFilter(project, filter) {
  if (filter === 'all') return true
  if (filter === 'ecommerce') return project.slug === 'nira-botanics'
  if (filter === 'mobile') return project.slug === 'artha-mobile'
  return project.slug === 'aangan-studio'
}

export function Services() {
  return (
    <section className="services-section section-pad" id="services" aria-labelledby="services-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="section-label">What we do</p>
          <h2 id="services-title">Everything Your Business<br /><span>Needs to Grow.</span></h2>
        </div>
        <p className="section-aside">Good work starts with a clear understanding of what you need. We bring the right mix of craft and expertise to help you move forward.</p>
      </div>
      <div className="services-grid">
        {services.map((service) => {
          const Icon = serviceIcons[service.icon]
          return (
            <article className="service-card" key={service.slug} data-reveal>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <Icon className="service-icon" size={25} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3>{service.title}</h3>
              <p className="service-summary">{service.shortDescription}</p>
              <ul className="service-list">
                {service.deliverables.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                <li className="service-more">+ {service.deliverables.length - 4} more capabilities</li>
              </ul>
              <Link className="round-link" to={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Portfolio() {
  const [filter, setFilter] = useState('all')
  const visibleProjects = useMemo(() => projects.filter((project) => matchesFilter(project, filter)), [filter])

  return (
    <section className="portfolio-section section-pad" id="projects" aria-labelledby="projects-title">
      <div className="section-heading portfolio-heading" data-reveal>
        <div>
          <p className="section-label">Our work</p>
          <h2 id="projects-title">Selected Projects.</h2>
        </div>
        <p className="section-aside">A glimpse of what thoughtful digital experiences can look like. These clearly marked concepts show our approach.</p>
      </div>
      <div className="project-filters" role="group" aria-label="Filter concept projects">
        {projectFilters.map((item) => (
          <button
            className={`filter-chip ${filter === item.value ? 'is-active' : ''}`}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            key={item.value}
          >{item.label}</button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.slug} data-reveal>
            <Link className="project-image-link" to={`/projects/${project.slug}`} aria-label={`View ${project.title} concept project`}>
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span className="concept-tag">Concept project</span>
              <span className="project-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
            </Link>
            <div className="project-meta">
              <div><h3>{project.title}</h3><p>{project.category}</p></div>
              <Link className="project-text-link" to={`/projects/${project.slug}`}>View project <ArrowRight size={14} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
