import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { MusicaProvider, useMusica } from './hooks/useMusica'
import { MUSICA_AL_ABRIR } from './config'
import Reproductor from './components/Reproductor'
import Petalos from './components/Petalos'
import Separador from './components/Separador'
import Portada from './escenas/Portada'
import Saludo from './escenas/Saludo'
import Contador from './escenas/Contador'
import Mostaza from './escenas/Mostaza'
import Historia from './escenas/Historia'
import Anecdotas from './escenas/Anecdotas'
import Sentimientos from './escenas/Sentimientos'
import Declaracion from './escenas/Declaracion'
import Cierre from './escenas/Cierre'
import PantallaFinal from './escenas/PantallaFinal'

function BarraProgreso() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-gradient-to-r from-burdeos via-rosa to-oro"
      style={{ scaleX: x }}
      aria-hidden="true"
    />
  )
}

function Carta() {
  const m = useMusica()
  const [final, setFinal] = useState(false)

  useEffect(() => {
    document.body.style.overflow = final ? 'hidden' : ''
  }, [final])

  const continuar = () => {
    m.reproducir('voz') // su voz empieza con este toque (así suena también en iPhone)
    setFinal(true)
  }

  return (
    <>
      <BarraProgreso />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 mx-auto max-w-2xl px-6 pb-10 pt-20 sm:px-8 sm:pt-28"
      >
        <Saludo />
        <Contador />
        <Mostaza />
        <Separador flor="lirio" />
        <Historia />
        <Anecdotas />
        <Separador flor="peonia" />
        <Sentimientos />
        <Separador flor="gerbera" />
        <Declaracion />
        <Separador flor="lirio" />
        <Cierre onContinuar={continuar} />
      </motion.main>
      <Reproductor />
      <AnimatePresence>{final && <PantallaFinal
            onVolver={() => {
              if (m.actual?.id === 'voz') m.reproducir(m.principal)
              setFinal(false)
            }}
          />}</AnimatePresence>
    </>
  )
}

function Experiencia() {
  const m = useMusica()
  const [abierta, setAbierta] = useState(false)

  const abrir = () => {
    setAbierta(true)
    window.scrollTo({ top: 0 })
    if (MUSICA_AL_ABRIR) m.reproducir(m.principal) // empieza con su toque, nunca sola
  }

  return (
    <div className="grano relative min-h-[100svh] overflow-x-clip">
      <Petalos cantidad={abierta ? 10 : 14} />
      <AnimatePresence mode="wait">
        {!abierta ? <Portada key="portada" onAbrir={abrir} /> : <Carta key="carta" />}
      </AnimatePresence>
    </div>
  )
}

export default function App() {

  return (
    <MotionConfig reducedMotion="user">
      <MusicaProvider>
        <Experiencia />
      </MusicaProvider>
    </MotionConfig>
  )
}
