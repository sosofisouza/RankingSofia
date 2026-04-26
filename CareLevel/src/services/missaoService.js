import { apiFetch } from './api'

export function getMissoes() {
  return apiFetch('/missoes')
}

export function completarMissao(id) {
  return apiFetch(`/missoes/${id}/completar`, { method: 'POST' })
}
