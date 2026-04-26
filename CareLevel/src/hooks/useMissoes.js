import { useState, useEffect } from 'react'
import { getMissoes } from '../services/missaoService'

export function useMissoes() {
  const [missoes, setMissoes]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [erro, setErro]         = useState(null)

  useEffect(() => {
    getMissoes()
      .then(setMissoes)
      .catch(setErro)
      .finally(() => setLoading(false))
  }, [])

  return { missoes, loading, erro }
}
