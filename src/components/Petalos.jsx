import { useMemo } from 'react'

/** Pétalos que caen de forma muy discreta. Se desactivan con "movimiento reducido". */
export default function Petalos({ cantidad = 12 }) {
  const petalos = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => ({
        left: `${(i * 97) % 100}%`,
        size: 8 + ((i * 7) % 10),
        dur: 16 + ((i * 5) % 14),
        delay: -((i * 3.7) % 24),
        deriva: `${((i % 5) - 2) * 40}px`,
        giro: `${180 + ((i * 53) % 360)}deg`,
        color: ['#e3a9b6', '#f2cdd4', '#c9758b', '#f6dfe4'][i % 4],
      })),
    [cantidad],
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
      {petalos.map((p, i) => (
        <svg
          key={i}
          className="petalo"
          width={p.size}
          height={p.size * 1.3}
          viewBox="0 0 10 13"
          style={{
            left: p.left,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            '--deriva': p.deriva,
            '--giro': p.giro,
          }}
        >
          <path d="M5 0 C 9 3, 10 9, 5 13 C 0 9, 1 3, 5 0 Z" fill={p.color} opacity="0.55" />
        </svg>
      ))}
    </div>
  )
}
