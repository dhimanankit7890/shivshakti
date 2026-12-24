import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, Menu, X } from 'lucide-react'
import { company } from '../data/company'
import { navigation } from '../data/navigation'
import { services } from '../data/services'

function BrandLink() {
  return (
    <Link
      className="group flex min-w-[174px] items-center gap-[11px] max-[1050px]:min-w-[150px] max-[800px]:min-w-0"
      to="/"
      aria-label={`${company.name} home`}
    >
      <img
        src="/images/logo-mark.png"
        alt="Shiv Shakti logo"
        className="h-[42px] w-[42px] shrink-0 rounded-full object-cover shadow-[0_4px_14px_rgb(1_24_62/18%)] transition-transform duration-200 group-hover:scale-95 max-[560px]:h-[38px] max-[560px]:w-[38px]"
        decoding="async"
      />
      <span className="flex flex-col items-start justify-center gap-0 leading-[1.08]">
        <span className="font-serif italic text-[22px] font-bold tracking-[-0.01em] text-foreground max-[560px]:text-[20px]">
          Shiv Shakti
        </span>
        <span className="mt-[2px] font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-muted max-[560px]:text-[7.5px]">
          IT Solutions LLP
        </span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setServicesOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const navLinkClass =
    'group relative inline-flex cursor-pointer items-center gap-[5px] border-0 bg-transparent py-[13px] text-[12px] font-semibold text-[#454545] transition-colors duration-200 after:absolute after:right-0 after:bottom-[7px] after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-[240ms] after:content-[\'\'] hover:text-foreground hover:after:scale-x-100'

  return (
    <header className="sticky top-4 z-20 mx-auto mt-4 w-[min(calc(100%-2*var(--page-gutter)),1200px)] max-[800px]:top-3 max-[800px]:mt-3 max-[560px]:top-2 max-[560px]:mt-[9px]">
      <nav
        className="flex min-h-[72px] items-center justify-between gap-6 rounded-full border border-accent/15 bg-white/90 py-0 pr-[10px] pl-[26px] shadow-[0_10px_32px_rgb(255_121_0/5%),0_5px_18px_rgb(17_17_17/3%)] backdrop-blur-[18px] transition-[background-color,box-shadow] duration-[250ms] max-[1050px]:gap-4 max-[1050px]:pl-[22px] max-[800px]:min-h-[64px] max-[800px]:pr-[9px] max-[800px]:pl-5 max-[560px]:min-h-[60px] max-[560px]:pl-[17px]"
        aria-label="Main navigation"
      >
        <BrandLink />
        <div className="flex items-center gap-[clamp(1rem,2.2vw,2rem)] max-[1050px]:gap-[1.1rem] max-[800px]:hidden">
          {navigation.map((item) => (
            <Link key={item.label} className={navLinkClass} to={item.href}>{item.label}</Link>
          ))}
          <div className="relative">
            <button
              className={navLinkClass}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Explore{' '}
              <ArrowDown
                size={13}
                data-icon-shrink
                className="origin-center transition-[scale,color] duration-[240ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <div
                className="absolute top-[calc(100%+10px)] left-1/2 w-[232px] -translate-x-1/2 animate-menu-in rounded-[17px] border border-border bg-background p-[9px] shadow-[0_14px_40px_rgb(17_17_17/9%)]"
                id="services-menu"
              >
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group flex items-center justify-between gap-[10px] rounded-[10px] px-[13px] py-3 text-[12px] text-[#454545] transition-[background,color] duration-200 hover:bg-surface hover:text-accent"
                  >
                    <span>{service.title}</span>
                    <ArrowRight
                      size={14}
                      data-icon-shrink
                      className="origin-center transition-[scale,color] duration-[240ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:animate-icon-shrink"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        <Link
          className="group inline-flex min-h-[48px] items-center justify-center gap-[10px] rounded-full bg-foreground px-5 text-[12px] font-bold text-background transition-[background] duration-200 hover:bg-accent max-[800px]:hidden"
          to="/#contact"
        >
          Book a Call{' '}
          <ArrowRight
            size={15}
            data-icon-shrink
            className="origin-center transition-[transform,scale,color] duration-200 group-hover:translate-x-[3px] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
            aria-hidden="true"
          />
        </Link>
        <button
          className="group hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-foreground text-background max-[800px]:inline-flex"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X
              size={21}
              data-icon-shrink
              className="origin-center transition-[scale] duration-[240ms] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
            />
          ) : (
            <Menu
              size={21}
              data-icon-shrink
              className="origin-center transition-[scale] duration-[240ms] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
            />
          )}
        </button>
      </nav>
      <div
        className={`hidden max-[800px]:flex absolute top-[calc(100%+9px)] right-0 left-0 flex-col gap-0 overflow-hidden rounded-[24px] bg-background shadow-[0_14px_40px_rgb(17_17_17/8%)] transition-[max-height,opacity,padding,border-color] duration-[420ms] ease-[cubic-bezier(.22,1,.36,1)] ${
          menuOpen
            ? 'max-h-[80vh] overflow-y-auto border border-border px-5 pt-3 pb-[19px] opacity-100 pointer-events-auto'
            : 'max-h-0 border border-transparent px-5 py-0 opacity-0 pointer-events-none'
        }`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item, index) => (
          <Link
            key={item.label}
            to={item.href}
            tabIndex={menuOpen ? 0 : -1}
            style={{ transitionDelay: menuOpen ? `${index * 45}ms` : '0ms' }}
            className={`group flex min-h-[50px] items-center justify-between border-b border-border text-[14px] font-semibold transition-[opacity,transform] duration-300 ease-out ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[7px] opacity-0'
            }`}
          >
            {item.label}
            <ArrowRight
              size={16}
              data-icon-shrink
              className="origin-center transition-[scale] duration-[240ms] group-hover:animate-icon-shrink"
              aria-hidden="true"
            />
          </Link>
        ))}
        <div className="flex flex-col gap-3 py-4">
          <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-muted">Our services</span>
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              tabIndex={menuOpen ? 0 : -1}
              className="text-[12px] font-semibold text-[#444] transition-colors hover:text-accent"
            >
              {service.title}
            </Link>
          ))}
        </div>
        <Link
          className="group inline-flex min-h-[47px] w-full items-center justify-center gap-[10px] rounded-full bg-foreground px-5 text-[12px] font-bold text-background transition-[background] duration-200 hover:bg-accent"
          to="/#contact"
          tabIndex={menuOpen ? 0 : -1}
        >
          Book a Call{' '}
          <ArrowRight
            size={15}
            data-icon-shrink
            className="origin-center transition-[transform,scale] duration-200 group-hover:translate-x-[3px] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
            aria-hidden="true"
          />
        </Link>
      </div>
    </header>
  )
}
