import Revelar from './Revelar'

export default function TituloSeccion({ children }) {
  return (
    <Revelar className="mb-10 text-center">
      <h2 className="font-serif text-[2.25rem] font-medium leading-tight text-crema sm:text-5xl" style={{ textWrap: 'balance' }}>
        {children}
      </h2>
    </Revelar>
  )
}
