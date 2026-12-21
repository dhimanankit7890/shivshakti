import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import toast from 'react-hot-toast'
import { ArrowRight, Eye, Globe2, Headset, Target } from 'lucide-react'
import { company } from '../data/company'
import { services } from '../data/services'

const benefits = [
  { icon: Eye, title: 'Increase Brand Visibility', description: 'Show up clearly and consistently wherever your customers are looking.' },
  { icon: Target, title: 'Get Quality Leads', description: 'Turn relevant attention into conversations with the right people.' },
  { icon: Globe2, title: 'Build a Strong Online Presence', description: 'Create a digital home that reflects the best of your business.' },
  { icon: Headset, title: 'End-to-End IT Support', description: 'Keep moving with a capable partner from first idea to what comes next.' },
]

export function WhyChooseUs() {
  return (
    <section className="benefits-section section-pad" aria-labelledby="benefits-title">
      <div className="benefits-heading" data-reveal>
        <p className="section-label">A partner for what&apos;s next</p>
        <h2 id="benefits-title">Built for Your<br /><span>Business Growth.</span></h2>
      </div>
      <div className="benefits-list">
        {benefits.map(({ icon: Icon, title, description }) => (
          <article className="benefit-item" key={title} data-reveal>
            <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
            <div><h3>{title}</h3><p>{description}</p></div>
            <ArrowRight className="benefit-arrow" size={17} aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const formRef = useRef(null)
  const [submitting, setSubmitting] = useState(false)
  const lastSubmissionAt = useRef(0)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    const formData = new FormData(formRef.current)
    if (String(formData.get('website') || '').trim()) return
    if (Date.now() - lastSubmissionAt.current < 15000) {
      toast.error('Please wait a moment before sending another message.')
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      toast.error('Contact form setup is not complete yet. Please email us directly.')
      return
    }

    setSubmitting(true)
    try {
      const templateParams = {
        from_name: String(formData.get('name') || '').trim(),
        from_email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        service: String(formData.get('service') || '').trim(),
        message: String(formData.get('message') || '').trim(),
        reply_to: String(formData.get('email') || '').trim(),
        to_email: company.email,
      }
      lastSubmissionAt.current = Date.now()
      await emailjs.send(serviceId, templateId, templateParams, { publicKey })
      toast.success('Thanks for reaching out. We’ll be in touch soon.')
      formRef.current.reset()
    } catch {
      toast.error('We couldn’t send your message. Please try again or email us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro" data-reveal>
        <p className="section-label">Start a conversation</p>
        <h2 id="contact-title">Have a Project in Mind?<br /><span>Let&apos;s Talk.</span></h2>
        <p className="contact-description">Tell us a little about what you&apos;re working on. We&apos;ll get back to you to talk through the next step.</p>
        <div className="contact-details">
          <a href={`mailto:${company.email}`}><span>Email</span>{company.email}</a>
          <div><span>Call us</span>{company.phones.map((phone) => <a href={`tel:${phone.replaceAll(' ', '')}`} key={phone}>{phone}</a>)}</div>
          <p><span>Visit</span>{company.address}</p>
        </div>
      </div>
      <form className="contact-form" ref={formRef} onSubmit={handleSubmit} data-reveal>
        <label className="honeypot-field" aria-hidden="true">Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
        <div className="form-row">
          <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" minLength="2" maxLength="100" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength="254" required /></label>
        </div>
        <div className="form-row">
          <label>Phone number <span className="optional-label">Optional</span><input name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength="30" /></label>
          <label>What can we help with?
            <select name="service" defaultValue="" required>
              <option value="" disabled>Select a service</option>
              {services.map((service) => <option value={service.title} key={service.slug}>{service.title}</option>)}
              <option value="Something else">Something else</option>
            </select>
          </label>
        </div>
        <label>Your message<textarea name="message" placeholder="A little about your project, goals, or timeline…" rows="5" minLength="10" maxLength="3000" required /></label>
        <div className="form-bottom">
          <p>Your information stays private and is only used to respond to your inquiry.</p>
          <button className="button button-dark" type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send Message'} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  )
}
