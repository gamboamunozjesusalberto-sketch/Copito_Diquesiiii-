import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CANCIONES, CANCION_PRINCIPAL, VOLUMEN_INICIAL, VOZ, VOLUMEN_VOZ_INICIAL, MUSICA_BAJO_LA_VOZ } from '../config'

const MusicaContext = createContext(null)

/**
 * Un solo elemento <audio> para toda la página.
 * Nunca suena nada sin que ella haya tocado algo antes (los navegadores tampoco lo permiten).
 * Recuerda en qué segundo iba cada canción, para retomarla donde se quedó.
 */
export function MusicaProvider({ children }) {
  const audioRef = useRef(null)
  const fadeRef = useRef(null)
  const posiciones = useRef({})
  const actualRef = useRef(CANCION_PRINCIPAL ?? CANCIONES[0]?.id ?? null)
  const [actualId, setActualIdState] = useState(actualRef.current)
  const [sonando, setSonando] = useState(false)
  const [volumen, setVolumenState] = useState(VOLUMEN_INICIAL)
  const [faltantes, setFaltantes] = useState({})
  const [progreso, setProgreso] = useState(0)
  const volumenRef = useRef(VOLUMEN_INICIAL)
  const reproducirRef = useRef(null)
  // Voz: un segundo <audio> que suena a la vez que la música
  const vozRef = useRef(null)
  const factorRef = useRef(1) // la música baja un poco mientras suena la voz
  const [vozSonando, setVozSonando] = useState(false)
  const [vozProgreso, setVozProgreso] = useState(0)
  const [vozVolumen, setVozVolumenState] = useState(VOLUMEN_VOZ_INICIAL)
  const objetivo = () => volumenRef.current * factorRef.current

  const setActualId = (id) => {
    actualRef.current = id
    setActualIdState(id)
  }
  const actual = CANCIONES.find((c) => c.id === actualId) ?? null

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.volume = VOLUMEN_INICIAL
    audioRef.current = audio
    const onPlay = () => setSonando(true)
    const onPause = () => setSonando(false)
    const onEnded = () => {
      setSonando(false)
      posiciones.current[actualRef.current] = 0
      // Al terminar un fragmento, vuelve la música de fondo
      if (CANCION_PRINCIPAL && actualRef.current !== CANCION_PRINCIPAL) reproducirRef.current?.(CANCION_PRINCIPAL)
    }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    const onTime = () => setProgreso(audio.duration ? audio.currentTime / audio.duration : 0)
    audio.addEventListener('timeupdate', onTime)

    let voz = null
    const onVozPlay = () => setVozSonando(true)
    const onVozPause = () => setVozSonando(false)
    const onVozTime = () => voz.duration && setVozProgreso(voz.currentTime / voz.duration)
    const onVozEnded = () => {
      setVozSonando(false)
      setVozProgreso(0)
      voz.currentTime = 0
      factorRef.current = 1
      if (!audio.paused) audio.volume = volumenRef.current
    }
    if (VOZ) {
      voz = new Audio(VOZ.archivo)
      voz.preload = 'metadata'
      voz.volume = VOLUMEN_VOZ_INICIAL
      vozRef.current = voz
      voz.addEventListener('play', onVozPlay)
      voz.addEventListener('pause', onVozPause)
      voz.addEventListener('timeupdate', onVozTime)
      voz.addEventListener('ended', onVozEnded)
    }
    return () => {
      if (voz) {
        voz.pause()
        voz.removeEventListener('play', onVozPlay)
        voz.removeEventListener('pause', onVozPause)
        voz.removeEventListener('timeupdate', onVozTime)
        voz.removeEventListener('ended', onVozEnded)
      }
      audio.removeEventListener('timeupdate', onTime)
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  const fade = useCallback((hasta, ms = 700) => {
    const audio = audioRef.current
    if (!audio) return Promise.resolve()
    clearInterval(fadeRef.current)
    const desde = audio.volume
    const pasos = Math.max(1, Math.round(ms / 40))
    let i = 0
    return new Promise((resolve) => {
      fadeRef.current = setInterval(() => {
        i++
        audio.volume = Math.min(1, Math.max(0, desde + ((hasta - desde) * i) / pasos))
        if (i >= pasos) {
          clearInterval(fadeRef.current)
          resolve()
        }
      }, 40)
    })
  }, [])

  const reproducir = useCallback(
    async (id = actualRef.current) => {
      const audio = audioRef.current
      const cancion = CANCIONES.find((c) => c.id === id)
      if (!audio || !cancion) return false
      try {
        const cambiar = !audio.src || !audio.src.endsWith(cancion.archivo)
        if (cambiar) {
          if (!audio.paused) await fade(0, 500)
          if (audio.src) posiciones.current[actualRef.current] = audio.currentTime
          audio.src = cancion.archivo
          audio.loop = !!cancion.repetir
          const desde = posiciones.current[id] || 0
          if (desde > 0) audio.addEventListener('loadedmetadata', () => (audio.currentTime = desde), { once: true })
          setActualId(id)
        }
        audio.volume = 0
        await audio.play()
        setFaltantes((f) => ({ ...f, [id]: false }))
        await fade(objetivo(), 900)
        return true
      } catch {
        setFaltantes((f) => ({ ...f, [id]: true }))
        setSonando(false)
        return false
      }
    },
    [fade],
  )
  reproducirRef.current = reproducir

  const pausar = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || audio.paused) return
    await fade(0, 450)
    audio.pause()
    audio.volume = objetivo()
  }, [fade])

  const alternar = useCallback(() => (sonando ? pausar() : reproducir()), [sonando, pausar, reproducir])

  const setVolumen = useCallback((v) => {
    volumenRef.current = v
    setVolumenState(v)
    clearInterval(fadeRef.current)
    if (audioRef.current) audioRef.current.volume = Math.min(1, v * factorRef.current)
  }, [])

  /** Su voz: suena encima de la música. Llamar dentro de un toque de ella. */
  const reproducirVoz = useCallback(() => {
    const voz = vozRef.current
    if (!voz) return Promise.resolve(false)
    factorRef.current = MUSICA_BAJO_LA_VOZ
    const audio = audioRef.current
    if (audio && !audio.paused) fade(objetivo(), 1200)
    return voz.play().then(
      () => true,
      () => {
        factorRef.current = 1
        return false
      },
    )
  }, [fade])

  const pausarVoz = useCallback(() => {
    vozRef.current?.pause()
    factorRef.current = 1
    const audio = audioRef.current
    if (audio && !audio.paused) fade(objetivo(), 1200)
  }, [fade])

  const alternarVoz = useCallback(() => (vozRef.current && !vozRef.current.paused ? pausarVoz() : reproducirVoz()), [pausarVoz, reproducirVoz])

  const setVozVolumen = useCallback((v) => {
    setVozVolumenState(v)
    if (vozRef.current) vozRef.current.volume = v
  }, [])

  const valor = useMemo(
    () => ({
      canciones: CANCIONES,
      principal: CANCION_PRINCIPAL,
      actual,
      sonando,
      volumen,
      faltantes,
      progreso,
      reproducir,
      pausar,
      alternar,
      setVolumen,
      voz: VOZ,
      vozSonando,
      vozProgreso,
      vozVolumen,
      reproducirVoz,
      pausarVoz,
      alternarVoz,
      setVozVolumen,
    }),
    [actual, sonando, volumen, faltantes, progreso, reproducir, pausar, alternar, setVolumen, vozSonando, vozProgreso, vozVolumen, reproducirVoz, pausarVoz, alternarVoz, setVozVolumen],
  )

  return <MusicaContext.Provider value={valor}>{children}</MusicaContext.Provider>
}

export const useMusica = () => useContext(MusicaContext)
