import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Hero() {
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(max-width: 700px)').matches) return undefined
    const hero = heroRef.current
    const left = hero?.querySelector('.hero-megaphone')
    const right = hero?.querySelector('.hero-asterisk')
    if (!hero || !left || !right) return undefined

    const handleMove = (event) => {
      const bounds = hero.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      left.style.setProperty('--parallax-x', `${x * -9}px`)
      left.style.setProperty('--parallax-y', `${y * -7}px`)
      right.style.setProperty('--parallax-x', `${x * 11}px`)
      right.style.setProperty('--parallax-y', `${y * 8}px`)
    }
    const reset = () => {
      left.style.setProperty('--parallax-x', '0px')
      left.style.setProperty('--parallax-y', '0px')
      right.style.setProperty('--parallax-x', '0px')
      right.style.setProperty('--parallax-y', '0px')
    }
    hero.addEventListener('pointermove', handleMove, { passive: true })
    hero.addEventListener('pointerleave', reset)
    return () => {
      hero.removeEventListener('pointermove', handleMove)
      hero.removeEventListener('pointerleave', reset)
    }
  }, [reduceMotion])

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <motion.div
        className="hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow hero-eyebrow"><span />Grow Your Business<span /></p>
        <h1 id="hero-title">Digital Solutions That<br /><span>Drive Real Growth.</span></h1>
        <p className="hero-description">
          We help businesses build a powerful online presence through innovative technology, performance-driven digital marketing, and creative design solutions.
        </p>
        <div className="hero-actions">
          <Link className="button button-dark" to="/#contact">Book a Call <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="button button-light" to="/#projects">See Our Work <ArrowDown size={15} aria-hidden="true" /></Link>
        </div>
        <span className="hero-locality">Independent thinking. End-to-end digital craft.</span>
      </motion.div>
      <motion.img
        className="hero-object hero-megaphone"
        src="/images/hero/megaphone.png"
        alt=""
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, x: -22, rotate: -7 }}
        animate={{ opacity: 1, x: 0, rotate: -2 }}
        transition={{ duration: 0.85, delay: 0.42, ease: 'easeOut' }}
        draggable="false"
      />
      <motion.img
        className="hero-object hero-asterisk"
        src="/images/hero/asterisk.png"
        alt=""
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, x: 22, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 0.85, delay: 0.54, ease: 'easeOut' }}
        draggable="false"
      />
      <div className="hero-bottom-pattern" aria-hidden="true" />
    </section>
  )
}
