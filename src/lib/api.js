// Thin fetch wrapper for the SPOKE API (server/). One place that knows the
// base URL, attaches the auth token, and turns error responses into
// exceptions with the server's actual message — callers just try/catch.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
const TOKEN_KEY = 'spoke_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { }
  if (body) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let res
  try {
    res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
  } catch {
    throw new Error("Can't reach the SPOKE API — is the server running? (npm run dev:server)")
  }

  const isJson = res.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await res.json() : null

  if (!res.ok) {
    throw new Error(data?.error?.message || `Request failed (${res.status})`)
  }
  return data
}

export const api = {
  health: () => request('/health'),

  getStations: () => request('/stations').then((d) => d.stations),
  getBikes: () => request('/bikes').then((d) => d.bikes),
  getPlans: () => request('/plans').then((d) => d.plans),
  getNetworkStats: () => request('/network/stats'),

  register: ({ name, email, password }) => request('/auth/register', { method: 'POST', body: { name, email, password } }),
  login: ({ email, password }) => request('/auth/login', { method: 'POST', body: { email, password } }),
  me: () => request('/auth/me', { auth: true }).then((d) => d.rider),

  reserve: ({ bikeSlug, stationId }) => request('/reservations', { method: 'POST', body: { bikeSlug, stationId }, auth: true }),
  myReservations: () => request('/reservations/mine', { auth: true }).then((d) => d.reservations),

  sendInquiry: ({ name, email, message }) => request('/inquiries', { method: 'POST', body: { name, email, message } }),
}
