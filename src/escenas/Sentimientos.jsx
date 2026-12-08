import { sentimientos } from '../data/carta'
import Bloques from '../components/Bloques'
import TituloSeccion from '../components/TituloSeccion'
import { Peonia } from '../components/Flores'

export default function Sentimientos() {
  return (
    <section className="relative">
      {/* Luz suave detrás del texto */}
      <div
        className="pointer-events-none absolute -inset-x-[30vw] -top-20 bottom-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 50% 35% at 50% 20%, rgba(110,31,53,0.35), transparent 70%), radial-gradient(ellipse 40% 30% at 50% 75%, rgba(74,20,36,0.4), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <Peonia size={90} className="mx-auto mb-6 opacity-90" />
      <TituloSeccion>{sentimientos.titulo}</TituloSeccion>
      <Bloques items={sentimientos.bloques} />
    </section>
  )
}
