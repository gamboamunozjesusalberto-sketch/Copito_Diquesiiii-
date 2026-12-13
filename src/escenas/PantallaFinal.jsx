import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { cierre } from '../data/carta'
import { useMusica } from '../hooks/useMusica'

function ControlVoz({ delay }) {
  const m = useMusica()
  if (!m?.hayVoz) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1.2 }}
      className="mt-10 flex w-56 items-center gap-3"
    >
      <button
        onClick={() => (m.vozSonando ? m.pausarVoz() : m.reproducirVoz())}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-oro/50 text-oro transition hover:bg-oro/10"
        aria-label={m.vozSonando ? 'Pausar su voz' : 'Escuchar su voz'}
      >
        {m.vozSonando ? <Pause size={16} /> : <Play size={16} className="translate-x-[1px]" />}
      </button>
      <span className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
        <span className="block h-full origin-left bg-oro/80" style={{ transform: `scaleX(${m.vozProgreso})` }} />
      </span>
    </motion.div>
  )
}

export default function PantallaFinal({ onVolver }) {
  const m = useMusica()
  const memes = cierre.memesFinales ?? []
  const despuesTexto = 1.4 + cierre.final.length * 2.2 + 0.8

  // Su voz empieza sola cuando terminan de aparecer las frases
  const reproducirVoz = m?.reproducirVoz
  useEffect(() => {
    if (!reproducirVoz) return
    const t = setTimeout(() => reproducirVoz(), despuesTexto * 1000)
    return () => clearTimeout(t)
  }, [reproducirVoz, despuesTexto])
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-black px-8 py-16 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.6 }}
      role="dialog"
      aria-modal="true"
    >
      {cierre.final.map((l, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 + i * 2.2, duration: 2 }}
          className={
            i === 0
              ? 'font-serif text-2xl text-tinta/70 sm:text-3xl'
              : 'mt-5 font-serif text-[1.75rem] italic text-crema sm:text-4xl'
          }
          style={{ textWrap: 'balance' }}
        >
          {l}
        </motion.p>
      ))}

      <ControlVoz delay={despuesTexto - 0.6} />

      {memes.length > 0 && (
        <div className="mt-14 flex items-start justify-center gap-5 sm:gap-8">
          {memes.map((m, i) => (
            <motion.figure
              key={m.src}
              initial={{ opacity: 0, y: 24, rotate: i % 2 ? 10 : -10 }}
              animate={{ opacity: 1, y: 0, rotate: i % 2 ? 4 : -4 }}
              transition={{ delay: despuesTexto + i * 0.9, type: 'spring', stiffness: 90, damping: 14 }}
              className="w-32 rounded-[3px] bg-[#f6efe4] p-1.5 pb-5 shadow-[0_18px_40px_-12px_rgba(255,255,255,0.08)] sm:w-44"
            >
              <img src={m.src} alt={m.alt} className="w-full" />
            </motion.figure>
          ))}
        </div>
      )}

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        whileHover={{ opacity: 0.85 }}
        transition={{ delay: despuesTexto + 3, duration: 2 }}
        onClick={onVolver}
        className="mt-14 font-sans text-sm text-tinta"
      >
        Volver a la carta
      </motion.button>
    </motion.div>
  )
}
