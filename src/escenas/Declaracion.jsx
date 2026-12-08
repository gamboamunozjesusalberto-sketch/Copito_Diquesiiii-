import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Music2 } from 'lucide-react'
import { declaracion } from '../data/carta'
import { useMusica } from '../hooks/useMusica'
import Bloques from '../components/Bloques'
import TituloSeccion from '../components/TituloSeccion'
import { Gerbera, Lirio, Peonia } from '../components/Flores'

// Letras recortadas (collage) para el nombre
const LETRAS = [
  ['D', 'D'],
  ['A', 'A'],
  ['M', 'M'],
  ['A', 'A2'],
  ['R', 'R'],
  ['I', 'I'],
  ['S', 'S'],
]
const ROT = [-6, 4, -3, 7, -5, 3, -4]

export default function Declaracion() {
  const m = useMusica()
  const ref = useRef(null)
  const visible = useInView(ref, { once: true, amount: 0.6 })
  const hayMusica = m.canciones.length > 0

  return (
    <section>
      <TituloSeccion>{declaracion.titulo}</TituloSeccion>
      <Bloques items={declaracion.antes} />

      <div ref={ref} className="relative flex min-h-[90svh] flex-col items-center justify-center py-20 text-center">
        <motion.div
          className="pointer-events-none absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 3 }}
          style={{ background: 'radial-gradient(circle at 50% 50%, rgba(227,169,182,0.18), rgba(110,31,53,0.15) 35%, transparent 65%)' }}
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={visible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 2.5, delay: 4.2 }}
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <Peonia size={120} className="absolute left-[2%] top-[14%] rotate-[-14deg] opacity-80" />
          <img src="imagenes/flores/lirio-rosa.webp" alt="" className="absolute bottom-[10%] right-[-2%] w-32 rotate-12 opacity-90 sm:w-40" />
          <Lirio size={90} className="absolute bottom-[22%] left-[0%] -rotate-12 opacity-70" />
          <Gerbera size={70} className="absolute right-[10%] top-[18%] opacity-70" />
          <Gerbera size={56} className="absolute bottom-[18%] left-[10%] opacity-60" />
        </motion.div>

        {/* Damaris... (con letras recortadas) */}
        <h3 className="flex flex-wrap items-end justify-center gap-1 sm:gap-2" aria-label={declaracion.nombre}>
          {LETRAS.map(([letra, archivo], i) => (
            <motion.img
              key={i}
              src={`imagenes/letras/${archivo}.png`}
              alt=""
              aria-hidden="true"
              className="h-14 w-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)] sm:h-24"
              initial={{ opacity: 0, y: 24, rotate: ROT[i] * 2 }}
              animate={visible ? { opacity: 1, y: 0, rotate: ROT[i] } : {}}
              transition={{ duration: 0.9, delay: 0.6 + i * 0.32, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
          <motion.span
            className="mb-1 font-serif text-5xl text-crema sm:text-7xl"
            initial={{ opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ delay: 3, duration: 1.2 }}
          >
            ...
          </motion.span>
        </h3>

        <motion.p
          className="mt-10 font-script text-7xl leading-none text-rosa-suave drop-shadow-[0_0_30px_rgba(227,169,182,0.35)] sm:text-9xl"
          initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
          animate={visible ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}}
          transition={{ delay: 4.4, duration: 2.6, ease: 'easeOut' }}
        >
          {declaracion.teAmo}
        </motion.p>

        {hayMusica && !m.sonando && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            onClick={() => m.reproducir(m.principal)}
            className="mt-12 inline-flex items-center gap-2 rounded-full border border-oro/30 px-4 py-2 font-sans text-sm text-oro/80 transition hover:bg-oro/10"
          >
            <Music2 size={13} /> Escuchar con música
          </motion.button>
        )}
      </div>

      <Bloques items={declaracion.despues} />
    </section>
  )
}
