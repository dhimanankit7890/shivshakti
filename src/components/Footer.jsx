import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../data/company'
import { services } from '../data/services'
import { socialLinks } from '../data/socialLinks'

export function Footer() {
  const activeSocials = socialLinks.filter((social) => social.href)
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand-lockup" to="/" aria-label={`${company.name} home`}>
            <span className="brand-name">Shiv Shakti</span>
            <span className="brand-subtitle">IT Solutions LLP</span>
          </Link>
          <p>{company.description}</p>
          {activeSocials.length > 0 && (
            <div className="social-links" aria-label="Social media">
              {activeSocials.map(({ label, href }) => (
                <a href={href} key={label} target="_blank" rel="noreferrer" aria-label={`Visit us on ${label}`}>
                  {label}<ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/#about">About us</Link><Link to="/#services">Our services</Link><Link to="/#projects">Selected work</Link><Link to="/#contact">Get in touch</Link>
        </div>
        <div className="footer-column">
          <h2>What we do</h2>
          {services.map((service) => <Link to={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>)}
        </div>
        <div className="footer-column footer-contact">
          <h2>Say hello</h2>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          {company.phones.map((phone) => <a href={`tel:${phone.replaceAll(' ', '')}`} key={phone}>{phone}</a>)}
          <p>{company.address}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        <span className="footer-mantra">{company.tagline}</span>
        <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowUp size={16} /></a>
      </div>
    </footer>
  )
}
