import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, Menu, X } from 'lucide-react'
import { company } from '../data/company'
import { navigation } from '../data/navigation'
import { services } from '../data/services'

function BrandLink() {
  return (
    <Link className="brand-lockup" to="/" aria-label={`${company.name} home`}>
      <span className="brand-name">Shiv Shakti</span>
      <span className="brand-subtitle">IT Solutions LLP</span>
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

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <BrandLink />
        <div className="desktop-nav">
          {navigation.map((item) => (
            <Link key={item.label} className="nav-link" to={item.href}>{item.label}</Link>
          ))}
          <div className="nav-dropdown-wrap">
            <button
              className="nav-link nav-dropdown-trigger"
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Explore <ArrowDown size={13} aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div className="nav-dropdown" id="services-menu">
                {services.map((service) => (
                  <Link key={service.slug} to={`/services/${service.slug}`}>
                    <span>{service.title}</span><ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        <Link className="nav-cta" to="/#contact">Book a Call <ArrowRight size={15} aria-hidden="true" /></Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <div className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} id="mobile-navigation" aria-hidden={!menuOpen}>
        {navigation.map((item, index) => (
          <Link
            key={item.label}
            to={item.href}
            tabIndex={menuOpen ? 0 : -1}
            style={{ '--item-index': index }}
          >
            {item.label}<ArrowRight size={16} aria-hidden="true" />
          </Link>
        ))}
        <div className="mobile-nav-services">
          <span className="mobile-nav-label">Our services</span>
          {services.map((service) => (
            <Link key={service.slug} to={`/services/${service.slug}`} tabIndex={menuOpen ? 0 : -1}>
              {service.title}
            </Link>
          ))}
        </div>
        <Link className="mobile-nav-cta" to="/#contact" tabIndex={menuOpen ? 0 : -1}>
          Book a Call <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </header>
  )
}
