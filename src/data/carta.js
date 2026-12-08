/**
 * ============================================================
 *  CONTENIDO DE LA CARTA
 * ============================================================
 *  Aquí está TODO el texto de la carta, tal como lo escribió Jesús.
 *  Puedes editarlo sin tocar los componentes.
 *
 *  Tipos de bloque:
 *    { tipo: 'p', texto }          párrafo normal
 *    { tipo: 'risa', texto }       las risas (JAJAJAJA) con un estilo especial
 *    { tipo: 'grito', texto }      frases en mayúsculas / exclamaciones grandes
 *    { tipo: 'susurro', texto }    frases cortas que van solas, más pequeñas
 *    { tipo: 'destacado', texto }  frase romántica destacada (letra manuscrita)
 *    { tipo: 'fotos', items: [{ src, alt, recorte }] }  2 o 3 imágenes en fila (recorte: true = sin marco)
 *    { tipo: 'sticker', src, alt, lado, recorte }  una sola imagen a un lado
 *
 *  Dentro del texto, **así** se pone en negrita.
 * ============================================================
 */

const S = 'imagenes/stickers/'

// ESCENA 1 — Portada
export const portada = {
  titulo: 'Una pequeña comunicación para la señorita Damaris',
  subtitulo:
    'Documento estrictamente confidencial. Prohibido divulgar su contenido (especialmente a Jesús, que ya está nervioso)',
  boton: 'Abrir comunicación',
}

// ESCENA 2 — El comienzo de la carta
export const saludo = {
  encabezado: 'Hola, buenas tardes, señorita DAMARIS ALESSANDRA QUISPE GALA.',
  // La línea "legal" (se muestra como si fuera un documento oficial)
  legal: 'Identificada con DNI **61389925**, con domicilio en...',
  bloques: [
    { tipo: 'risa', texto: 'Ay, no, literalmente la doxeaba. JAJAJAJA.' },
    { tipo: 'fotos', items: [{ src: S + 'flork-asustado.webp', alt: 'flork asustado' }, { src: S + 'bromita.webp', alt: 'bromita' }] },
    { tipo: 'p', texto: 'Bueno, el motivo de esto es que... A ver, ¿qué era? ¿Qué tenía que decir?' },
    { tipo: 'grito', texto: '¡AH, SÍ! ¡JESÚS TIENE ALGO QUE DECIRTE!' },
    { tipo: 'susurro', texto: 'O sea, yo.' },
    {
      tipo: 'p',
      texto:
        'Espero que cuando leas, o bueno, escuches esto, sepas que lo hice con una intención muy bonita: decirte todo aquello que mis labios no siempre pueden expresar cuando estoy contigo.',
    },
    {
      tipo: 'p',
      texto:
        'Porque, sinceramente, cuando estoy a tu lado, dejas mi mente en blanco. Se me olvidan las palabras, pierdo el hilo de lo que estoy diciendo y lo único que quiero hacer es verte sonreír.',
    },
    { tipo: 'grito', texto: '¿Tú jurassssss? ¿No dijiste eso? ¿No hiciste predict?' },
    { tipo: 'grito', texto: '¡Chamare, no hice predict!' },
    {
      tipo: 'p',
      texto:
        'Bueno, estoy nervioso, sí. También tengo miedo, no te voy a mentir. Pero quiero empezar diciéndote que todo esto lo hago de corazón. Quizás no encuentre las palabras perfectas, quizás me enrede o termine diciendo alguna tontería, pero quiero intentarlo.',
    },
    { tipo: 'fotos', items: [{ src: S + 'caiste.webp', alt: 'caiste' }, { src: S + 'timido.webp', alt: 'timido' }] },
  ],
}

// ESCENA 3 — El contador
export const contador = {
  antes: 'Han pasado exactamente 97 días, 23 horas y 30 minutos... Quizás más cuando estés leyendo esto.',
  despues: 'JAJAJAJA, ahí no, no vayamos a contar cada segundo. Bueno, al grano.',
}

