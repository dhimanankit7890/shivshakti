import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../data/company'
import { services } from '../data/services'
import { socialLinks } from '../data/socialLinks'

export function Footer() {
  const activeSocials = socialLinks.filter((social) => social.href)
  return (
    <footer className="mx-auto w-[min(100%,var(--container))] px-[var(--page-gutter)] pt-[57px] pb-[18px] max-[560px]:pt-[42px]">
      <div className="grid grid-cols-[1.5fr_0.75fr_0.85fr_1fr] gap-[clamp(1.5rem,4vw,4rem)] pb-11 max-[1050px]:grid-cols-[1.25fr_0.75fr_0.9fr_1fr] max-[1050px]:gap-[1.7rem] max-[800px]:grid-cols-[1.15fr_1fr] max-[800px]:gap-y-9 max-[560px]:grid-cols-2 max-[560px]:gap-x-[17px] max-[560px]:gap-y-[29px] max-[560px]:pb-8">
        <div className="max-[560px]:col-span-full">
          <Link
            className="group flex min-w-[174px] items-center gap-3 max-[1050px]:min-w-[150px] max-[800px]:min-w-0"
            to="/"
            aria-label={`${company.name} home`}
          >
            <img
              src="/images/logo-mark.png"
              alt="Shiv Shakti logo"
              className="h-[46px] w-[46px] shrink-0 rounded-full object-cover shadow-[0_4px_14px_rgb(1_24_62/18%)] transition-transform duration-200 group-hover:scale-95"
              decoding="async"
            />
            <span className="flex flex-col items-start justify-center gap-0 leading-[1.08]">
              <span className="font-serif italic text-[24px] font-bold tracking-[-0.01em] text-foreground max-[560px]:text-[22px]">
                Shiv Shakti
              </span>
              <span className="mt-[2px] font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-muted max-[560px]:text-[8px]">
                IT Solutions LLP
              </span>
            </span>
          </Link>
          <p className="mt-[15px] mb-0 max-w-[260px] text-[11px] leading-[1.75] text-muted max-[560px]:max-w-[340px]">
            {company.description}
          </p>
          {activeSocials.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-[15px]" aria-label="Social media">
              {activeSocials.map(({ label, href }) => (
                <a
                  className="group inline-flex items-center gap-1 text-[10px] font-bold text-[#565656] transition-colors duration-200 hover:text-accent"
                  href={href}
                  key={label}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit us on ${label}`}
                >
                  {label}
                  <ArrowUpRight
                    size={13}
                    data-icon-shrink
                    className="origin-center transition-[scale] duration-[240ms] group-hover:animate-icon-shrink"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col items-start gap-[11px] max-[560px]:gap-[9px]">
          <h2 className="mt-[3px] mb-[5px] font-sans not-italic text-[10px] font-extrabold uppercase tracking-[0.12em]">Explore</h2>
          <Link className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]" to="/#about">About us</Link>
          <Link className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]" to="/#services">Our services</Link>
          <Link className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]" to="/#projects">Selected work</Link>
          <Link className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]" to="/#contact">Get in touch</Link>
        </div>
        <div className="flex flex-col items-start gap-[11px] max-[560px]:gap-[9px]">
          <h2 className="mt-[3px] mb-[5px] font-sans not-italic text-[10px] font-extrabold uppercase tracking-[0.12em]">What we do</h2>
          {services.map((service) => (
            <Link
              className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]"
              to={`/services/${service.slug}`}
              key={service.slug}
            >
              {service.title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col items-start gap-[11px] max-[560px]:gap-[9px]">
          <h2 className="mt-[3px] mb-[5px] font-sans not-italic text-[10px] font-extrabold uppercase tracking-[0.12em]">Say hello</h2>
          <a
            className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]"
            href={`mailto:${company.email}`}
          >
            {company.email}
          </a>
          {company.phones.map((phone) => (
            <a
              className="text-[10px] leading-[1.7] text-muted transition-colors hover:text-accent max-[560px]:text-[9px]"
              href={`tel:${phone.replaceAll(' ', '')}`}
              key={phone}
            >
              {phone}
            </a>
          ))}
          <p className="m-0 max-w-[190px] text-[10px] leading-[1.7] text-muted max-[560px]:text-[9px]">
            {company.address}
          </p>
        </div>
      </div>
      <div className="flex min-h-[52px] items-center justify-between gap-4 border-t border-border">
        <p className="m-0 text-[9px] text-muted max-[560px]:max-w-[210px] max-[560px]:text-[8px] max-[560px]:leading-[1.5]">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
        <span className="text-[9px] font-bold tracking-[0.04em] text-foreground max-[560px]:hidden">
          {company.tagline}
        </span>
        <a
          className="group inline-flex h-[33px] w-[33px] items-center justify-center rounded-full border border-border transition-[border-color,color,transform] duration-200 hover:-translate-y-[2px] hover:border-accent hover:text-accent"
          href="#top"
          aria-label="Back to top"
        >
          <ArrowUp
            size={16}
            data-icon-shrink
            className="origin-center transition-[scale] duration-[240ms] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
          />
        </a>
      </div>
    </footer>
  )
}
