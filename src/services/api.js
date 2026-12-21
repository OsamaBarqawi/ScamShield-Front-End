const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export async function post(path, body, type) {
  let res
  try {
    res = await fetch(`${BASE}/api/scan/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': type },
      body,
    })
  } catch {
    throw new Error('Cannot reach the server. Check that ApiServer is running on port 8080.')
  }
  const data = await res.json().catch(() => null)
  if (!res.ok || !data) throw new Error(data?.error || `Request failed (${res.status}).`)
  if (data.successful === false) throw new Error(data.errorMessage || 'The scan failed.')
  return data
}