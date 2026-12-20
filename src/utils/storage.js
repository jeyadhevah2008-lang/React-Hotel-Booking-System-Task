export const STORAGE_KEYS = {
  USERS: 'stayease_users_v1',
  ROOMS: 'stayease_rooms_v1',
  BOOKINGS: 'stayease_bookings_v1',
  SESSION: 'stayease_session_v1',
}

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch (err) {
    console.error(`Failed to read localStorage key "${key}":`, err)
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.error(`Failed to save localStorage key "${key}":`, err)
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key)
  } catch (err) {
    console.error(`Failed to remove localStorage key "${key}":`, err)
  }
}
