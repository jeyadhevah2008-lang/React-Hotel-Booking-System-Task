import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BedDouble,
  CalendarCheck2,
  CalendarRange,
  DoorOpen,
  IndianRupee,
} from 'lucide-react'
import { useRooms } from '../../context/RoomContext'
import { useBookings } from '../../context/BookingContext'
import { ROOM_TYPES } from '../../utils/constants'
import { formatDateDisplay, formatINR, getTodayStr } from '../../utils/dateUtils'
import StatusBadge from '../../components/StatusBadge'

export default function AdminDashboardPage() {
  const { rooms } = useRooms()
  const { bookings } = useBookings()
  const today = getTodayStr()

  const totalRooms = rooms.length
  const totalBookings = bookings.length

  const todaysCheckIns = bookings.filter(
    (b) => b.checkIn === today && b.status !== 'Cancelled'
  )

  const occupiedRoomIdsToday = new Set(
    bookings
      .filter((b) => {
        if (b.status === 'Cancelled' || b.status === 'Checked Out') return false
        return b.checkIn <= today && b.checkOut > today
      })
      .map((b) => b.roomId)
  )

  const availableRoomsToday = Math.max(0, totalRooms - occupiedRoomIdsToday.size)

  const totalRevenue = bookings
    .filter((b) =>
      ['Confirmed', 'Checked In', 'Checked Out'].includes(b.status)
    )
    .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0)

  const occupancyPct = totalRooms
    ? Math.round((occupiedRoomIdsToday.size / totalRooms) * 100)
    : 0

  const kpis = [
    {
      label: 'Total Rooms',
      value: totalRooms,
      helper: `${ROOM_TYPES.length} categories`,
      icon: BedDouble,
      tint: 'bg-stone-100 text-stone-800',
    },
    {
      label: 'Total Bookings',
      value: totalBookings,
      helper: `${bookings.filter((b) => b.status === 'Pending').length} pending review`,
      icon: CalendarRange,
      tint: 'bg-sky-50 text-sky-700',
    },
    {
      label: "Today's Check-ins",
      value: todaysCheckIns.length,
      helper: formatDateDisplay(today),
      icon: CalendarCheck2,
      tint: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Available Rooms Today',
      value: availableRoomsToday,
      helper: `${occupancyPct}% occupied tonight`,
      icon: DoorOpen,
      tint: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Total Revenue',
      value: formatINR(totalRevenue),
      helper: 'Confirmed, Checked In & Out',
      icon: IndianRupee,
      tint: 'bg-[#F3EFE9] text-[#8A643F]',
      span: 'sm:col-span-2 xl:col-span-1',
    },
  ]

  const recentBookings = [...bookings]
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '') || b.id.localeCompare(a.id))
    .slice(0, 6)

  const breakdownByType = ROOM_TYPES.map((type) => {
    const typeRooms = rooms.filter((r) => r.type === type)
    const occupiedCount = typeRooms.filter((r) => occupiedRoomIdsToday.has(r.id)).length
    return {
      type,
      total: typeRooms.length,
      occupied: occupiedCount,
      available: Math.max(0, typeRooms.length - occupiedCount),
    }
  })

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#18211E] sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Live snapshot of StayEase rooms, reservations, and revenue for{' '}
            {formatDateDisplay(today)}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/rooms"
            className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50"
          >
            Manage Rooms
          </Link>
          <Link
            to="/admin/bookings"
            className="rounded-xl bg-[#A67C52] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#8A643F]"
          >
            View All Bookings
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {kpis.map(({ label, value, helper, icon: Icon, tint, span = '' }) => (
          <div
            key={label}
            className={`rounded-2xl border border-stone-200 bg-white p-5 shadow-xs ${span}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
                {label}
              </p>
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tint}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-[#18211E] tabular-nums xl:text-3xl">
              {value}
            </p>
            <p className="mt-1 text-xs text-stone-500">{helper}</p>
          </div>
        ))}
      </div>

      {/* Bottom Grid: Recent Bookings + Room Availability by Type */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* Recent Bookings */}
        <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4 sm:px-6">
            <h2 className="text-base font-bold text-[#18211E]">Recent Bookings</h2>
            <Link
              to="/admin/bookings"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#A67C52] hover:text-[#8A643F]"
            >
              See all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#FAF9F6] text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                <tr>
                  <th className="px-5 py-3">Booking</th>
                  <th className="px-5 py-3">Guest</th>
                  <th className="px-5 py-3">Room</th>
                  <th className="px-5 py-3">Dates</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="transition hover:bg-[#FAF9F6]/70">
                    <td className="px-5 py-3.5 font-semibold text-[#A67C52]">{b.id}</td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-stone-900">{b.guestName}</p>
                      <p className="text-xs text-stone-500">{b.guestEmail}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-stone-900">Room {b.roomNumber}</p>
                      <p className="text-xs text-stone-500">{b.roomType}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-stone-600">
                      {formatDateDisplay(b.checkIn, { year: undefined })} →{' '}
                      {formatDateDisplay(b.checkOut, { year: undefined })}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-stone-900 tabular-nums">
                      {formatINR(b.totalPrice)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={b.status} />
                    </td>
                  </tr>
                ))}
                {recentBookings.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-stone-500">
                      No bookings yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Availability Today by Room Type */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-base font-bold text-[#18211E]">Availability Today</h2>
          <p className="mt-1 text-xs text-stone-500">
            Room inventory breakdown by category.
          </p>

          <div className="mt-6 space-y-5">
            {breakdownByType.map((item) => {
              const availPct = item.total
                ? Math.round((item.available / item.total) * 100)
                : 0
              return (
                <div key={item.type}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-stone-800">{item.type}</span>
                    <span className="text-xs font-medium text-stone-500 tabular-nums">
                      <strong className="text-emerald-700">{item.available}</strong> free /{' '}
                      {item.total} total
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
                    <div
                      className="h-full rounded-full bg-[#A67C52] transition-all"
                      style={{ width: `${availPct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-7 rounded-xl bg-[#FAF9F6] p-4">
            <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
              Today&apos;s Check-ins ({todaysCheckIns.length})
            </p>
            <div className="mt-2.5 space-y-2">
              {todaysCheckIns.length > 0 ? (
                todaysCheckIns.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="font-medium text-stone-800">
                      {b.guestName} · Room {b.roomNumber}
                    </span>
                    <StatusBadge status={b.status} />
                  </div>
                ))
              ) : (
                <p className="text-xs text-stone-500">No check-ins scheduled for today.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
