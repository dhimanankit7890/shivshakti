import { motion } from 'framer-motion'
import { company } from '../data/company'

export function LogoLoader() {
  return (
    <motion.div
      className="logo-loader"
      initial={{ y: 0 }}
      exit={{ y: '-102%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading Shiv Shakti IT Solutions"
    >
      <motion.div
        className="loader-lockup"
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <span className="brand-name">{company.name}</span>
        <span className="loader-tagline">{company.tagline}</span>
        <span className="loader-track" aria-hidden="true"><span /></span>
      </motion.div>
    </motion.div>
  )
}
