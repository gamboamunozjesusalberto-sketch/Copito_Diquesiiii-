import { motion } from 'framer-motion'
import { Disc3, Pause } from 'lucide-react'
import { mostaza } from '../data/carta'
import { useMusica } from '../hooks/useMusica'
import Bloques from '../components/Bloques'
import Revelar from '../components/Revelar'

export default function Mostaza() {
  const m = useMusica()
  const activa = m.actual?.id === 'mostaza' && m.sonando
  const falta = m.faltantes.mostaza
  return (
    <section>
      <Revelar className="my-10 flex flex-col items-center">
        <button
          onClick={() => (activa ? m.reproducir(m.principal) : m.reproducir('mostaza'))}
          className="inline-flex items-center gap-3 rounded-full border border-oro/40 bg-white/[0.03] py-2 pl-2 pr-5 font-sans text-[0.95rem] text-oro transition hover:bg-oro/10"
        >
          <motion.span
            animate={activa ? { rotate: 360 } : { rotate: 0 }}
            transition={activa ? { repeat: Infinity, duration: 3, ease: 'linear' } : { duration: 0.4 }}
            className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-burdeos to-vino text-crema"
          >
            {activa ? <Pause size={16} /> : <Disc3 size={18} />}
          </motion.span>
          {activa ? 'Sonando...' : mostaza.boton}
        </button>
        {falta && <p className="mt-2 text-xs text-rosa/70">(Audio pendiente)</p>}
      </Revelar>
      <Bloques items={mostaza.bloques} />
    </section>
  )
}
