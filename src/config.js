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
]

/** La canción que suena por defecto en toda la web */
export const CANCION_PRINCIPAL = 'fondo'

/** Empezar la música de fondo al tocar "Abrir comunicación". Pon false para que solo suene con el botón de play. */
export const MUSICA_AL_ABRIR = true

/** Volumen inicial (0 a 1) */
export const VOLUMEN_INICIAL = 0.85

/**
 * VOZ DE JESÚS
 * ------------
 * Suena ENCIMA de la canción que esté sonando (Silence o el fragmento): se escuchan las dos a la vez.
 * Tiene su propio play y su propio volumen en el reproductor ("Mi voz"), aparte del volumen de la música.
 * Empieza sola en la pantalla final ("Esta parte no está escrita...") cuando ella toca "Continuar...".
 * Todos los audios están nivelados a la misma sonoridad (-16 LUFS) para que suenen parejos.
 */
export const VOZ = { titulo: 'Mi voz 🎙️', archivo: 'musica/voz.mp3' }

/** Volumen inicial de la voz (0 a 1) */
export const VOLUMEN_VOZ_INICIAL = 1

/** Mientras suena la voz, la música baja a esta parte de su volumen (1 = no baja). En iPhone no aplica. */
export const MUSICA_BAJO_LA_VOZ = 0.45
