export default function Badge({ label, cor = 'verde' }) {
  return <span data-cor={cor}>{label}</span>
}
