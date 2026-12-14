import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mic, Music2, Pause, Play, Volume1, Volume2, VolumeX, ChevronDown } from 'lucide-react'
import { useMusica } from '../hooks/useMusica'

function Ecualizador({ activo }) {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {[0, 0.2, 0.4, 0.1].map((d, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-oro ${activo ? 'barra-eq' : ''}`}
          style={{ height: '100%', animationDelay: `${d}s`, transform: activo ? undefined : 'scaleY(0.3)' }}
        />
      ))}
    </span>
  )
}

export default function Reproductor() {
  const m = useMusica()
  const [abierto, setAbierto] = useState(false)
  if (!m || m.canciones.length === 0) return null
  const { actual, sonando, volumen, faltantes } = m
  const IconoVol = volumen === 0 ? VolumeX : volumen < 0.5 ? Volume1 : Volume2

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <AnimatePresence>
        {abierto && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mb-2 w-[17rem] rounded-2xl border border-oro/25 bg-cacao/95 p-4 shadow-2xl shadow-black/60 backdrop-blur"
          >
            <p className="mb-2 font-sans text-sm text-oro/80">Canciones</p>
            <ul className="space-y-1">
              {m.canciones.map((c) => {
                const esta = actual?.id === c.id
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => (esta && sonando ? m.pausar() : m.reproducir(c.id))}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition ${
                        esta ? 'bg-burdeos/50 text-tinta' : 'text-tinta/70 hover:bg-white/5'
                      }`}
                    >
                      {esta && sonando ? <Pause size={14} /> : <Play size={14} />}
                      <span className="flex-1 truncate">{c.titulo}</span>
                      {faltantes[c.id] && <span className="text-[0.65rem] text-rosa/70">pendiente</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={() => m.setVolumen(volumen === 0 ? 0.6 : 0)}
                className="text-tinta/70 hover:text-tinta"
                aria-label={volumen === 0 ? 'Activar sonido' : 'Silenciar'}
              >
                <IconoVol size={16} />
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volumen}
                onChange={(e) => m.setVolumen(parseFloat(e.target.value))}
                className="volumen flex-1"
                aria-label="Volumen de la música"
              />
            </div>
            {m.voz && (
              <div className="mt-4 border-t border-oro/15 pt-3">
                <button
                  onClick={m.alternarVoz}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition ${
                    m.vozSonando ? 'bg-burdeos/50 text-tinta' : 'text-tinta/70 hover:bg-white/5'
                  }`}
                >
                  {m.vozSonando ? <Pause size={14} /> : <Play size={14} />}
                  <span className="flex-1 truncate">{m.voz.titulo}</span>
                  <span className="text-[0.65rem] text-oro/60">suena junto a la música</span>
                </button>
                <div className="mt-2 flex items-center gap-3">
                  <Mic size={16} className="text-tinta/70" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={m.vozVolumen}
                    onChange={(e) => m.setVozVolumen(parseFloat(e.target.value))}
                    className="volumen flex-1"
                    aria-label="Volumen de la voz"
                  />
                </div>
              </div>
            )}
            {actual && faltantes[actual.id] && (
              <p className="mt-3 text-xs leading-relaxed text-rosa/80">
                Este audio todavía no está en la carpeta <code>public/musica</code>.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2 rounded-full border border-oro/30 bg-cacao/90 py-1.5 pl-1.5 pr-3 shadow-xl shadow-black/50 backdrop-blur">
        <button
          onClick={m.alternar}
          className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-burdeos to-vino text-crema transition hover:brightness-125"
          aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
        >
          {sonando ? <Pause size={16} /> : <Play size={16} className="translate-x-[1px]" />}
        </button>
        <button
          onClick={() => setAbierto((v) => !v)}
          className="flex items-center gap-2 text-left"
          aria-expanded={abierto}
          aria-label="Opciones de música"
        >
          {sonando ? <Ecualizador activo /> : <Music2 size={15} className="text-oro/80" />}
          <span className="max-w-[8.5rem] truncate font-sans text-sm text-tinta/90 sm:max-w-[12rem]">
            {actual?.titulo ?? 'Música'}
          </span>
          <ChevronDown size={14} className={`text-tinta/50 transition ${abierto ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </div>
  )
}
