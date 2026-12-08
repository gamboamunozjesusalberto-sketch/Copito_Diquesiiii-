import { motion } from 'framer-motion'

/**
 * Imagen decorativa.
 *  - normal: tipo polaroid, con cinta rosada.
 *  - recorte: sin marco, como sticker recortado (borde blanco).
 */
export default function Sticker({ src, alt, lado = 'derecha', recorte = false }) {
  const izquierda = lado === 'izquierda'
  const rot = izquierda ? -4 : 4
  return (
    <div className={`my-8 flex ${izquierda ? 'justify-start sm:-ml-12' : 'justify-end sm:-mr-12'}`}>
      <motion.figure
        initial={{ opacity: 0, rotate: rot * 2, y: 20, scale: 0.94 }}
        whileInView={{ opacity: 1, rotate: rot, y: 0, scale: 1 }}
        whileHover={{ rotate: 0, scale: 1.04 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        className={
          recorte
            ? 'w-40 sm:w-48'
            : 'relative w-36 rounded-[3px] bg-[#f6efe4] p-2 pb-6 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] sm:w-44'
        }
      >
        {!recorte && (
          <span className="absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-3deg] bg-rosa/45" aria-hidden="true" />
        )}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={recorte ? 'w-full' : 'aspect-square w-full bg-white object-contain'}
          style={
            recorte
              ? {
                  filter:
                    'drop-shadow(2px 0 0 #f6efe4) drop-shadow(-2px 0 0 #f6efe4) drop-shadow(0 2px 0 #f6efe4) drop-shadow(0 -2px 0 #f6efe4) drop-shadow(0 14px 18px rgba(0,0,0,0.55))',
                }
              : undefined
          }
        />
      </motion.figure>
    </div>
  )
}
