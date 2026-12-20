import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Maximize2,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useRooms } from '../context/RoomContext'
import { useBookings } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import {
  addDays,
  formatDateDisplay,
  formatINR,
  getTodayStr,
  validateBookingDates,
} from '../utils/dateUtils'

export default function RoomDetailsPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { getRoomById } = useRooms()
  const { isRoomAvailable, getActiveBookingsForRoom, createBooking } = useBookings()
  const { currentUser, isCustomer } = useAuth()
  const { showToast } = useToast()

  const room = getRoomById(id)
  const today = getTodayStr()

  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || today)
  const [checkOut, setCheckOut] = useState(
    searchParams.get('checkOut') || addDays(today, 2)
  )
  const [guests, setGuests] = useState(() => {
    const requested = Number(searchParams.get('guests')) || 2
    return room ? Math.min(requested, room.capacity) : requested
  })
  const [formError, setFormError] = useState('')

  useEffect(() => {
    setActiveImageIdx(0)
    setFormError('')
    if (room) {
      setGuests((prev) => Math.min(Math.max(1, prev), room.capacity))
    }
  }, [id, room])

  const gallery = useMemo(() => {
    if (!room) return []
    if (Array.isArray(room.images) && room.images.length > 0) return room.images
    return [room.image]
  }, [room])

  const activeBookings = useMemo(
    () => (room ? getActiveBookingsForRoom(room.id) : []),
    [room, getActiveBookingsForRoom]
  )

  const upcomingBooked = useMemo(
    () =>
      activeBookings
        .filter((b) => b.checkOut >= today)
        .sort((a, b) => a.checkIn.localeCompare(b.checkIn)),
    [activeBookings, today]
  )

  if (!room) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#FAF9F6] px-4 pt-24 text-center">
        <h1 className="text-2xl font-bold text-[#18211E]">Room Not Found</h1>
        <p className="mt-2 text-sm text-stone-600">
          This room may have been removed or the link is no longer valid.
        </p>
        <Link
          to="/rooms"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#18211E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#A67C52]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Rooms
        </Link>
      </div>
    )
  }

  const dateValidation = validateBookingDates(checkIn, checkOut)
  const nights = dateValidation.valid ? dateValidation.nights : 0
  const roomFree = dateValidation.valid
    ? isRoomAvailable(room.id, checkIn, checkOut)
    : false
  const totalPrice = nights * room.pricePerNight

  const handleCheckInChange = (val) => {
    setCheckIn(val)
    setFormError('')
    if (val && (!checkOut || checkOut <= val)) {
      setCheckOut(addDays(val, 1))
    }
  }

  const handleBookNow = (e) => {
    e.preventDefault()
    setFormError('')

    if (!dateValidation.valid) {
      setFormError(dateValidation.error)
      return
    }
    if (!roomFree) {
      setFormError(
        'This room is already reserved for overlapping dates. Please choose different dates.'
      )
      return
    }
    if (!currentUser || !isCustomer) {
      const returnParams = new URLSearchParams({
        checkIn,
        checkOut,
        guests: String(guests),
      }).toString()
      showToast('Please log in as a customer to confirm your booking.', 'info')
      navigate('/login', {
        state: {
          from: {
            pathname: location.pathname,
            search: `?${returnParams}`,
          },
        },
      })
      return
    }

    const result = createBooking({
      room,
      user: currentUser,
      checkIn,
      checkOut,
      guests,
    })

    if (!result.success) {
      setFormError(result.error)
      return
    }

    showToast(`Booking ${result.booking.id} confirmed for ${room.name}!`, 'success')
    navigate('/my-bookings')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          to="/rooms"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition hover:text-[#A67C52]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all rooms
        </Link>

        {/* Title Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#18211E] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F3EFE9] uppercase">
                {room.type}
              </span>
              <span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[11px] font-semibold text-stone-700">
                Room {room.roomNumber}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#18211E] sm:text-4xl">
              {room.name}
            </h1>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-medium tracking-wider text-stone-400 uppercase">
              Nightly Rate
            </p>
            <p className="text-3xl font-bold text-[#18211E] tabular-nums">
              {formatINR(room.pricePerNight)}
              <span className="text-sm font-normal text-stone-500"> / night</span>
            </p>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_220px]">
          <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
            <img
              src={gallery[activeImageIdx] || room.image}
              alt={`${room.name} view ${activeImageIdx + 1}`}
              className="h-full w-full object-cover transition duration-300"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:pb-0">
            {gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`relative aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-xl border-2 transition lg:w-full ${
                  idx === activeImageIdx
                    ? 'border-[#A67C52] ring-2 ring-[#A67C52]/20'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${room.name} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content + Sticky Booking Form */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_400px] lg:items-start">
          {/* Left: Details */}
          <div className="space-y-8">
            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE9] text-[#A67C52]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                    Capacity
                  </p>
                  <p className="text-sm font-semibold text-stone-900">
                    Up to {room.capacity} {room.capacity === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE9] text-[#A67C52]">
                  <BedDouble className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                    Bedding
                  </p>
                  <p className="text-sm font-semibold text-stone-900">
                    {room.bedType || 'King Bed'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE9] text-[#A67C52]">
                  <Maximize2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                    Room Size
                  </p>
                  <p className="text-sm font-semibold text-stone-900">
                    {room.sizeSqFt || 380} sq ft
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-[#18211E]">About This Room</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                {room.description}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-xl font-bold text-[#18211E]">Room Amenities</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {room.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 rounded-xl border border-stone-200/80 bg-white px-4 py-3 text-sm font-medium text-stone-700"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Reserved Dates Info */}
            {upcomingBooked.length > 0 && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-900">
                  <CalendarDays className="h-4 w-4 text-amber-600" />
                  Currently Reserved Dates
                </h3>
                <p className="mt-1 text-xs text-amber-800">
                  To prevent double bookings, overlapping dates with the stays below cannot be
                  reserved:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {upcomingBooked.map((b) => (
                    <span
                      key={b.id}
                      className="rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900"
                    >
                      {formatDateDisplay(b.checkIn, { year: undefined })} →{' '}
                      {formatDateDisplay(b.checkOut, { year: undefined })}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Sticky Book Now Card */}
          <aside className="rounded-2xl border border-stone-200 bg-white p-6 shadow-lg lg:sticky lg:top-28">
            <div className="flex items-baseline justify-between border-b border-stone-100 pb-4">
              <div>
                <span className="text-2xl font-bold text-[#18211E] tabular-nums">
                  {formatINR(room.pricePerNight)}
                </span>
                <span className="text-sm text-stone-500"> / night</span>
              </div>
              <span className="text-xs font-semibold text-emerald-700">Best Direct Rate</span>
            </div>

            <form onSubmit={handleBookNow} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
                    Check-in
                  </span>
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    required
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3 py-2.5 text-sm font-medium text-stone-900 outline-none focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
                    Check-out
                  </span>
                  <input
                    type="date"
                    min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value)
                      setFormError('')
                    }}
                    required
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3 py-2.5 text-sm font-medium text-stone-900 outline-none focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
                  Guests (Max {room.capacity})
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-3 py-2.5 text-sm font-medium text-stone-900 outline-none focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
                >
                  {Array.from({ length: room.capacity }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </label>

              {/* Availability Status Indicator */}
              {dateValidation.valid ? (
                roomFree ? (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    Great news! This room is available for your dates.
                  </div>
                ) : (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    Already booked for overlapping dates. Please choose different dates.
                  </div>
                )
              ) : (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  {dateValidation.error}
                </div>
              )}

              {/* Price Summary */}
              {dateValidation.valid && (
                <div className="space-y-2.5 rounded-xl bg-[#FAF9F6] p-4 text-sm">
                  <div className="flex items-center justify-between text-stone-600">
                    <span>
                      {formatINR(room.pricePerNight)} × {nights}{' '}
                      {nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span className="font-medium text-stone-900 tabular-nums">
                      {formatINR(totalPrice)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-stone-200 pt-2.5 font-bold text-[#18211E]">
                    <span>Total Price</span>
                    <span className="text-lg tabular-nums">{formatINR(totalPrice)}</span>
                  </div>
                </div>
              )}

              {formError && (
                <p className="text-xs font-medium text-rose-600" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={!dateValidation.valid || !roomFree}
                className="w-full rounded-xl bg-[#A67C52] px-5 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#8A643F] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
              >
                {currentUser && isCustomer
                  ? `Confirm Booking · ${dateValidation.valid ? formatINR(totalPrice) : ''}`
                  : 'Login to Book Now'}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-stone-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#A67C52]" />
                Free cancellation anytime before check-in day
              </p>
            </form>
          </aside>
        </div>
      </div>
    </div>
  )
}
