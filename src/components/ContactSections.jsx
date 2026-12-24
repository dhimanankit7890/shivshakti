import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import toast from 'react-hot-toast'
import { ArrowRight, ChevronDown, Eye, Globe2, Headset, Target } from 'lucide-react'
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
    <section
      className="mx-auto grid w-[min(100%,var(--container))] grid-cols-[0.9fr_1.1fr] items-start gap-[clamp(2.5rem,8vw,8rem)] bg-surface px-[var(--page-gutter)] pt-[100px] pb-[114px] max-[800px]:grid-cols-1 max-[800px]:gap-[34px] max-[800px]:pt-[79px] max-[800px]:pb-[84px] max-[560px]:gap-[26px] max-[560px]:pt-[65px] max-[560px]:pb-[69px]"
      aria-labelledby="benefits-title"
    >
      <div className="sticky top-[125px] max-[800px]:static" data-reveal>
        <p className="mb-5 flex items-center gap-[9px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent before:h-px before:w-[17px] before:bg-current before:content-[''] max-[560px]:mb-[15px] max-[560px]:text-[9px]">
          A partner for what&apos;s next
        </p>
        <h2
          id="benefits-title"
          className="m-0 font-serif italic text-[clamp(44px,5.3vw,70px)] font-bold leading-[1.08] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]"
        >
          Built for Your<br />
          <span className="text-accent">Business Growth.</span>
        </h2>
      </div>
      <div className="border-t border-border">
        {benefits.map(({ icon: Icon, title, description }) => (
          <article
            className="group/benefit grid grid-cols-[34px_1fr_20px] items-start gap-[15px] border-b border-border py-6 max-[560px]:grid-cols-[28px_1fr_18px] max-[560px]:gap-[10px] max-[560px]:py-[19px]"
            key={title}
            data-reveal
          >
            <Icon
              className="mt-[2px] origin-center text-accent transition-[scale,color] duration-[240ms] group-hover/benefit:animate-icon-shrink"
              size={22}
              strokeWidth={1.5}
              data-icon-shrink
              aria-hidden="true"
            />
            <div>
              <h3 className="m-0 font-serif italic text-[20px] font-bold leading-[1.2] tracking-[0em] max-[560px]:text-[17px]">{title}</h3>
              <p className="mt-[7px] mb-0 font-sans font-semibold text-[11px] leading-[1.8] tracking-[0.055em] text-muted max-[560px]:text-[10px]">{description}</p>
            </div>
            <ArrowRight
              className="mt-[3px] origin-center text-[#989898] transition-[color,transform,scale] duration-200 group-hover/benefit:translate-x-[3px] group-hover/benefit:animate-icon-shrink group-hover/benefit:text-accent"
              size={17}
              data-icon-shrink
              aria-hidden="true"
            />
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

  const fieldClass =
    'min-h-[47px] w-full rounded-[10px] border border-border bg-background px-[14px] py-[13px] text-[11px] font-medium text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#969696] focus:border-accent focus:shadow-[0_0_0_3px_rgb(255_121_0/10%)]'

  return (
    <section
      className="mx-auto grid w-[min(100%,var(--container))] grid-cols-[0.85fr_1.15fr] gap-[clamp(2.25rem,7vw,7rem)] bg-surface px-[var(--page-gutter)] pt-[110px] pb-[118px] max-[800px]:grid-cols-1 max-[800px]:gap-[37px] max-[800px]:pt-[79px] max-[800px]:pb-[84px] max-[560px]:gap-7 max-[560px]:pt-[65px] max-[560px]:pb-[69px]"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="max-[800px]:max-w-[620px]" data-reveal>
        <p className="mb-5 flex items-center gap-[9px] text-[10px] font-extrabold uppercase tracking-[0.15em] text-accent before:h-px before:w-[17px] before:bg-current before:content-[''] max-[560px]:mb-[15px] max-[560px]:text-[9px]">
          Start a conversation
        </p>
        <h2
          id="contact-title"
          className="m-0 font-serif italic text-[clamp(44px,5.2vw,68px)] font-bold leading-[1.08] tracking-[-0.01em] [text-wrap:balance] max-[560px]:text-[clamp(38px,10vw,48px)]"
        >
          Have a Project in Mind?<br />
          <span className="text-accent">Let&apos;s Talk.</span>
        </h2>
        <p className="mt-4 mb-0 max-w-[420px] font-sans font-semibold text-[12.5px] leading-[1.85] tracking-[0.06em] text-muted max-[560px]:text-[11px]">
          Tell us a little about what you&apos;re working on. We&apos;ll get back to you to talk through the next step.
        </p>
        <div className="mt-[29px] flex flex-col items-start gap-[17px] max-[800px]:flex-row max-[800px]:flex-wrap max-[800px]:gap-x-7 max-[560px]:grid max-[560px]:grid-cols-2 max-[560px]:gap-[17px]">
          <a
            className="flex flex-col items-start gap-[5px] text-[12px] font-semibold leading-[1.55] text-[#373737] transition-colors hover:text-accent max-[560px]:text-[10px]"
            href={`mailto:${company.email}`}
          >
            <span className="mb-[2px] text-[9px] font-bold uppercase tracking-[0.1em] text-muted">Email</span>
            {company.email}
          </a>
          <div className="flex flex-col items-start gap-1 text-[12px] font-semibold leading-[1.55] text-[#373737] max-[560px]:text-[10px]">
            <span className="mb-[2px] text-[9px] font-bold uppercase tracking-[0.1em] text-muted">Call us</span>
            {company.phones.map((phone) => (
              <a className="transition-colors hover:text-accent" href={`tel:${phone.replaceAll(' ', '')}`} key={phone}>
                {phone}
              </a>
            ))}
          </div>
          <p className="m-0 flex flex-col items-start gap-[5px] text-[12px] font-semibold leading-[1.55] text-[#373737] max-[560px]:col-span-full max-[560px]:text-[10px]">
            <span className="mb-[2px] text-[9px] font-bold uppercase tracking-[0.1em] text-muted">Visit</span>
            {company.address}
          </p>
        </div>
      </div>
      <form
        className="flex flex-col gap-[18px] rounded-[22px] border border-border bg-background p-[clamp(20px,3.3vw,38px)] max-[560px]:gap-[15px] max-[560px]:rounded-[16px] max-[560px]:p-[17px]"
        ref={formRef}
        onSubmit={handleSubmit}
        data-reveal
      >
        <label className="sr-only" aria-hidden="true">
          Leave this field empty
          <input className="absolute -left-[9999px]" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
        <div className="grid grid-cols-2 gap-[15px] max-[560px]:grid-cols-1 max-[560px]:gap-[14px]">
          <label className="flex flex-col gap-2 text-[10px] font-bold text-[#424242]">
            Full name
            <input className={fieldClass} name="name" type="text" autoComplete="name" placeholder="Your name" minLength="2" maxLength="100" required />
          </label>
          <label className="flex flex-col gap-2 text-[10px] font-bold text-[#424242]">
            Email address
            <input className={fieldClass} name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength="254" required />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-[15px] max-[560px]:grid-cols-1 max-[560px]:gap-[14px]">
          <label className="flex flex-col gap-2 text-[10px] font-bold text-[#424242]">
            <span>Phone number <span className="ml-1 text-[9px] font-medium text-muted">Optional</span></span>
            <input className={fieldClass} name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength="30" />
          </label>
          <label className="flex flex-col gap-2 text-[10px] font-bold text-[#424242]">
            What can we help with?
            <span className="group/select relative block">
              <select
                className={`${fieldClass} appearance-none pr-10 invalid:text-[#969696]`}
                name="service"
                defaultValue=""
                required
              >
                <option value="" disabled>Select a service</option>
                {services.map((service) => <option value={service.title} key={service.slug}>{service.title}</option>)}
                <option value="Something else">Something else</option>
              </select>
              <ChevronDown
                size={15}
                data-icon-shrink
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2 origin-center text-muted transition-[scale,color] duration-[240ms] group-hover/select:animate-icon-shrink group-focus-within/select:text-accent"
              />
            </span>
          </label>
        </div>
        <label className="flex flex-col gap-2 text-[10px] font-bold text-[#424242]">
          Your message
          <textarea
            className={`${fieldClass} min-h-[117px] resize-y`}
            name="message"
            placeholder="A little about your project, goals, or timeline…"
            rows="5"
            minLength="10"
            maxLength="3000"
            required
          />
        </label>
        <div className="flex items-center justify-between gap-4 pt-[2px] max-[560px]:flex-col max-[560px]:items-start">
          <p className="m-0 max-w-[230px] text-[9px] leading-[1.6] text-muted max-[560px]:max-w-full">
            Your information stays private and is only used to respond to your inquiry.
          </p>
          <button
            className="group inline-flex min-h-[51px] shrink-0 cursor-pointer items-center justify-center gap-[13px] rounded-full border border-transparent bg-foreground px-[23px] text-[12px] font-bold text-background transition-[transform,color,background-color,border-color] duration-[220ms] hover:-translate-y-[2px] hover:bg-accent hover:text-background disabled:cursor-wait disabled:opacity-[0.68] disabled:transform-none max-[560px]:w-full"
            type="submit"
            disabled={submitting}
          >
            {submitting ? 'Sending…' : 'Send Message'}{' '}
            <ArrowRight
              size={16}
              data-icon-shrink
              className="origin-center transition-[transform,scale] duration-200 group-hover:translate-x-[3px] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
              aria-hidden="true"
            />
          </button>
        </div>
      </form>
    </section>
  )
}
