/**
 * Serviço de API — Cliente para backend MENSURA OS 2.1
 */

const API_BASE = 'http://localhost:3001/api'

// Helper para requisições
async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

// ─── OBRAS ───────────────────────────────────────────────────────────────
export const obrasAPI = {
  getAll: () => request('/obras'),
  getById: (id) => request(`/obras/${id}`),
  create: (data) => request('/obras', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/obras/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

// ─── TAREFAS ──────────────────────────────────────────────────────────────
export const tarefasAPI = {
  getAll: (obra_id) => request(`/tarefas?obra_id=${obra_id}`),
  getById: (id) => request(`/tarefas/${id}`),
  create: (data) => request('/tarefas', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/tarefas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

// ─── RESTRIÇÕES ───────────────────────────────────────────────────────────
export const restricoesAPI = {
  getAll: (obra_id) => request(`/restricoes?obra_id=${obra_id}`),
  getVencidas: () => request('/restricoes/alerta/vencidas'),
  create: (data) => request('/restricoes', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/restricoes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

// ─── RISCOS ────────────────────────────────────────────────────────────────
export const riscosAPI = {
  getAll: (obra_id) => request(`/riscos?obra_id=${obra_id}`),
  getCriticos: () => request('/riscos/alerta/criticos'),
  getVencidos: () => request('/riscos/alerta/vencidos'),
  create: (data) => request('/riscos', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/riscos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

// ─── SEMANAS LEAN ──────────────────────────────────────────────────────────
export const semanasAPI = {
  getAll: (obra_id) => request(`/semanas?obra_id=${obra_id}`),
  getById: (id) => request(`/semanas/${id}`),
  create: (data) => request('/semanas', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/semanas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

// ─── EQUIPE ────────────────────────────────────────────────────────────────
export const equipeAPI = {
  getAll: () => request('/equipe'),
  getById: (id) => request(`/equipe/${id}`),
  getEmAlerta: () => request('/equipe/alerta/desempenho'),
  create: (data) => request('/equipe', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/equipe/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

export default {
  obrasAPI,
  tarefasAPI,
  restricoesAPI,
  riscosAPI,
  semanasAPI,
  equipeAPI,
}
