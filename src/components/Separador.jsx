import { Gerbera, Lirio, Peonia } from './Flores'
import Revelar from './Revelar'

const flores = { gerbera: Gerbera, peonia: Peonia, lirio: Lirio }

export default function Separador({ flor = 'gerbera' }) {
  const F = flores[flor] ?? Gerbera
  return (
    <Revelar className="my-16 flex items-center justify-center gap-4 sm:my-24" aria-hidden="true">
      <span className="linea-oro w-20 sm:w-32" />
      <F size={46} className="opacity-90" />
      <span className="linea-oro w-20 sm:w-32" />
    </Revelar>
  )
}
