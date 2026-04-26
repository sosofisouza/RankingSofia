export default function MissaoCard({ numero, titulo, pontos, progresso }) {
  return (
    <div>
      <span>{numero}</span>
      <span>{titulo}</span>
      <span>{pontos} pts</span>
      <span>{progresso}%</span>
      {}
    </div>
  )
}
