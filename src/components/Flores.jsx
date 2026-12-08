import { useId } from 'react'

/* Flores decorativas dibujadas en SVG: gerbera, peonía y lirio (rosados). */

export function Gerbera({ size = 120, className = '', style }) {
  const id = useId().replace(/:/g, '')
  const exterior = Array.from({ length: 22 }, (_, i) => (i * 360) / 22)
  const interior = Array.from({ length: 18 }, (_, i) => (i * 360) / 18 + 10)
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={`gp${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6c3cf" />
          <stop offset="1" stopColor="#d9768f" />
        </linearGradient>
        <linearGradient id={`gi${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbd9e0" />
          <stop offset="1" stopColor="#e892a6" />
        </linearGradient>
        <radialGradient id={`gc${id}`}>
          <stop offset="0" stopColor="#3b1a12" />
          <stop offset="0.7" stopColor="#5b2a18" />
          <stop offset="1" stopColor="#9c6b2e" />
        </radialGradient>
      </defs>
      {exterior.map((a) => (
        <path
          key={a}
          d="M0 -18 C 9 -40, 9 -78, 0 -92 C -9 -78, -9 -40, 0 -18 Z"
          fill={`url(#gp${id})`}
          stroke="#c45f7a"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          transform={`rotate(${a})`}
        />
      ))}
      {interior.map((a) => (
        <path
          key={a}
          d="M0 -16 C 6 -30, 6 -52, 0 -62 C -6 -52, -6 -30, 0 -16 Z"
          fill={`url(#gi${id})`}
          opacity="0.95"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="22" fill={`url(#gc${id})`} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI * 2) / 16
        return <circle key={i} cx={Math.cos(a) * 19} cy={Math.sin(a) * 19} r="2.4" fill="#e9c77d" opacity="0.9" />
      })}
      <circle r="9" fill="#2a120c" opacity="0.6" />
    </svg>
  )
}

export function Peonia({ size = 140, className = '', style }) {
  const id = useId().replace(/:/g, '')
  const capas = [
    { n: 9, r: 70, w: 34, op: 0.95, rot: 0, c: 'a' },
    { n: 8, r: 54, w: 30, op: 0.95, rot: 20, c: 'b' },
    { n: 7, r: 38, w: 24, op: 1, rot: 8, c: 'c' },
    { n: 5, r: 22, w: 16, op: 1, rot: 30, c: 'd' },
  ]
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`pa${id}`} cx="0.5" cy="0.9" r="1">
          <stop offset="0" stopColor="#c9607b" />
          <stop offset="1" stopColor="#f4c4cf" />
        </radialGradient>
        <radialGradient id={`pb${id}`} cx="0.5" cy="0.9" r="1">
          <stop offset="0" stopColor="#d46f89" />
          <stop offset="1" stopColor="#f8d3db" />
        </radialGradient>
        <radialGradient id={`pc${id}`} cx="0.5" cy="0.9" r="1">
          <stop offset="0" stopColor="#bf4f6d" />
          <stop offset="1" stopColor="#f6c9d3" />
        </radialGradient>
        <radialGradient id={`pd${id}`} cx="0.5" cy="1" r="1">
          <stop offset="0" stopColor="#a83a59" />
          <stop offset="1" stopColor="#eeb0bf" />
        </radialGradient>
      </defs>
      {capas.map((capa, ci) =>
        Array.from({ length: capa.n }, (_, i) => {
          const a = (i * 360) / capa.n + capa.rot
          const { r, w } = capa
          return (
            <path
              key={`${ci}-${i}`}
              d={`M0 0 C ${w} ${-r * 0.3}, ${w * 0.9} ${-r}, 0 ${-r} C ${-w * 0.9} ${-r}, ${-w} ${-r * 0.3}, 0 0 Z`}
              fill={`url(#p${capa.c}${id})`}
              stroke="#9e3a57"
              strokeOpacity="0.25"
              strokeWidth="0.8"
              opacity={capa.op}
              transform={`rotate(${a})`}
            />
          )
        }),
      )}
      <circle r="6" fill="#e9c77d" opacity="0.7" />
    </svg>
  )
}

export function Lirio({ size = 140, className = '', style }) {
  const id = useId().replace(/:/g, '')
  const angulos = [0, 60, 120, 180, 240, 300]
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={`l${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#b8355a" />
          <stop offset="0.45" stopColor="#e47e98" />
          <stop offset="1" stopColor="#fbe3e8" />
        </linearGradient>
      </defs>
      {angulos.map((a, i) => (
        <g key={a} transform={`rotate(${a + (i % 2 ? 0 : 4)})`}>
          <path
            d={`M0 -4 C ${i % 2 ? 18 : 22} -30, ${i % 2 ? 16 : 20} -70, 0 -94 C ${i % 2 ? -16 : -20} -70, ${i % 2 ? -18 : -22} -30, 0 -4 Z`}
            fill={`url(#l${id})`}
            stroke="#a02c4e"
            strokeOpacity="0.3"
            strokeWidth="0.8"
          />
          <path d="M0 -8 L0 -80" stroke="#9e2448" strokeOpacity="0.45" strokeWidth="1.4" />
          {[22, 32, 42, 52].map((y, k) => (
            <circle key={k} cx={(k % 2 ? 5 : -5) * (1 + k * 0.1)} cy={-y} r="1.4" fill="#8c1d3d" opacity="0.7" />
          ))}
        </g>
      ))}
      {[-20, 10, 40, 70, 100, 130].map((a) => (
        <g key={a} transform={`rotate(${a - 60})`}>
          <path d="M0 0 Q 4 -25 0 -46" stroke="#e3d3b0" strokeWidth="1.2" fill="none" />
          <ellipse cx="0" cy="-48" rx="2.2" ry="5" fill="#8a3b1f" />
        </g>
      ))}
      <circle r="5" fill="#e8f0c8" opacity="0.9" />
    </svg>
  )
}

/** Pequeño ramo con las tres flores, para separadores y esquinas */
export function Ramo({ className = '', escala = 1 }) {
  return (
    <div className={`relative ${className}`} style={{ width: 210 * escala, height: 150 * escala }} aria-hidden="true">
      <Lirio size={110 * escala} className="absolute left-0 top-4 rotate-[-18deg] opacity-90" />
      <Gerbera size={100 * escala} className="absolute right-0 top-6 rotate-12" />
      <Peonia size={120 * escala} className="absolute left-1/2 top-0 -translate-x-1/2" />
    </div>
  )
}
