export default function MoodBoard({ dias = [] }) {
  const cores = { feliz: 'green', neutro: 'gray', triste: 'blue', furioso: 'red' }
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {dias.map((d, i) => (
        <div key={i} style={{ textAlign: 'center' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: cores[d.humor] || 'gray' }} />
          <span style={{ fontSize: 12 }}>{d.dia}</span>
        </div>
      ))}
    </div>
  )
}
