import { useMemo, useState } from 'react'
import { CalendarDays, RotateCcw, Search } from 'lucide-react'
import { useBookings } from '../../context/BookingContext'
import { useToast } from '../../context/ToastContext'
import { BOOKING_STATUSES } from '../../utils/constants'
import {
  formatDateDisplay,
  formatINR,
  isDateInRangeInclusive,
} from '../../utils/dateUtils'
import StatusBadge from '../../components/StatusBadge'

export default function AdminBookingsPage() {
  const { bookings, updateBookingStatus } = useBookings()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [dateFilter, setDateFilter] = useState('')

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase()
    return bookings
      .filter((b) => {
        if (statusFilter !== 'All' && b.status !== statusFilter) return false
        if (dateFilter && !isDateInRangeInclusive(dateFilter, b.checkIn, b.checkOut)) {
          return false
        }
        if (!q) return true
        return (
          b.id.toLowerCase().includes(q) ||
          b.guestName.toLowerCase().includes(q) ||
          b.guestEmail.toLowerCase().includes(q) ||
          b.roomNumber.toLowerCase().includes(q) ||
          b.roomName.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.checkIn.localeCompare(a.checkIn))
  }, [bookings, search, statusFilter, dateFilter])

  const handleStatusChange = (bookingId, newStatus) => {
    updateBookingStatus(bookingId, newStatus)
    showToast(`Booking ${bookingId} status updated to ${newStatus}.`, 'success')
  }

  const hasFilters = search || statusFilter !== 'All' || dateFilter

  const resetFilters = () => {
    setSearch('')
    setStatusFilter('All')
    setDateFilter('')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#18211E] sm:text-3xl">
            Bookings Management
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Filter reservations by stay date or status and update guest check-in statuses.
          </p>
        </div>
        <p className="text-xs font-semibold text-stone-500 tabular-nums">
          {filteredBookings.length} of {bookings.length} reservations
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-stone-200 bg-white p-4 md:grid-cols-[1fr_200px_200px_auto] md:items-center">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search booking ID, guest, or room..."
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
          />
        </div>

        <div className="relative">
          <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by date"
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium outline-none focus:border-[#A67C52] focus:bg-white"
        >
          <option value="All">All Statuses</option>
          {BOOKING_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3.5 py-2.5 text-xs font-semibold text-stone-600 hover:bg-stone-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="bg-[#FAF9F6] text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Booking ID</th>
                <th className="px-5 py-3.5">Guest</th>
                <th className="px-5 py-3.5">Room</th>
                <th className="px-5 py-3.5">Check-in → Check-out</th>
                <th className="px-5 py-3.5">Guests</th>
                <th className="px-5 py-3.5 text-right">Total</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="transition hover:bg-[#FAF9F6]/60">
                  <td className="px-5 py-4 font-bold text-[#A67C52]">{b.id}</td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-stone-900">{b.guestName}</p>
                    <p className="text-xs text-stone-500">{b.guestEmail}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-stone-900">
                      Room {b.roomNumber} · {b.roomType}
                    </p>
                    <p className="text-xs text-stone-500">{b.roomName}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-stone-700">
                    <p className="font-medium">
                      {formatDateDisplay(b.checkIn)} → {formatDateDisplay(b.checkOut)}
                    </p>
                    <p className="text-stone-400">
                      {b.nights} {b.nights === 1 ? 'night' : 'nights'}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-stone-700 tabular-nums">{b.guests}</td>
                  <td className="px-5 py-4 text-right font-bold text-[#18211E] tabular-nums">
                    {formatINR(b.totalPrice)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      aria-label={`Change status for ${b.id}`}
                      className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800 outline-none focus:border-[#A67C52]"
                    >
                      {BOOKING_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-sm text-stone-500">
                    No bookings found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
