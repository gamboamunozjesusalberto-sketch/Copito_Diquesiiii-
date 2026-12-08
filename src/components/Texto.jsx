/** Convierte **negrita** en <strong>. El resto del texto se muestra tal cual. */
export default function Texto({ children }) {
  const partes = String(children).split(/(\*\*[^*]+\*\*)/g)
  return partes.map((p, i) =>
    p.startsWith('**') && p.endsWith('**') ? (
      <strong key={i} className="font-semibold text-crema">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    ),
  )
}
