import { motion } from 'framer-motion'

/** Aparece suavemente cuando entra en pantalla. */
export default function Revelar({ children, delay = 0, y = 18, className = '', as = 'div', once = true }) {
  const M = motion[as] ?? motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}
