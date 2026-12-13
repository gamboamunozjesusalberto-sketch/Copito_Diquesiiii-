import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CANCIONES, CANCION_PRINCIPAL, VOLUMEN_INICIAL, VOZ } from '../config'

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
  const volumenRef = useRef(VOLUMEN_INICIAL)
  const reproducirRef = useRef(null)
  const vozRef = useRef(null)
  const musicaAntesDeVoz = useRef(false)
  const [vozSonando, setVozSonando] = useState(false)
  const [vozProgreso, setVozProgreso] = useState(0)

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

    // Voz de Jesús: un <audio> aparte, simple (ya trae la música de fondo suave mezclada)
    let voz = null
    const onVozPlay = () => setVozSonando(true)
    const onVozPause = () => setVozSonando(false)
    const onVozTime = () => voz.duration && setVozProgreso(voz.currentTime / voz.duration)
    const onVozEnded = () => {
      setVozSonando(false)
      setVozProgreso(1)
      // Al terminar su voz, vuelve la música de fondo
      if (musicaAntesDeVoz.current && CANCION_PRINCIPAL) reproducirRef.current?.(CANCION_PRINCIPAL)
    }
    if (VOZ) {
      voz = new Audio(VOZ.archivo)
      voz.preload = 'auto'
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
        await fade(volumenRef.current, 900)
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
    audio.volume = volumenRef.current
  }, [fade])

  const alternar = useCallback(() => (sonando ? pausar() : reproducir()), [sonando, pausar, reproducir])

  const setVolumen = useCallback((v) => {
    volumenRef.current = v
    setVolumenState(v)
    clearInterval(fadeRef.current)
    if (audioRef.current) audioRef.current.volume = v
  }, [])

  /**
   * Empieza su voz. Llamar DENTRO del toque de ella (botón "Continuar..." o el play de la voz):
   * los celulares (sobre todo iPhone) solo dejan sonar audio que empieza con un toque.
   * La música de la web se apaga suavemente porque la voz ya trae Silence bajita mezclada.
   */
  const reproducirVoz = useCallback(() => {
    const voz = vozRef.current
    if (!voz) return Promise.resolve(false)
    const audio = audioRef.current
    if (audio && !audio.paused) {
      musicaAntesDeVoz.current = true
      pausar()
    } else if (audio && audio.paused && !musicaAntesDeVoz.current) {
      musicaAntesDeVoz.current = false
    }
    if (voz.ended) voz.currentTime = 0
    voz.volume = 1
    return voz.play().then(
      () => true,
      () => false,
    )
  }, [pausar])

  const pausarVoz = useCallback(() => vozRef.current?.pause(), [])

  /** Para la voz, la regresa al inicio y devuelve la música (al salir de la pantalla final). */
  const detenerVoz = useCallback(() => {
    const voz = vozRef.current
    if (voz) {
      voz.pause()
      voz.currentTime = 0
    }
    setVozProgreso(0)
    if (musicaAntesDeVoz.current && CANCION_PRINCIPAL) reproducirRef.current?.(CANCION_PRINCIPAL)
    musicaAntesDeVoz.current = false
  }, [])

  const valor = useMemo(
    () => ({
      canciones: CANCIONES,
      principal: CANCION_PRINCIPAL,
      actual,
      sonando,
      volumen,
      faltantes,
      reproducir,
      pausar,
      alternar,
      setVolumen,
      hayVoz: !!VOZ,
      vozSonando,
      vozProgreso,
      reproducirVoz,
      pausarVoz,
      detenerVoz,
    }),
    [actual, sonando, volumen, faltantes, reproducir, pausar, alternar, setVolumen, vozSonando, vozProgreso, reproducirVoz, pausarVoz, detenerVoz],
  )

  return <MusicaContext.Provider value={valor}>{children}</MusicaContext.Provider>
}

export const useMusica = () => useContext(MusicaContext)
