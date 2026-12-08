import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cierre } from '../data/carta'
import { Ramo } from '../components/Flores'

const aparecer = (delay) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.8 },
  transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Cierre({ onContinuar }) {
  return (
    <section className="pb-40 pt-10 text-center">
      <div className="space-y-10">
        {cierre.lineas.map((l, i) => (
          <motion.p
            key={i}
            {...aparecer(0.2)}
            className={`font-serif leading-snug ${
              i === cierre.lineas.length - 1 ? 'text-[1.75rem] italic text-rosa-suave sm:text-4xl' : 'text-2xl text-crema/90 sm:text-3xl'
            }`}
          >
            {l}
          </motion.p>
        ))}
      </div>

      <motion.div {...aparecer(0.3)} className="mt-24 flex flex-col items-center">
        <div className="relative mb-4">
          <Ramo escala={0.8} />
          <img src="imagenes/flores/lirio-rosa-2.webp" alt="" aria-hidden="true" className="absolute -right-10 top-6 w-20 rotate-[20deg]" />
        </div>
        <p className="font-sans text-lg text-crema/80">{cierre.firma1}</p>
        <p className="mt-1 font-script text-6xl text-oro">{cierre.firma2}</p>
      </motion.div>

      <motion.button
        {...aparecer(0.6)}
        onClick={onContinuar}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="group mt-16 inline-flex items-center gap-3 rounded-full border border-oro/50 px-8 py-3.5 font-sans text-base text-oro transition hover:bg-oro/10"
      >
        {cierre.boton}
        <ArrowRight size={18} className="transition group-hover:translate-x-1" />
      </motion.button>
    </section>
  )
}