// ESCENA 4 — La música (el granito de mostaza)
export const mostaza = {
  // La acotación «(Suena una parte de la canción...)» se quitó a pedido de Jesús: ahora suena de verdad con el botón.
  boton: 'Escuchar «Si tuviera fe»',
  bloques: [
    { tipo: 'risa', texto: 'JAJAJAJA. Ay, no, qué rarito.' },
    { tipo: 'fotos', items: [{ src: S + 'perrito.webp', alt: 'perrito' }, { src: S + 'beso-coco.webp', alt: 'beso coco' }] },
    { tipo: 'destacado', texto: 'Bueno... te quiero.' },
    { tipo: 'susurro', texto: 'Sigamos.' },
  ],
}

// ESCENA 5 — Nuestra historia (línea de tiempo)
export const historia = {
  titulo: '¿Quién diría que terminaríamos aquí?',
  hitos: [
    {
      etiqueta: 'El primer encuentro en el trabajo',
      bloques: [
        {
          tipo: 'p',
          texto:
            'Sinceramente, mi primera impresión de ti fue que renunciarías a la semana. Pensaba que nos llevaríamos bien, que compartiríamos algunas risas, pero que tampoco llegaría a importar demasiado, porque yo ya tenía mi fecha para retirarme del trabajo.',
        },
        { tipo: 'fotos', items: [{ src: S + 'quien-es-esta-bebita.webp', alt: 'quien es esta bebita' }, { src: S + 'gato-rosa.webp', alt: 'gato rosa' }] },
        { tipo: 'grito', texto: '¡Quién diría que estaba tan equivocado!' },
      ],
    },
    {
      etiqueta: 'Las primeras bromas y conversaciones',
      bloques: [
        {
          tipo: 'p',
          texto:
            'En menos de dos semanas comenzamos a compartir tantas risas, anécdotas, historias y bromas. Poco a poco, aquella convivencia que parecía algo pasajero se convirtió en algo que esperaba con muchas ganas.',
        },
        {
          tipo: 'p',
          texto:
            'Y es curioso, porque no hubo un momento exacto en el que todo cambió. Simplemente, las conversaciones se hicieron más largas, las bromas más frecuentes y cada día encontraba una nueva razón para querer compartir tiempo contigo.',
        },
        { tipo: 'fotos', items: [{ src: S + 'perritos-risa.webp', alt: 'perritos risa', recorte: true }, { src: S + 'marcianitos.webp', alt: 'marcianitos' }] },
      ],
    },
    {
      etiqueta: 'La última semana de trabajo',
      bloques: [
        {
          tipo: 'p',
          texto:
            'Para cuando llegó mi última semana de trabajo, me di cuenta de que todo lo que habíamos vivido en tan poco tiempo había generado un sentimiento mucho más grande del que imaginaba.',
        },
      ],
    },
    {
      etiqueta: 'El sentimiento que comenzó a crecer',
      bloques: [{ tipo: 'destacado', texto: 'Me estaba enamorando de ti.' }],
    },
    {
      etiqueta: 'El miedo a confesarlo',
      bloques: [
        { tipo: 'susurro', texto: 'Y sí, decidí ocultarlo.' },
        { tipo: 'fotos', items: [{ src: S + 'me-da-pena.webp', alt: 'me da pena' }, { src: S + 'pochacco-corazon.webp', alt: 'pochacco corazon' }] },
        {
          tipo: 'p',
          texto:
            'No porque no quisiera decírtelo, sino porque tenía miedo al rechazo, a que las cosas cambiaran y, sobre todo, a perder esa conexión tan bonita que habíamos construido.',
        },
        {
          tipo: 'p',
          texto:
            'Así que preferí guardármelo. Pensé que quizás era mejor disfrutar de lo que teníamos antes que arriesgarme a perderlo.',
        },
        { tipo: 'p', texto: 'Pero bueno, la historia no terminó ahí.' },
      ],
    },
  ],
  // Segunda parte de la historia
  titulo2: 'Y el tiempo siguió pasando...',
  hitoFinal: {
    etiqueta: 'La conexión que continuó, incluso después del trabajo',
    bloques: [{ tipo: 'p', texto: 'Nuestra conexión se mantuvo igual. Es más, creo que incluso fue creciendo.' }],
  },
}

