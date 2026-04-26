import { useState } from 'react'

export function useMood() {
  const [humorHoje, setHumorHoje] = useState(null)

  const diasSemana = [
    { dia: 'Seg', humor: 'neutro' },
    { dia: 'Ter', humor: 'feliz' },
    { dia: 'Qua', humor: 'feliz' },
    { dia: 'Qui', humor: 'feliz' },
    { dia: 'Sex', humor: 'furioso' },
    { dia: 'Sáb', humor: 'triste' },
    { dia: 'Dom', humor: 'neutro' },
  ]

  return { humorHoje, setHumorHoje, diasSemana }
}
