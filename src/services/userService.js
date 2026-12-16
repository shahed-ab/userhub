const BASE_URL = 'https://jsonplaceholder.typicode.com'

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json()
}

export function getUsers(options) {
  return fetchJson(`${BASE_URL}/users`, options)
}

export function getUserById(id, options) {
  return fetchJson(`${BASE_URL}/users/${id}`, options)
}
