import { useEffect, useState } from 'react'
import { contador } from '../data/carta'
import { FECHA_INICIO, REFERENCIA } from '../config'
import { Bloque } from '../components/Bloques'
import Revelar from '../components/Revelar'

function calcular() {
  if (!FECHA_INICIO) return REFERENCIA
  const inicio = new Date(FECHA_INICIO).getTime()
  if (Number.isNaN(inicio)) return REFERENCIA
  let s = Math.max(0, Math.floor((Date.now() - inicio) / 1000))
  const dias = Math.floor(s / 86400)
  s -= dias * 86400
  const horas = Math.floor(s / 3600)
  s -= horas * 3600
  const minutos = Math.floor(s / 60)
  return { dias, horas, minutos, segundos: s - minutos * 60 }
}

export default function Contador() {
  const [t, setT] = useState(calcular)
  useEffect(() => {
    if (!FECHA_INICIO) return
    const id = setInterval(() => setT(calcular()), 1000)
    return () => clearInterval(id)
  }, [])

  const unidades = [
    ['días', t.dias],
    ['horas', t.horas],
    ['minutos', t.minutos],
    ['segundos', t.segundos],
  ]

  return (
    <section>
      <Bloque b={{ tipo: 'p', texto: contador.antes }} />
      <Revelar className="my-10">
        <div className="relative overflow-hidden rounded-2xl border border-oro/30 bg-gradient-to-b from-vino/40 to-cacao/60 px-4 py-7 shadow-[inset_0_1px_0_rgba(241,217,160,0.15)] sm:px-8">
          <div className="grid grid-cols-4 gap-2 sm:gap-6">
            {unidades.map(([nombre, valor]) => (
              <div key={nombre} className="text-center">
                <div className="texto-oro font-serif text-4xl font-medium tabular-nums sm:text-6xl">
                  {nombre === 'días' ? valor : String(valor).padStart(2, '0')}
                </div>
                <div className="mt-2 font-sans text-[0.8rem] text-tinta/60 sm:text-sm">
                  {nombre}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Revelar>
      <Bloque b={{ tipo: 'risa', texto: contador.despues }} />
    </section>
  )
}
