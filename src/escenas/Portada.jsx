import { motion } from 'framer-motion'
import { MailOpen } from 'lucide-react'
import { portada } from '../data/carta'
import { Gerbera, Peonia } from '../components/Flores'

export default function Portada({ onAbrir }) {
  return (
    <motion.section
      key="portada"
      className="relative z-10 flex min-h-[100svh] items-center justify-center px-5 py-16"
      exit={{ opacity: 0, y: -40, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: -0.6 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="papel relative w-full max-w-md rounded-[4px] px-7 pb-12 pt-14 text-center shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] sm:max-w-lg sm:px-12"
      >
        {/* Flores en las esquinas */}
        <Peonia size={130} className="pointer-events-none absolute -left-12 -top-12 rotate-[-12deg] drop-shadow-xl sm:-left-16 sm:-top-14" />
        <Gerbera size={78} className="pointer-events-none absolute -left-4 top-16 rotate-12 drop-shadow-lg sm:left-[-1.5rem]" />
        <img src="imagenes/flores/lirio-rosa-2.webp" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-8 w-32 rotate-[14deg] drop-shadow-xl sm:-right-14 sm:w-36" />

        {/* Sello CONFIDENCIAL */}
        <motion.div
          initial={{ opacity: 0, scale: 1.6, rotate: -20 }}
          animate={{ opacity: 0.85, scale: 1, rotate: -12 }}
          transition={{ delay: 1.1, duration: 0.45, ease: 'easeOut' }}
          className="absolute right-5 top-5 rounded-sm border-2 border-[#8c1f3a] px-2 py-0.5 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#8c1f3a] sm:right-8 sm:top-7 sm:text-[0.7rem]"
        >
          Confidencial
        </motion.div>

        <p className="mb-6 font-sans text-sm text-[#8a5a3c]">
          Para: Damaris
        </p>
        <h1 className="font-serif text-[2rem] font-medium leading-[1.15] text-[#3a1420] sm:text-[2.75rem]" style={{ textWrap: 'balance' }}>
          {portada.titulo}
        </h1>
        <div className="mx-auto my-7 h-px w-24 bg-[#8a5a3c]/40" />
        <p className="mx-auto max-w-sm font-sans text-[0.95rem] leading-relaxed text-[#5b3a2e]">{portada.subtitulo}</p>

        <motion.button
          onClick={onAbrir}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-[#7a2338] to-[#4a1424] px-7 py-3.5 font-sans text-sm font-medium tracking-wide text-crema shadow-lg shadow-[#4a1424]/40 transition hover:brightness-110"
        >
          <MailOpen size={18} className="transition group-hover:-rotate-6" />
          {portada.boton}
        </motion.button>

        {/* Lacre */}
        <div className="absolute -bottom-7 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-[#9b2a45] to-[#5a1426] font-script text-3xl text-[#f1d9a0] shadow-lg ring-4 ring-[#7a2338]/30">
          J
        </div>
      </motion.div>
    </motion.section>
  )
}
