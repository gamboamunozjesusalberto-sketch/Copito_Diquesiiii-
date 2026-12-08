import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { historia } from '../data/carta'
import Bloques from '../components/Bloques'
import Revelar from '../components/Revelar'
import TituloSeccion from '../components/TituloSeccion'
import { Gerbera } from '../components/Flores'

function Hito({ hito, indice }) {
  return (
    <li className="relative pb-14 pl-10 sm:pl-14">
      <Revelar className="absolute -left-[11px] top-0" y={0}>
        <Gerbera size={22} />
      </Revelar>
      <Revelar>
        <p className="font-sans text-sm font-medium text-oro">
          {hito.etiqueta}
        </p>
      </Revelar>
      <div className="-mt-2">
        <Bloques items={hito.bloques} />
      </div>
    </li>
  )
}

function Linea({ hitos, inicio = 0 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const escala = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })
  return (
    <ol ref={ref} className="relative ml-2">
      <span className="absolute left-0 top-0 h-full w-px bg-tinta/10" aria-hidden="true" />
      <motion.span
        className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-oro via-rosa to-oro/40"
        style={{ scaleY: escala }}
        aria-hidden="true"
      />
      {hitos.map((h, i) => (
        <Hito key={i} hito={h} indice={inicio + i} />
      ))}
    </ol>
  )
}

export default function Historia() {
  return (
    <section>
      <TituloSeccion>{historia.titulo}</TituloSeccion>
      <Linea hitos={historia.hitos} />
      <Revelar className="mb-10 mt-6 text-center">
        <h3 className="font-serif text-[1.75rem] font-medium text-crema sm:text-4xl">{historia.titulo2}</h3>
      </Revelar>
      <Linea hitos={[historia.hitoFinal]} inicio={historia.hitos.length} />
    </section>
  )
}
