import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CANCIONES, CANCION_PRINCIPAL, VOLUMEN_INICIAL, VOZ, MUSICA_BAJO_LA_VOZ } from '../config'

const MusicaContext = createContext(null)

/**
 * Controla el volumen de un <audio>. Usa Web Audio (GainNode) cuando se puede, porque en
 * iPhone/iPad la propiedad audio.volume no hace nada; si no, cae a audio.volume.
 */
function crearSalida(audio, ctxRef) {
  let gain = null
  let valor = audio.volume
  const conectar = () => {
    if (gain || !ctxRef.current) return
    try {
      const ctx = ctxRef.current
      gain = ctx.createGain()
      gain.gain.value = valor
      ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination)
      audio.volume = 1
    } catch {
      gain = null
    }
  }
  return {
    conectar,
    get: () => valor,
    set: (v) => {
      valor = Math.min(1, Math.max(0, v))
      if (gain) gain.gain.value = valor
      else audio.volume = valor
    },
  }
}

/**
 * Un elemento <audio> para la música y otro para la voz de Jesús.
 * Nunca suena nada sin que ella haya tocado algo antes (los navegadores tampoco lo permiten).
 * Recuerda en qué segundo iba cada canción, para retomarla donde se quedó.
 * Mientras suena la voz, la música baja suavemente y luego vuelve.
 */
