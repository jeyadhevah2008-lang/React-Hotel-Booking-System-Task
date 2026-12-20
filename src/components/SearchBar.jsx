import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, Search, Users } from 'lucide-react'
import { addDays, getTodayStr, validateBookingDates } from '../utils/dateUtils'

export default function SearchBar({ initialValues = {}, compact = false, onSearch }) {
  const navigate = useNavigate()
  const today = getTodayStr()

  const [checkIn, setCheckIn] = useState(initialValues.checkIn || today)
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || addDays(today, 2))
  const [guests, setGuests] = useState(String(initialValues.guests || 2))
  const [error, setError] = useState('')

  const handleCheckInChange = (val) => {
    setCheckIn(val)
    setError('')
    if (val && (!checkOut || checkOut <= val)) {
      setCheckOut(addDays(val, 1))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const check = validateBookingDates(checkIn, checkOut)
    if (!check.valid) {
      setError(check.error)
      return
    }
    setError('')

    if (onSearch) {
      onSearch({ checkIn, checkOut, guests: Number(guests) })
      return
    }

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: String(guests),
    })
    navigate(`/rooms?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full rounded-2xl border border-stone-200/90 bg-white shadow-2xl ${
        compact ? 'p-3 sm:p-4' : 'p-4 sm:p-5'
      }`}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_auto] lg:items-end lg:gap-4">
        {/* Check-in */}
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
            <CalendarDays className="h-3.5 w-3.5 text-[#A67C52]" />
            Check-in
          </span>
          <input
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            required
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-stone-900 outline-none transition focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
          />
        </label>

        {/* Check-out */}
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
            <CalendarDays className="h-3.5 w-3.5 text-[#A67C52]" />
            Check-out
          </span>
          <input
            type="date"
            min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value)
              setError('')
            }}
            required
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-stone-900 outline-none transition focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
          />
        </label>

        {/* Guests */}
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
            <Users className="h-3.5 w-3.5 text-[#A67C52]" />
            Guests
          </span>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-stone-900 outline-none transition focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </label>

        {/* Submit */}
        <button
          type="submit"
          className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#A67C52] px-6 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#8A643F] sm:col-span-2 lg:col-span-1 lg:w-auto"
        >
          <Search className="h-4 w-4" />
          Check Availability
        </button>
      </div>

      {error && (
        <p className="mt-2.5 text-xs font-medium text-rose-600" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
