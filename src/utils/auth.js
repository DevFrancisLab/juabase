import seedUsers from '../data/users.json'

const USERS_KEY = 'juabase_users'
const AUTH_KEY = 'authUser'

function _loadStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (e) {
    return null
  }
}

function _saveStoredUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list))
}

export function getUsers() {
  const stored = _loadStoredUsers()
  if (stored && Array.isArray(stored) && stored.length > 0) return stored
  // fallback to seed users
  return seedUsers
}

export function signup({ name, email, password }) {
  const users = getUsers()
  const exists = users.find((u) => u.email === email)
  if (exists) return { ok: false, error: 'User already exists' }
  const user = { id: Date.now(), name, email, password }
  const next = Array.isArray(users) ? [...users, user] : [user]
  _saveStoredUsers(next)
  localStorage.setItem(AUTH_KEY, JSON.stringify({ id: user.id, name: user.name, email: user.email }))
  return { ok: true, user }
}

export function login({ email, password }) {
  const users = getUsers()
  const user = users.find((u) => u.email === email)
  if (!user) return { ok: false, error: 'User not found' }

  // If stored user has a password field, require match; seed users might not have passwords so accept any.
  if (user.password && user.password !== password) {
    return { ok: false, error: 'Invalid credentials' }
  }

  localStorage.setItem(AUTH_KEY, JSON.stringify({ id: user.id, name: user.name, email: user.email }))
  return { ok: true, user }
}

export function logout() {
  localStorage.removeItem(AUTH_KEY)
}

export function getAuthUser() {
  const raw = localStorage.getItem(AUTH_KEY)
  try {
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

export function isAuthenticated() {
  return !!localStorage.getItem(AUTH_KEY)
}
