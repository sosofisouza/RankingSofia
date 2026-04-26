import { apiFetch } from './api'

export function getMoodSemanal() {
  return apiFetch('/caremood/semanal')
}

export function registrarHumor(humor) {
  return apiFetch('/caremood/registrar', {
    method: 'POST',
    body: JSON.stringify({ humor }),
  })
}
