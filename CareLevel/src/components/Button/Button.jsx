export default function Button({ children, onClick, variante = 'primario', disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} data-variante={variante}>
      {children}
    </button>
  )
}