// ESCENA 6 — Las pequeñas anécdotas
export const anecdotas = {
  // La frase original completa
  frase: 'Digamos que pasamos de un «revisa mi zona» a un «oye, ¿por qué no me levantaste?».',
  // Las dos "burbujas" de conversación que acompañan la frase
  burbujas: ['Revisa mi zona', 'Oye, ¿por qué no me levantaste?'],
  bloques: [
    { tipo: 'risa', texto: 'JAJAJAJA. Quién diría que llegaríamos a tener esa confianza.' },
    { tipo: 'fotos', items: [{ src: S + 'roblox.webp', alt: 'roblox' }, { src: S + 'hielito-cokita.webp', alt: 'hielito cokita' }] },
    { tipo: 'p', texto: 'Y cuando menos lo esperábamos, comenzamos a hablar de que nos gustaba alguien.' },
    { tipo: 'grito', texto: 'Ay, no, pero para decirnos quién nos gustaba... ¡TODA UNA NOVELA!' },
  ],
  // Tarjeta de las pistas
  pistas: {
    tarjeta: '¿Era Sebastián o el chaufero?',
    texto:
      'Ya te había dado pistas: que un nombre, que una inicial, que no sé qué. Yo hasta llegué a pensar que era Sebastián o que se trataba del chaufero.',
    risa: 'JAJAJAJA.',
  },
  bloques2: [
    {
      tipo: 'p',
      texto:
        'Bueno, tiempo después, tú fuiste la primera en confesar quién te gustaba. Y vaya sorpresa que me llevé cuando descubrí que aquella chica que me gustaba también sentía algo por mí.',
    },
    { tipo: 'fotos', items: [{ src: S + 'la-traigo-loca.webp', alt: 'la traigo loca' }, { src: S + 'monitos-sorpresa.webp', alt: 'monitos sorpresa', recorte: true }] },
    { tipo: 'grito', texto: '¿Qué hacer? ¿Qué decir? ¿Mañana mismo le digo para ser novios?' },
    { tipo: 'risa', texto: 'JAJAJAJA.' },
    {
      tipo: 'p',
      texto:
        'Si te pido perdón, es que esta es una experiencia completamente nueva para mí. Nunca había tenido una enamoradita y, aunque quizás no lo parezca, hay muchas cosas que todavía estoy aprendiendo.',
    },
    {
      tipo: 'destacado',
      texto: 'Pero ¿sabes qué? Me hace muchísima ilusión pensar que podría vivir todo eso contigo.',
    },
  ],
}

