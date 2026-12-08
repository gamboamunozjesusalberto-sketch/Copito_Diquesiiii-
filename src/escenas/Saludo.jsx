import { motion } from 'framer-motion'
import { saludo } from '../data/carta'
import Bloques from '../components/Bloques'
import Texto from '../components/Texto'

export default function Saludo() {
  // Separa "con domicilio en..." para tacharlo (la broma del doxeo)
  const [antes, domicilio] = saludo.legal.split(/(con domicilio en\.\.\.)/)
  return (
    <section className="relative">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3 }}
        className="font-serif text-[2rem] font-medium leading-[1.15] text-crema sm:text-[2.75rem]" style={{ textWrap: 'balance' }}
      >
        {saludo.encabezado}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-8 rounded-md border border-oro/25 bg-white/[0.03] px-5 py-4 text-[1.0625rem] leading-relaxed text-tinta/85 sm:text-lg"
      >
        <Texto>{antes}</Texto>
        <span className="relative inline-block">
          {domicilio}
          <motion.span
            className="absolute left-0 top-1/2 h-[2px] w-full origin-left bg-rosa"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2.6, duration: 0.5, ease: 'easeOut' }}
          />
        </span>
      </motion.div>

      <div className="mt-4">
        <Bloques items={saludo.bloques} />
      </div>
    </section>
  )
}
