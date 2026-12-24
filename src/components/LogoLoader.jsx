import { motion, useReducedMotion } from 'framer-motion'
import { company } from '../data/company'

export function LogoLoader() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="fixed top-0 right-0 bottom-0 left-0 z-[9999] grid h-[100dvh] w-full max-w-none place-items-center overflow-hidden border-none bg-background ring-0 shadow-none outline-none"
      initial={{ y: '0%' }}
      animate={{ y: '0%' }}
      exit={{ y: '-100%' }}
      transition={{ duration: reduceMotion ? 0.35 : 0.9, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading Shiv Shakti IT Solutions"
      role="status"
      aria-live="polite"
    >
      <motion.div
        className="flex w-[min(290px,82vw)] flex-col items-center border-none text-center ring-0 outline-none"
        initial={reduceMotion ? false : { opacity: 0.92, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -36 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="font-serif italic text-[36px] font-bold leading-[1.08] tracking-[-0.01em] text-foreground">
          {company.name}
        </span>
        <span className="mt-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
          {company.tagline}
        </span>
        <span className="mt-7 h-[2px] w-full overflow-hidden rounded-full border-none bg-transparent" aria-hidden="true">
          <motion.span
            className="block h-full w-full origin-left rounded-full bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduceMotion ? 0.3 : 4.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>
      </motion.div>
    </motion.div>
  )
}