// ESCENA 7 — Lo que siento por ti
export const sentimientos = {
  titulo: 'Ahora sí, hablemos de ti...',
  bloques: [
    { tipo: 'p', texto: 'Cuando escuches esta carta, probablemente me veas obsequiándote algo que compré para ti.' },
    { tipo: 'p', texto: 'Y sabes perfectamente que esto es algo que quería hacer desde hace mucho tiempo.' },
    {
      tipo: 'p',
      texto:
        'No te miento si te digo que me pasé bastante tiempo pensando qué decirte, cómo empezar, cómo expresar todo lo que siento y cómo conseguir que entiendas lo importante que te has vuelto para mí.',
    },
    {
      tipo: 'p',
      texto:
        'Porque sabía perfectamente que los nervios frente a ti me ganarían. Me trabaría, me distraería, me olvidaría de todo lo que había preparado y probablemente terminaría hablando de cualquier otra cosa.',
    },
    {
      tipo: 'p',
      texto:
        'Quizás esta no sea la mejor forma de hacerlo, pero quería encontrar una manera de que pudieras conocer todo aquello que a veces me cuesta decirte.',
    },
    {
      tipo: 'p',
      texto:
        'Desde que te conocí, encontré a una chica con la que tengo una conexión maravillosa. Una persona con la que nunca faltan las risas, las bromas y las conversaciones que hacen que el tiempo pase demasiado rápido.',
    },
    { tipo: 'fotos', items: [{ src: S + 'monito-tulipanes.webp', alt: 'monito tulipanes', recorte: true }, { src: S + 'sobres.webp', alt: 'sobres', recorte: true }] },
    {
      tipo: 'p',
      texto:
        'Cada vez que estoy contigo me olvido de muchas de las cosas que me atormentan. No importa cómo haya sido mi día, siempre encuentro una razón para sonreír cuando compartimos tiempo juntos.',
    },
    { tipo: 'p', texto: 'Y es un sentimiento que no puedo controlar, que aparece simplemente con tenerte cerca.' },
    { tipo: 'p', texto: 'Me gusta escucharte, molestarte, hacerte reír y descubrir cada vez un poquito más de ti.' },
    {
      tipo: 'p',
      texto:
        'Me gusta tu manera de ser, tu inteligencia, esa perseverancia que tienes cuando defiendes tus ideas y hasta esa facilidad que tienes para hacerme sonreír, incluso cuando intento llevarte la contraria.',
    },
    { tipo: 'fotos', items: [{ src: S + 'a-tus-pies.webp', alt: 'a tus pies' }, { src: S + 'pochacco-globo.webp', alt: 'pochacco globo' }] },
    { tipo: 'destacado', texto: 'Me gusta verte sonreír, incluso cuando intentas disimularlo.' },
    {
      tipo: 'p',
      texto:
        'Y hay algo que quiero que sepas: no solamente me gusta pasar tiempo contigo, también me interesa conocerte en todas tus versiones.',
    },
    {
      tipo: 'p',
      texto:
        'Quiero conocer tus sueños, tus metas, las cosas que te emocionan, aquello que te preocupa y esas pequeñas cosas que quizás no le cuentas a todo el mundo.',
    },
    {
      tipo: 'p',
      texto:
        'Quiero estar presente en tus días buenos, celebrar tus alegrías y acompañarte también en los días malos. Quiero que sepas que no tienes que fingir estar bien cuando no lo estés, porque también quiero estar ahí para escucharte, abrazarte y recordarte que no tienes que afrontar todo sola.',
    },
    { tipo: 'fotos', items: [{ src: S + 'monitos-abrazo.webp', alt: 'monitos abrazo', recorte: true }, { src: S + 'pochacco-pareja.webp', alt: 'pochacco pareja' }] },
    {
      tipo: 'p',
      texto:
        'Quiero celebrar tus logros, apoyarte cuando lo necesites, escucharte cuando tengas algo que contar y recordarte lo maravillosa que eres cuando tú misma llegues a olvidarlo.',
    },
    {
      tipo: 'p',
      texto:
        'No quiero prometerte una historia perfecta, porque sé que ninguna lo es. Pero sí puedo prometerte que quiero amarte todos los días, que voy a cuidar lo que construyamos y que no habrá otra chica ocupando ese lugar que quiero reservar para ti en mi mente y en mi corazón.',
    },
    {
      tipo: 'p',
      texto:
        'No quiero que mis palabras se queden solamente en promesas bonitas. Quiero demostrártelo con mis acciones, con mis detalles y con la manera en que decida acompañarte cada día.',
    },
    {
      tipo: 'p',
      texto: 'Quiero que cada detalle, cada abrazo, cada salida y cada pequeño momento tengan un significado especial.',
    },
    {
      tipo: 'p',
      texto:
        'Quiero seguir sorprendiéndote, regalarte flores, hacerte sonreír y encontrar nuevas maneras de demostrarte lo mucho que me importas.',
    },
    { tipo: 'fotos', items: [{ src: S + 'fiel-a-ti.webp', alt: 'fiel a ti' }, { src: S + 'perrito-rosas.webp', alt: 'perrito rosas', recorte: true }] },
    {
      tipo: 'p',
      texto: 'Y, sobre todo, quiero que nunca tengas que preguntarte si realmente eres importante para mí.',
    },
    { tipo: 'destacado', texto: 'Porque lo eres. Muchísimo.' },
  ],
}

