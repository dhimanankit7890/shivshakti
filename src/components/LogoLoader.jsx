import { motion } from 'framer-motion'
import { company } from '../data/company'

export function LogoLoader() {
  return (
    <motion.div
      className="fixed top-0 right-0 bottom-0 left-0 z-[9999] grid h-[100dvh] w-full max-w-none place-items-center overflow-hidden border-none bg-background ring-0 shadow-none outline-none"
      initial={{ y: '0%' }}
      animate={{ y: '0%' }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading Shiv Shakti IT Solutions"
      role="status"
      aria-live="polite"
    >
      <motion.div
        className="flex w-[min(260px,76vw)] flex-col items-center border-none text-center ring-0 outline-none will-change-transform"
        initial={{ opacity: 0, y: 28, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -48, scale: 0.96 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/images/logo.jpg"
          alt={`${company.name} logo`}
          className="aspect-square w-[min(220px,64vw)] rounded-[24px] object-cover shadow-[0_22px_50px_rgb(1_24_62/22%)]"
          fetchPriority="high"
          decoding="async"
        />
        <span className="mt-6 h-[2px] w-full max-w-[200px] overflow-hidden rounded-full border-none bg-transparent" aria-hidden="true">
          <motion.span
            className="block h-full w-full origin-left rounded-full bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 7.8, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </span>
      </motion.div>
    </motion.div>
  )
}