export function MusicaProvider({ children }) {
  const ctxRef = useRef(null)
  const audioRef = useRef(null)
  const salidaRef = useRef(null)
  const vozRef = useRef(null)
  const vozSalidaRef = useRef(null)
  const fadeRef = useRef(null)
  const posiciones = useRef({})
  const actualRef = useRef(CANCION_PRINCIPAL ?? CANCIONES[0]?.id ?? null)
  const [actualId, setActualIdState] = useState(actualRef.current)
  const [sonando, setSonando] = useState(false)
  const [volumen, setVolumenState] = useState(VOLUMEN_INICIAL)
  const [faltantes, setFaltantes] = useState({})
  const [vozSonando, setVozSonando] = useState(false)
  const [vozProgreso, setVozProgreso] = useState(0)
  const volumenRef = useRef(VOLUMEN_INICIAL)
  const atenuacionRef = useRef(1) // 1 = música normal; < 1 = música bajita bajo la voz
  const reproducirRef = useRef(null)
  const restaurarRef = useRef(null)

  const setActualId = (id) => {
    actualRef.current = id
    setActualIdState(id)
  }
  const actual = CANCIONES.find((c) => c.id === actualId) ?? null
  const volMusica = () => volumenRef.current * atenuacionRef.current
  // La voz suena un poco por encima de la música (ya están niveladas a la misma sonoridad)
  const volVoz = () => Math.min(1, volumenRef.current * 2)

  // Se llama dentro de un toque de ella: crea/reanuda el AudioContext (necesario en iPhone)
  const desbloquear = useCallback(() => {
    const AC = window.AudioContext || window.webkitAudioContext
    if (AC && !ctxRef.current) {
      try {
        ctxRef.current = new AC()
      } catch {
        ctxRef.current = null
      }
    }
    if (ctxRef.current?.state === 'suspended') ctxRef.current.resume().catch(() => {})
    salidaRef.current?.conectar()
    vozSalidaRef.current?.conectar()
  }, [])

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.volume = VOLUMEN_INICIAL
    audioRef.current = audio
    salidaRef.current = crearSalida(audio, ctxRef)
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

    let voz = null
    const onVozPlay = () => setVozSonando(true)
    const onVozPause = () => setVozSonando(false)
    const onVozTime = () => setVozProgreso(voz.duration ? voz.currentTime / voz.duration : 0)
    const onVozEnded = () => {
      setVozSonando(false)
      setVozProgreso(1)
      restaurarRef.current?.()
    }
    if (VOZ) {
      voz = new Audio()
      voz.preload = 'none'
      voz.src = VOZ.archivo
      vozRef.current = voz
      vozSalidaRef.current = crearSalida(voz, ctxRef)
      voz.addEventListener('play', onVozPlay)
      voz.addEventListener('pause', onVozPause)
      voz.addEventListener('timeupdate', onVozTime)
      voz.addEventListener('ended', onVozEnded)
    }
    return () => {
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      if (voz) {
        voz.pause()
        voz.removeEventListener('play', onVozPlay)
        voz.removeEventListener('pause', onVozPause)
        voz.removeEventListener('timeupdate', onVozTime)
        voz.removeEventListener('ended', onVozEnded)
      }
    }
  }, [])

  const fade = useCallback((hasta, ms = 700) => {
    const salida = salidaRef.current
    if (!salida) return Promise.resolve()
    clearInterval(fadeRef.current)
    const desde = salida.get()
    const pasos = Math.max(1, Math.round(ms / 40))
    let i = 0
    return new Promise((resolve) => {
      fadeRef.current = setInterval(() => {
        i++
        salida.set(desde + ((hasta - desde) * i) / pasos)
        if (i >= pasos) {
          clearInterval(fadeRef.current)
          resolve()
        }
      }, 40)
    })
  }, [])

  const reproducir = useCallback(
    async (id = actualRef.current) => {
      desbloquear()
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
        salidaRef.current.set(0)
        await audio.play()
        setFaltantes((f) => ({ ...f, [id]: false }))
        await fade(volMusica(), 900)
        return true
      } catch {
        setFaltantes((f) => ({ ...f, [id]: true }))
        setSonando(false)
        return false
      }
    },
    [fade, desbloquear],
  )
  reproducirRef.current = reproducir

  const pausar = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || audio.paused) return
    await fade(0, 450)
    audio.pause()
    salidaRef.current.set(volMusica())
  }, [fade])

  const alternar = useCallback(() => (sonando ? pausar() : reproducir()), [sonando, pausar, reproducir])

  const setVolumen = useCallback((v) => {
    volumenRef.current = v
    setVolumenState(v)
    clearInterval(fadeRef.current)
    salidaRef.current?.set(volMusica())
    vozSalidaRef.current?.set(volVoz())
  }, [])

  /** Baja la música (sin pararla) para que se escuche la voz encima. */
  const atenuar = useCallback(
    (factor = MUSICA_BAJO_LA_VOZ, ms = 1500) => {
      atenuacionRef.current = factor
      if (audioRef.current && !audioRef.current.paused) return fade(volMusica(), ms)
      return Promise.resolve()
    },
    [fade],
  )

  /** Devuelve la música a su volumen normal. */
  const restaurar = useCallback(
    (ms = 2500) => {
      atenuacionRef.current = 1
      if (audioRef.current && !audioRef.current.paused) return fade(volMusica(), ms)
      return Promise.resolve()
    },
    [fade],
  )
  restaurarRef.current = restaurar

  /**
   * Llamar DENTRO del toque de ella (botón "Continuar..."): deja la voz lista para sonar
   * aunque empiece unos segundos después (iPhone solo deja sonar audio iniciado por un toque).
   */
  const prepararVoz = useCallback(() => {
    desbloquear()
    const voz = vozRef.current
    if (!voz) return
    vozSalidaRef.current.set(0)
    const p = voz.play()
    voz.pause()
    voz.currentTime = 0
    vozSalidaRef.current.set(volVoz())
    p?.catch?.(() => {})
  }, [desbloquear])

  const reproducirVoz = useCallback(async () => {
    desbloquear()
    const voz = vozRef.current
    if (!voz) return false
    try {
      if (voz.ended) voz.currentTime = 0
      vozSalidaRef.current.set(volVoz())
      atenuar()
      await voz.play()
      return true
    } catch {
      restaurar()
      setVozSonando(false)
      return false
    }
  }, [desbloquear, atenuar, restaurar])

  const pausarVoz = useCallback(() => {
    vozRef.current?.pause()
    restaurar()
  }, [restaurar])

  /** Para la voz y la regresa al inicio (al salir de la pantalla final). */
  const detenerVoz = useCallback(() => {
    const voz = vozRef.current
    if (voz) {
      voz.pause()
      voz.currentTime = 0
    }
    setVozProgreso(0)
    restaurar()
  }, [restaurar])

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
      atenuar,
      restaurar,
      hayVoz: !!VOZ,
      vozSonando,
      vozProgreso,
      prepararVoz,
      reproducirVoz,
      pausarVoz,
      detenerVoz,
    }),
    [actual, sonando, volumen, faltantes, reproducir, pausar, alternar, setVolumen, atenuar, restaurar, vozSonando, vozProgreso, prepararVoz, reproducirVoz, pausarVoz, detenerVoz],
  )

  return <MusicaContext.Provider value={valor}>{children}</MusicaContext.Provider>
}

export const useMusica = () => useContext(MusicaContext)
