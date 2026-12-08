import { motion } from 'framer-motion'
import { anecdotas } from '../data/carta'
import Bloques, { Bloque } from '../components/Bloques'
import Revelar from '../components/Revelar'

function Burbuja({ texto, derecha, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, delay }}
      className={`flex ${derecha ? 'justify-end' : 'justify-start'}`}
    >
      <p
        className={`max-w-[80%] rounded-2xl px-5 py-3 font-sans text-[1.05rem] shadow-lg ${
          derecha
            ? 'rounded-br-sm bg-gradient-to-br from-burdeos to-vino text-crema'
            : 'rounded-bl-sm bg-crema/90 text-[#3a1420]'
        }`}
      >
        «{texto}»
      </p>
    </motion.div>
  )
}

export default function Anecdotas() {
  const { pistas } = anecdotas
  return (
    <section>
      <Bloque b={{ tipo: 'p', texto: anecdotas.frase }} />
      <div className="my-10 space-y-4 rounded-3xl border border-tinta/10 bg-white/[0.02] p-5 sm:p-7">
        <Burbuja texto={anecdotas.burbujas[0]} delay={0} />
        <Burbuja texto={anecdotas.burbujas[1]} derecha delay={0.5} />
      </div>
      <Bloques items={anecdotas.bloques} />

      <Revelar className="my-12">
        <div className="relative rotate-[-0.6deg] rounded-md bg-crema/95 px-6 pb-7 pt-9 text-[#3a1420] shadow-[0_25px_50px_-15px_rgba(0,0,0,0.8)] sm:px-9">
          <span className="absolute -top-3 left-8 h-6 w-20 rotate-[-4deg] bg-rosa/60" aria-hidden="true" />
          <p className="font-serif text-[1.75rem] font-medium leading-tight sm:text-4xl">{pistas.tarjeta}</p>
          <p className="mt-4 font-sans text-[1.0625rem] leading-[1.8] text-[#4b2a2a]">{pistas.texto}</p>
          <p className="mt-3 font-sans text-[1.0625rem] text-[#9b2a45]">{pistas.risa}</p>
        </div>
      </Revelar>

      <Bloques items={anecdotas.bloques2} />
    </section>
  )
}
