export function toDateStr(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getTodayStr() {
  return toDateStr(new Date())
}

export function parseDateStr(dateStr) {
  if (!dateStr) return null
  const [y, m, d] = dateStr.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

export function addDays(dateStr, days) {
  const dt = parseDateStr(dateStr)
  if (!dt) return ''
  dt.setDate(dt.getDate() + days)
  return toDateStr(dt)
}

export function diffNights(checkIn, checkOut) {
  const start = parseDateStr(checkIn)
  const end = parseDateStr(checkOut)
  if (!start || !end) return 0
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.round((end.getTime() - start.getTime()) / msPerDay)
}

export function datesOverlap(startA, endA, startB, endB) {
  if (!startA || !endA || !startB || !endB) return false
  return startA < endB && endA > startB
}

export function isDateInRangeInclusive(target, start, end) {
  if (!target || !start || !end) return false
  return target >= start && target <= end
}

export function formatDateDisplay(dateStr, options = {}) {
  const dt = parseDateStr(dateStr)
  if (!dt) return '—'
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  })
}

export function formatShortDate(dateStr) {
  const dt = parseDateStr(dateStr)
  if (!dt) return '—'
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}

export function formatINR(amount) {
  const num = Number(amount) || 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num)
}

export function validateBookingDates(checkIn, checkOut) {
  const today = getTodayStr()
  if (!checkIn || !checkOut) {
    return { valid: false, error: 'Please select both check-in and check-out dates.' }
  }
  if (checkIn < today) {
    return { valid: false, error: 'Check-in date cannot be in the past.' }
  }
  if (checkOut < today) {
    return { valid: false, error: 'Check-out date cannot be in the past.' }
  }
  if (checkOut <= checkIn) {
    return { valid: false, error: 'Check-out date must be after check-in date.' }
  }
  return { valid: true, nights: diffNights(checkIn, checkOut) }
}
