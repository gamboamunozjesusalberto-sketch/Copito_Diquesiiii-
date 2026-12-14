/**
 * ============================================================
 *  CONFIGURACIÓN — edita aquí
 * ============================================================
 */

/**
 * FECHA DE INICIO DEL CONTADOR
 * ----------------------------
 * Pon la fecha y hora reales desde las que quieres contar.
 * Formato: 'AAAA-MM-DDTHH:MM:SS-05:00'  (-05:00 = hora de Perú)
 * Ejemplo: '2026-09-01T14:30:00-05:00'
 *
 * Mientras esté en null, el contador muestra la referencia fija de la carta
 * (97 días, 23 horas y 30 minutos) sin avanzar.
 *
 * Truco: si sabes el momento exacto en que escribiste "97 días, 23 horas y 30 minutos",
 * resta ese tiempo a ese momento y tendrás la fecha de inicio.
 */
export const FECHA_INICIO = '2026-09-01T17:15:00-05:00' // 1 de setiembre de 2026, 5:15 p. m. (hora de Perú)

/** Referencia que se muestra mientras FECHA_INICIO sea null */
export const REFERENCIA = { dias: 97, horas: 23, minutos: 30, segundos: 0 }

/**
 * CANCIONES
 * ---------
 * Archivos en public/musica/.
 *
 *   id: 'fondo'   -> música de fondo de toda la carta (Silence). Empieza cuando ella toca
 *                    "Abrir comunicación" y se repite. Se puede pausar en cualquier momento.
 *   id: 'mostaza' -> el fragmento del «granito de mostaza». Solo suena si ella toca su botón;
 *                    mientras suena, la música de fondo se pausa y luego vuelve donde estaba.
 */
export const CANCIONES = [
  { id: 'fondo', titulo: 'Silence (instrumental)', artista: '', archivo: 'musica/silence.mp3', repetir: true },
  { id: 'mostaza', titulo: 'Si tuviera fe (fragmento)', artista: '', archivo: 'musica/mostaza.mp3' },
  { id: 'voz', titulo: 'Mi voz 🎙️', artista: '', archivo: 'musica/voz.mp3' },
]

/** La canción que suena por defecto en toda la web */
export const CANCION_PRINCIPAL = 'fondo'

/** Empezar la música de fondo al tocar "Abrir comunicación". Pon false para que solo suene con el botón de play. */
export const MUSICA_AL_ABRIR = true

/** Volumen inicial (0 a 1) */
export const VOLUMEN_INICIAL = 0.85

/**
 * VOZ DE JESÚS (id: 'voz' en CANCIONES)
 * ------------
 * Está en la lista del reproductor (con su volumen, como las demás) y empieza sola en la pantalla
 * final ("Esta parte no está escrita...") cuando ella toca "Continuar...".
 * El archivo ya trae "Silence" bajita mezclada debajo de la voz. Al terminar, vuelve Silence.
 * Todos los audios están nivelados a la misma sonoridad (-16 LUFS) para que suenen parejos.
 */
export const VOZ_ID = 'voz'
