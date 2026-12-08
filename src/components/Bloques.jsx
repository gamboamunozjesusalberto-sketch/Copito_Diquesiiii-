import Revelar from './Revelar'
import Sticker from './Sticker'
import Fotos from './Fotos'
import Texto from './Texto'

/** Muestra una lista de bloques de la carta (ver src/data/carta.js). */
const P = 'my-6 text-[1.0625rem] leading-[1.8] sm:text-lg'

export function Bloque({ b }) {
  switch (b.tipo) {
    case 'fotos':
      return <Fotos items={b.items} />
    case 'sticker':
      return <Sticker src={b.src} alt={b.alt} lado={b.lado} recorte={b.recorte} />
    case 'risa':
      return (
        <Revelar>
          <p className={`${P} text-rosa`}>
            <Texto>{b.texto}</Texto>
          </p>
        </Revelar>
      )
    case 'susurro':
      return (
        <Revelar>
          <p className={`${P} text-tinta/60`}>
            <Texto>{b.texto}</Texto>
          </p>
        </Revelar>
      )
    case 'grito':
      return (
        <Revelar>
          <p className="my-8 font-serif text-2xl font-medium leading-snug text-crema sm:text-[1.75rem]">
            <Texto>{b.texto}</Texto>
          </p>
        </Revelar>
      )
    case 'destacado':
      return (
        <Revelar>
          <p className="mx-auto my-12 max-w-lg text-center font-serif text-2xl italic leading-snug text-rosa-suave sm:text-[1.875rem]">
            <Texto>{b.texto}</Texto>
          </p>
        </Revelar>
      )
    default:
      return (
        <Revelar>
          <p className={`${P} text-tinta/90`}>
            <Texto>{b.texto}</Texto>
          </p>
        </Revelar>
      )
  }
}

export default function Bloques({ items }) {
  return items.map((b, i) => <Bloque key={i} b={b} />)
}