// ESCENA 8 — La declaración
export const declaracion = {
  titulo: 'Y ahora, Damaris...',
  antes: [
    {
      tipo: 'p',
      texto:
        'No sé exactamente en qué momento pasaste de ser aquella chica que conocí en el trabajo a convertirte en alguien que ocupa tantos pensamientos míos.',
    },
    {
      tipo: 'p',
      texto:
        'No sé cuándo comencé a esperar con tantas ganas nuestros encuentros, ni cuándo tus sonrisas se volvieron una de mis cosas favoritas.',
    },
    { tipo: 'sticker', src: S + 'favorite-person.webp', alt: 'Favorite person', lado: 'derecha', recorte: true },
    {
      tipo: 'p',
      texto:
        'Lo que sí sé es que, si pudiera volver a aquellos primeros días, volvería a elegir cada conversación, cada broma y cada momento que me permitió conocerte.',
    },
    { tipo: 'destacado', texto: 'Porque, entre tantas personas que pude haber conocido, qué bonito fue coincidir contigo.' },
    {
      tipo: 'p',
      texto: 'Y si hay algo que quiero pedirle al tiempo, es que me permita seguir compartiendo muchos momentos a tu lado.',
    },
    {
      tipo: 'p',
      texto:
        'Quizás no tenga todas las respuestas, quizás todavía me falten muchas cosas por aprender y quizás siga poniéndome nervioso cada vez que nuestras manos se rocen.',
    },
    { tipo: 'p', texto: 'Pero hay algo de lo que estoy seguro:' },
  ],
  // El momento especial: se muestra letra por letra (con las letras recortadas) y luego "yo te amo"
  nombre: 'Damaris...',
  teAmo: 'yo te amo.',
  despues: [
    {
      tipo: 'p',
      texto:
        'Y no quería que estas palabras se quedaran solamente en mi cabeza. Quería que las escucharas, que supieras que son sinceras y que nacen de todo lo bonito que has despertado en mí.',
    },
    {
      tipo: 'p',
      texto:
        'Quiero seguir conociéndote, quiero seguir descubriendo nuevas razones para enamorarme de ti y quiero tener la oportunidad de demostrarte que este sentimiento no es solamente algo bonito que puedo escribir en una página.',
    },
    { tipo: 'destacado', texto: 'Es algo que quiero vivir contigo.' },
    {
      tipo: 'p',
      texto:
        'Quiero estar contigo lo que me reste de vida, o el tiempo que la vida me permita compartir a tu lado. Quiero que, cuando miremos hacia atrás, tengamos tantos recuerdos juntos que nos falten horas para contarlos.',
    },
  ],
}

// ESCENA 9 — El cierre
export const cierre = {
  lineas: [
    'Y ahora sí...',
    'Hay una última cosa que quiero preguntarte.',
    'Pero esa parte...',
    'Prefiero decírtela mirándote a los ojos.',
  ],
  firma1: 'Con mucho cariño,',
  firma2: 'Jesús.',
  boton: 'Continuar...',
  final: ['Esta parte no está escrita.', 'Esta vez quiero que escuches su voz'],
  // Memes que aparecen al final, después del texto
  memesFinales: [
    { src: S + 'shi-o-no.webp', alt: 'shi o ño' },
    { src: S + 'chi-o-no.webp', alt: 'ya pero chi o ño' },
  ],
}
