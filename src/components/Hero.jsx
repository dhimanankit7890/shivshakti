import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Hero({ ready = true }) {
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
    <section
      className="hero relative isolate flex min-h-[680px] w-full items-center justify-center overflow-hidden px-[var(--page-gutter)] pt-[78px] pb-[96px] max-[1050px]:min-h-[635px] max-[800px]:min-h-[610px] max-[800px]:pt-[80px] max-[800px]:pb-[110px] max-[560px]:min-h-[575px] max-[560px]:pt-[86px] max-[560px]:pb-[116px]"
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      <motion.div
        className="relative z-[2] flex w-[min(100%,880px)] flex-col items-center text-center"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={ready || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-6 inline-flex items-center justify-center gap-[11px] text-[11px] font-bold uppercase tracking-[0.14em] text-[#454545] max-[560px]:mb-[18px] max-[560px]:text-[9px]">
          <span className="h-px w-[25px] bg-accent" />
          Grow Your Business
          <span className="h-px w-[25px] bg-accent" />
        </p>
        <h1
          id="hero-title"
          className="m-0 max-w-[920px] font-serif italic text-[clamp(52px,7.8vw,98px)] font-bold leading-[1.06] tracking-[-0.01em] [text-wrap:balance] max-[800px]:text-[clamp(54px,9vw,76px)] max-[560px]:text-[clamp(44px,11vw,60px)]"
        >
          Digital Solutions That<br />
          <span className="text-accent">Drive Real Growth.</span>
        </h1>
        <p className="mt-[23px] mb-0 max-w-[600px] font-sans font-semibold text-[14px] leading-[1.85] tracking-[0.06em] text-muted [text-wrap:pretty] max-[560px]:mt-[17px] max-[560px]:max-w-[365px] max-[560px]:text-[12px]">
          We help businesses build a powerful online presence through innovative technology, performance-driven digital marketing, and creative design solutions.
        </p>
        <div className="mt-[30px] flex flex-wrap justify-center gap-[11px] max-[560px]:mt-[22px] max-[560px]:w-full max-[560px]:gap-[9px]">
          <Link
            className="group inline-flex min-h-[51px] cursor-pointer items-center justify-center gap-[13px] rounded-full border border-transparent bg-foreground px-[23px] text-[12px] font-bold text-background transition-[transform,color,background-color,border-color] duration-[220ms] hover:-translate-y-[2px] hover:bg-accent hover:text-background max-[560px]:min-h-[47px] max-[560px]:px-[17px] max-[560px]:text-[10px]"
            to="/#contact"
          >
            Book a Call{' '}
            <ArrowRight
              size={16}
              data-icon-shrink
              className="origin-center transition-[transform,scale] duration-200 group-hover:translate-x-[3px] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
              aria-hidden="true"
            />
          </Link>
          <Link
            className="group inline-flex min-h-[51px] cursor-pointer items-center justify-center gap-[13px] rounded-full border border-border bg-background px-[23px] text-[12px] font-bold text-foreground transition-[transform,color,background-color,border-color] duration-[220ms] hover:-translate-y-[2px] hover:border-accent max-[560px]:min-h-[47px] max-[560px]:px-[17px] max-[560px]:text-[10px]"
            to="/#projects"
          >
            See Our Work{' '}
            <ArrowDown
              size={15}
              data-icon-shrink
              className="origin-center transition-[transform,scale] duration-200 group-hover:translate-x-[3px] group-hover:animate-icon-shrink group-active:animate-none group-active:scale-[0.74]"
              aria-hidden="true"
            />
          </Link>
        </div>
        <span className="mt-[25px] text-[10px] font-semibold tracking-[0.045em] text-[#8a8a8a] max-[560px]:mt-[18px] max-[560px]:max-w-[240px] max-[560px]:text-[9px] max-[560px]:leading-[1.55]">
          Independent thinking. End-to-end digital craft.
        </span>
      </motion.div>
      <div
        className="hero-megaphone pointer-events-none absolute top-[25%] left-[max(2.1vw,calc((100vw-1330px)/2))] z-[1] w-[clamp(104px,14vw,190px)] select-none [transform:translate(var(--parallax-x,0px),var(--parallax-y,0px))] transition-transform duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] max-[1050px]:left-[2.5%] max-[800px]:top-[7%] max-[800px]:left-[4%] max-[800px]:w-[clamp(76px,13vw,110px)] max-[800px]:opacity-[0.82] max-[560px]:top-[3%] max-[560px]:left-[2%] max-[560px]:w-[72px]"
        aria-hidden="true"
      >
        <motion.div
          className="origin-center will-change-transform"
          animate={{
            y: [0, -18, 0],
            rotate: [-2, 2, -2],
            scale: [1, 0.85, 1],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.5, 1],
          }}
        >
          <motion.img
            className="block h-auto w-full drop-shadow-[0_18px_20px_rgb(17_17_17/11%)]"
            src="/images/hero/megaphone.png"
            alt=""
            decoding="async"
            fetchPriority="high"
            initial={{ opacity: 0, x: -22 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -22 }}
            transition={{ duration: 0.85, delay: 0.32, ease: 'easeOut' }}
            draggable="false"
          />
        </motion.div>
      </div>
      <div
        className="hero-asterisk pointer-events-none absolute top-[33%] right-[max(2.5vw,calc((100vw-1320px)/2))] z-[1] w-[clamp(90px,11.5vw,160px)] select-none [transform:translate(var(--parallax-x,0px),var(--parallax-y,0px))] transition-transform duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] max-[1050px]:right-[3%] max-[800px]:top-auto max-[800px]:right-[5%] max-[800px]:bottom-[8%] max-[800px]:w-[clamp(70px,11.5vw,100px)] max-[800px]:opacity-90 max-[560px]:right-[2%] max-[560px]:bottom-[4%] max-[560px]:w-[66px]"
        aria-hidden="true"
      >
        <motion.div
          className="origin-center will-change-transform"
          animate={{
            y: [0, 18, 0],
            rotate: [0, 6, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 5.2,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.5, 1],
          }}
        >
          <motion.img
            className="block h-auto w-full drop-shadow-[0_18px_20px_rgb(17_17_17/11%)]"
            src="/images/hero/asterisk.png"
            alt=""
            decoding="async"
            fetchPriority="high"
            initial={{ opacity: 0, x: 22 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 22 }}
            transition={{ duration: 0.85, delay: 0.44, ease: 'easeOut' }}
            draggable="false"
          />
        </motion.div>
      </div>
      <div
        className="pointer-events-none absolute right-0 bottom-0 left-0 -z-[1] h-[115px] bg-[radial-gradient(rgb(17_17_17/17%)_0.7px,transparent_0.7px)] bg-[length:17px_17px] opacity-[0.38] [mask-image:linear-gradient(to_bottom,transparent_0%,black_100%)]"
        aria-hidden="true"
      />
    </section>
  )
}
