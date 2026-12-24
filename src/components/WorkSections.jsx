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
    <section
      className="mx-auto w-[min(100%,var(--container))] bg-surface px-[var(--page-gutter)] pt-[104px] pb-[112px] max-[800px]:pt-[78px] max-[800px]:pb-[84px] max-[560px]:pt-16 max-[560px]:pb-[68px]"
      id="services"
      aria-labelledby="services-title"
    >
      <div
        className="mb-[42px] flex items-end justify-between gap-12 max-[800px]:mb-[30px] max-[800px]:flex-col max-[800px]:items-start max-[800px]:gap-[13px]"
        data-reveal
      >
        <div>
          <p className="mb-4 flex items-center gap-[9px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent before:h-px before:w-[17px] before:bg-current before:content-[''] max-[560px]:mb-[15px] max-[560px]:text-[9px]">
            What we do
          </p>
          <h2
            id="services-title"
            className="m-0 font-serif italic text-[clamp(42px,4.9vw,66px)] font-bold leading-[1.1] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]"
          >
            Everything Your Business<br />
            <span className="text-accent">Needs to Grow.</span>
          </h2>
        </div>
        <p className="mb-[6px] max-w-[360px] font-sans font-semibold text-[12px] leading-[1.8] tracking-[0.06em] text-muted max-[800px]:max-w-[510px] max-[560px]:text-[11px]">
          Good work starts with a clear understanding of what you need. We bring the right mix of craft and expertise to help you move forward.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-[15px] max-[800px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-[11px]">
        {services.map((service) => {
          const Icon = serviceIcons[service.icon]
          return (
            <article
              className="group/card relative flex min-h-[370px] flex-col rounded-[22px] border border-border bg-background px-6 pt-6 pb-[23px] transition-[border-color,transform] duration-[250ms] hover:-translate-y-1 hover:border-accent/42 max-[1050px]:px-[18px] max-[1050px]:py-[22px] max-[800px]:min-h-[340px] max-[560px]:min-h-0 max-[560px]:rounded-[17px] max-[560px]:p-[19px]"
              key={service.slug}
              data-reveal
            >
              <div className="mb-[31px] flex items-center justify-between max-[560px]:mb-[22px]">
                <span className="text-[11px] font-bold tracking-[0.06em] text-[#9a9a9a]">{service.number}</span>
                <Icon
                  className="origin-center text-accent transition-[scale,color] duration-[240ms] group-hover/card:animate-icon-shrink"
                  size={25}
                  strokeWidth={1.5}
                  data-icon-shrink
                  aria-hidden="true"
                />
              </div>
              <h3 className="m-0 font-serif italic text-[27px] font-bold leading-[1.15] tracking-[-0.005em]">{service.title}</h3>
              <p className="mt-[9px] mb-4 min-h-[45px] font-sans font-semibold text-[11.5px] leading-[1.75] tracking-[0.055em] text-muted max-[560px]:min-h-0">
                {service.shortDescription}
              </p>
              <ul className="m-0 mb-[29px] flex list-none flex-wrap gap-x-[13px] gap-y-2 p-0 max-[560px]:mb-[19px]">
                {service.deliverables.slice(0, 4).map((item) => (
                  <li className="text-[10px] leading-[1.5] text-[#626262] before:mr-[6px] before:text-accent before:content-['·']" key={item}>
                    {item}
                  </li>
                ))}
                <li className="text-[10px] font-bold leading-[1.5] text-accent before:mr-0 before:content-['']">
                  + {service.deliverables.length - 4} more capabilities
                </li>
              </ul>
              <Link
                className="group/link mt-auto inline-flex h-10 w-10 items-center justify-center self-end rounded-full border border-border bg-background transition-[border-color,background,color,transform] duration-200 hover:rotate-45 hover:border-accent hover:bg-accent hover:text-background"
                to={`/services/${service.slug}`}
                aria-label={`Explore ${service.title}`}
              >
                <ArrowUpRight
                  size={19}
                  data-icon-shrink
                  className="origin-center transition-[scale,color] duration-[240ms] group-hover/link:animate-icon-shrink group-active/link:animate-none group-active/link:scale-[0.74]"
                  aria-hidden="true"
                />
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
    <section
      className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pt-[104px] pb-[116px] max-[800px]:pt-[78px] max-[800px]:pb-[84px] max-[560px]:pt-16 max-[560px]:pb-[68px]"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div
        className="mb-[25px] flex items-end justify-between gap-12 max-[800px]:flex-col max-[800px]:items-start max-[800px]:gap-[13px]"
        data-reveal
      >
        <div>
          <p className="mb-4 flex items-center gap-[9px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent before:h-px before:w-[17px] before:bg-current before:content-[''] max-[560px]:mb-[15px] max-[560px]:text-[9px]">
            Our work
          </p>
          <h2
            id="projects-title"
            className="m-0 font-serif italic text-[clamp(42px,4.9vw,66px)] font-bold leading-[1.1] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]"
          >
            Selected Projects.
          </h2>
        </div>
        <p className="mb-[6px] max-w-[360px] font-sans font-semibold text-[12px] leading-[1.8] tracking-[0.06em] text-muted max-[800px]:max-w-[510px] max-[560px]:text-[11px]">
          A glimpse of what thoughtful digital experiences can look like. These clearly marked concepts show our approach.
        </p>
      </div>
      <div className="mb-[27px] flex flex-wrap gap-2 max-[560px]:mb-5 max-[560px]:gap-[7px]" role="group" aria-label="Filter concept projects">
        {projectFilters.map((item) => {
          const active = filter === item.value
          return (
            <button
              className={`min-h-[36px] cursor-pointer rounded-full border px-[15px] text-[10px] font-semibold transition-[color,background,border-color] duration-200 hover:border-accent max-[560px]:min-h-[34px] max-[560px]:px-3 max-[560px]:text-[9px] ${
                active
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-background text-[#585858]'
              }`}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.value)}
              key={item.value}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-9 max-[560px]:grid-cols-1 max-[560px]:gap-[27px]" aria-live="polite">
        {visibleProjects.map((project) => (
          <article className="group/project" key={project.slug} data-reveal>
            <Link
              className="relative block aspect-[1.42] overflow-hidden rounded-[18px] bg-surface max-[560px]:aspect-[1.24] max-[560px]:rounded-[15px]"
              to={`/projects/${project.slug}`}
              aria-label={`View ${project.title} concept project`}
            >
              <img
                className="h-full w-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover/project:scale-[1.035]"
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <span className="absolute top-[15px] left-[15px] rounded-full border border-white/60 bg-white/88 px-[11px] py-2 text-[9px] font-bold text-[#424242] backdrop-blur-[8px]">
                Concept project
              </span>
              <span className="absolute right-[15px] bottom-[15px] inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-white/93 transition-[border-color,background,color,transform] duration-200 group-hover/project:rotate-45 group-hover/project:border-accent group-hover/project:bg-accent group-hover/project:text-background">
                <ArrowUpRight
                  size={20}
                  data-icon-shrink
                  className="origin-center transition-[scale,color] duration-[240ms] group-hover/project:animate-icon-shrink"
                  aria-hidden="true"
                />
              </span>
            </Link>
            <div className="flex items-end justify-between gap-4 px-px pt-[15px] max-[560px]:items-start">
              <div>
                <h3 className="m-0 font-serif italic text-[23px] font-bold leading-[1.15] tracking-[-0.005em] max-[560px]:text-[20px]">{project.title}</h3>
                <p className="mt-[5px] mb-0 font-sans font-semibold text-[10px] tracking-[0.06em] text-muted">{project.category}</p>
              </div>
              <Link
                className="group/text inline-flex items-center gap-[7px] whitespace-nowrap text-[10px] font-bold text-[#565656] transition-colors duration-200 hover:text-accent max-[560px]:pt-[2px] max-[560px]:text-[9px]"
                to={`/projects/${project.slug}`}
              >
                View project{' '}
                <ArrowRight
                  size={14}
                  data-icon-shrink
                  className="origin-center transition-[transform,scale] duration-200 group-hover/text:translate-x-[3px] group-hover/text:animate-icon-shrink group-active/text:animate-none group-active/text:scale-[0.74]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
