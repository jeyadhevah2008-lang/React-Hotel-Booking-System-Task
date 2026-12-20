import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Compass, Users, XCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useBookings } from '../context/BookingContext'
import { useToast } from '../context/ToastContext'
import { formatDateDisplay, formatINR, getTodayStr } from '../utils/dateUtils'
import StatusBadge from '../components/StatusBadge'
import ConfirmModal from '../components/ConfirmModal'

export default function MyBookingsPage() {
  const { currentUser } = useAuth()
  const { getBookingsByUser, cancelBooking } = useBookings()
  const { showToast } = useToast()
  const today = getTodayStr()

  const [tab, setTab] = useState('All')
  const [cancelTarget, setCancelTarget] = useState(null)

  const userBookings = useMemo(() => {
    return getBookingsByUser(currentUser?.id || '').sort((a, b) =>
      b.checkIn.localeCompare(a.checkIn)
    )
  }, [getBookingsByUser, currentUser])

  const filtered = useMemo(() => {
    if (tab === 'Upcoming') {
      return userBookings.filter(
        (b) =>
          (b.status === 'Pending' || b.status === 'Confirmed' || b.status === 'Checked In') &&
          b.checkOut >= today
      )
    }
    if (tab === 'Past') {
      return userBookings.filter(
        (b) => b.status === 'Checked Out' || (b.checkOut < today && b.status !== 'Cancelled')
      )
    }
    if (tab === 'Cancelled') {
      return userBookings.filter((b) => b.status === 'Cancelled')
    }
    return userBookings
  }, [userBookings, tab, today])

  const upcomingCount = userBookings.filter(
    (b) => (b.status === 'Pending' || b.status === 'Confirmed') && b.checkIn > today
  ).length

  const totalSpent = userBookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.totalPrice, 0)

  const canCancel = (booking) =>
    (booking.status === 'Pending' || booking.status === 'Confirmed') &&
    booking.checkIn > today

  const handleConfirmCancel = () => {
    if (!cancelTarget) return
    const res = cancelBooking(cancelTarget.id, currentUser?.id)
    if (res.success) {
      showToast(`Booking ${cancelTarget.id} has been cancelled.`, 'info')
    } else {
      showToast(res.error, 'error')
    }
    setCancelTarget(null)
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-8 pt-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
              Guest Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E]">
              My Bookings
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Manage your StayEase reservations, check status updates, or cancel upcoming
              stays.
            </p>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#18211E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A67C52]"
          >
            <Compass className="h-4 w-4" />
            Book Another Stay
          </Link>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Total Reservations
            </p>
            <p className="mt-2 text-3xl font-bold text-[#18211E] tabular-nums">
              {userBookings.length}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Upcoming Stays
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-700 tabular-nums">
              {upcomingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Total Value (Active)
            </p>
            <p className="mt-2 text-3xl font-bold text-[#A67C52] tabular-nums">
              {formatINR(totalSpent)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {['All', 'Upcoming', 'Past', 'Cancelled'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition ${
                tab === item
                  ? 'bg-[#18211E] text-white'
                  : 'bg-[#F3EFE9] text-stone-700 hover:bg-stone-200'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        <div className="mt-6 space-y-4">
          {filtered.length > 0 ? (
            filtered.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition hover:border-stone-300 md:flex-row"
              >
                <Link
                  to={`/rooms/${booking.roomId}`}
                  className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-100 md:aspect-auto md:w-64"
                >
                  <img
                    src={booking.roomImage}
                    alt={booking.roomName}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold tracking-wider text-[#A67C52] uppercase">
                            {booking.id}
                          </span>
                          <span className="text-stone-300">•</span>
                          <span className="text-xs font-medium text-stone-500">
                            {booking.roomType} · Room {booking.roomNumber}
                          </span>
                        </div>
                        <Link to={`/rooms/${booking.roomId}`}>
                          <h3 className="mt-1 text-xl font-bold text-[#18211E] hover:text-[#A67C52]">
                            {booking.roomName}
                          </h3>
                        </Link>
                      </div>
                      <StatusBadge status={booking.status} />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <CalendarDays className="h-4 w-4 text-[#A67C52]" />
                        {formatDateDisplay(booking.checkIn)} →{' '}
                        {formatDateDisplay(booking.checkOut)}
                        <span className="text-stone-400">
                          ({booking.nights} {booking.nights === 1 ? 'night' : 'nights'})
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Users className="h-4 w-4 text-[#A67C52]" />
                        {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-4">
                    <div>
                      <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                        Total Paid / Payable
                      </p>
                      <p className="text-xl font-bold text-[#18211E] tabular-nums">
                        {formatINR(booking.totalPrice)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        to={`/rooms/${booking.roomId}`}
                        className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                      >
                        View Room
                      </Link>
                      {canCancel(booking) && (
                        <button
                          type="button"
                          onClick={() => setCancelTarget(booking)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
              <h3 className="text-lg font-semibold text-stone-900">No bookings found</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
                {tab === 'All'
                  ? "You haven't made any reservations yet. Explore our rooms to plan your stay."
                  : `You don't have any ${tab.toLowerCase()} bookings right now.`}
              </p>
              <Link
                to="/rooms"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A67C52] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8A643F]"
              >
                Explore Rooms
              </Link>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(cancelTarget)}
        title="Cancel this reservation?"
        message={
          cancelTarget
            ? `Are you sure you want to cancel booking ${cancelTarget.id} for ${cancelTarget.roomName} (${formatDateDisplay(cancelTarget.checkIn)} – ${formatDateDisplay(cancelTarget.checkOut)})? This will free up the room immediately.`
            : ''
        }
        confirmLabel="Yes, Cancel Booking"
        cancelLabel="Keep Reservation"
        variant="danger"
        onConfirm={handleConfirmCancel}
        onClose={() => setCancelTarget(null)}
      />
    </div>
  )
}
