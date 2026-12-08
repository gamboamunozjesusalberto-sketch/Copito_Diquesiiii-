import { motion } from 'framer-motion'

const ROT = [-5, 4, -3]
const BORDE =
  'drop-shadow(2px 0 0 #f6efe4) drop-shadow(-2px 0 0 #f6efe4) drop-shadow(0 2px 0 #f6efe4) drop-shadow(0 -2px 0 #f6efe4) drop-shadow(0 14px 18px rgba(0,0,0,0.55))'

/** Fila de 2 o 3 imágenes (polaroids o recortes), un poco desordenadas como un collage. */
export default function Fotos({ items }) {
  const tres = items.length >= 3
  return (
    <div className="my-10 flex items-center justify-center gap-4 sm:-mx-16 sm:gap-8">
      {items.map((it, i) => (
        <motion.figure
          key={it.src}
          initial={{ opacity: 0, y: 24, rotate: ROT[i % 3] * 2 }}
          whileInView={{ opacity: 1, y: i % 2 ? 10 : 0, rotate: ROT[i % 3] }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ type: 'spring', stiffness: 110, damping: 16, delay: i * 0.12 }}
          className={`relative ${tres ? 'w-[31%] sm:w-44' : 'w-[46%] sm:w-52'} ${
            it.recorte ? '' : 'rounded-[3px] bg-[#f6efe4] p-1.5 pb-5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] sm:p-2 sm:pb-6'
          }`}
        >
          {!it.recorte && (
            <span className="absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[-3deg] bg-rosa/45" aria-hidden="true" />
          )}
          <img
            src={it.src}
            alt={it.alt}
            loading="lazy"
            className={it.recorte ? 'w-full' : 'aspect-square w-full bg-white object-contain'}
            style={it.recorte ? { filter: BORDE } : undefined}
          />
        </motion.figure>
      ))}
    </div>
  )
}
