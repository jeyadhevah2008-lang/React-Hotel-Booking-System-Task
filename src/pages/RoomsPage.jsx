import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarCheck, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useRooms } from '../context/RoomContext'
import { useBookings } from '../context/BookingContext'
import { ROOM_TYPES } from '../utils/constants'
import {
  diffNights,
  formatINR,
  formatShortDate,
  validateBookingDates,
} from '../utils/dateUtils'
import RoomCard from '../components/RoomCard'
import SearchBar from '../components/SearchBar'

export default function RoomsPage() {
  const { rooms } = useRooms()
  const { isRoomAvailable } = useBookings()
  const [searchParams, setSearchParams] = useSearchParams()

  const paramCheckIn = searchParams.get('checkIn') || ''
  const paramCheckOut = searchParams.get('checkOut') || ''
  const paramGuests = Number(searchParams.get('guests')) || 0
  const paramType = searchParams.get('type') || 'All'

  const maxAvailablePrice = useMemo(() => {
    const highest = Math.max(...rooms.map((r) => r.pricePerNight), 20000)
    return Math.ceil(highest / 1000) * 1000
  }, [rooms])

  const [selectedType, setSelectedType] = useState(
    ROOM_TYPES.includes(paramType) ? paramType : 'All'
  )
  const [maxPrice, setMaxPrice] = useState(maxAvailablePrice)
  const [sortBy, setSortBy] = useState('recommended')

  useEffect(() => {
    setSelectedType(ROOM_TYPES.includes(paramType) ? paramType : 'All')
  }, [paramType])

  useEffect(() => {
    setMaxPrice((prev) => (prev > maxAvailablePrice ? maxAvailablePrice : prev))
  }, [maxAvailablePrice])

  const validDateSearch =
    paramCheckIn &&
    paramCheckOut &&
    validateBookingDates(paramCheckIn, paramCheckOut).valid

  const nights = validDateSearch ? diffNights(paramCheckIn, paramCheckOut) : 0

  const handleDateSearch = ({ checkIn, checkOut, guests }) => {
    const next = new URLSearchParams(searchParams)
    next.set('checkIn', checkIn)
    next.set('checkOut', checkOut)
    next.set('guests', String(guests))
    setSearchParams(next)
  }

  const handleTypeSelect = (type) => {
    setSelectedType(type)
    const next = new URLSearchParams(searchParams)
    if (type === 'All') {
      next.delete('type')
    } else {
      next.set('type', type)
    }
    setSearchParams(next)
  }

  const handleResetFilters = () => {
    setSelectedType('All')
    setMaxPrice(maxAvailablePrice)
    setSortBy('recommended')
    setSearchParams({})
  }

  const filteredRooms = useMemo(() => {
    const list = rooms.filter((room) => {
      if (selectedType !== 'All' && room.type !== selectedType) return false
      if (room.pricePerNight > maxPrice) return false
      if (paramGuests > 0 && room.capacity < paramGuests) return false
      if (validDateSearch && !isRoomAvailable(room.id, paramCheckIn, paramCheckOut)) {
        return false
      }
      return true
    })

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerNight - b.pricePerNight)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerNight - a.pricePerNight)
    }
    if (sortBy === 'capacity') {
      return [...list].sort((a, b) => b.capacity - a.capacity)
    }
    return list
  }, [
    rooms,
    selectedType,
    maxPrice,
    paramGuests,
    validDateSearch,
    paramCheckIn,
    paramCheckOut,
    isRoomAvailable,
    sortBy,
  ])

  const detailQuery = useMemo(() => {
    const p = new URLSearchParams()
    if (validDateSearch) {
      p.set('checkIn', paramCheckIn)
      p.set('checkOut', paramCheckOut)
    }
    if (paramGuests > 0) {
      p.set('guests', String(paramGuests))
    }
    return p.toString()
  }, [validDateSearch, paramCheckIn, paramCheckOut, paramGuests])

  const hasActiveFilters =
    selectedType !== 'All' ||
    maxPrice < maxAvailablePrice ||
    validDateSearch ||
    paramGuests > 0

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-20">
      {/* Header Banner */}
      <div className="border-b border-stone-200/80 bg-[#F3EFE9]/70 pb-10 pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
            Curated Accommodations
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E] sm:text-4xl">
            Rooms & Suites
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
            Select your travel dates to see only rooms available for your stay, with instant
            overlap protection.
          </p>

          <div className="mt-7">
            <SearchBar
              compact
              initialValues={{
                checkIn: paramCheckIn,
                checkOut: paramCheckOut,
                guests: paramGuests || 2,
              }}
              onSearch={handleDateSearch}
            />
          </div>
        </div>
      </div>

      {/* Filters & Results */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Active Date Summary Pill */}
        {validDateSearch && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-medium">
              <CalendarCheck className="h-4 w-4 text-emerald-600" />
              <span>
                Showing rooms available from{' '}
                <strong>{formatShortDate(paramCheckIn)}</strong> to{' '}
                <strong>{formatShortDate(paramCheckOut)}</strong> ({nights}{' '}
                {nights === 1 ? 'night' : 'nights'})
                {paramGuests > 0 ? ` · ${paramGuests} ${paramGuests === 1 ? 'guest' : 'guests'}` : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              Clear dates
            </button>
          </div>
        )}

        {/* Filter Controls */}
        <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Room Type Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-400 uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Type:
            </span>
            {['All', ...ROOM_TYPES].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleTypeSelect(type)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition ${
                  selectedType === type
                    ? 'bg-[#18211E] text-white shadow-xs'
                    : 'bg-[#F3EFE9] text-stone-700 hover:bg-stone-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Price Slider & Sort */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex min-w-[210px] flex-col gap-1">
              <div className="flex items-center justify-between text-xs font-medium text-stone-600">
                <span>Max price / night</span>
                <span className="font-bold text-[#18211E] tabular-nums">
                  {formatINR(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={3000}
                max={maxAvailablePrice}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-stone-200 accent-[#A67C52]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-stone-800 outline-none focus:border-[#A67C52]"
              aria-label="Sort rooms"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="capacity">Capacity: Highest First</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-600 transition hover:border-stone-300 hover:bg-stone-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-medium text-stone-600">
            Showing <strong className="text-[#18211E] tabular-nums">{filteredRooms.length}</strong>{' '}
            of <span className="tabular-nums">{rooms.length}</span> rooms
          </p>
        </div>

        {/* Grid */}
        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                queryString={detailQuery}
                available={validDateSearch ? true : null}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
            <h3 className="text-lg font-semibold text-stone-900">
              No rooms match your current filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
              Try adjusting your room type, raising the maximum price, reducing guest count,
              or selecting different check-in and check-out dates.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#18211E] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A67C52]"
            >
              <RotateCcw className="h-4 w-4" />
              Show All Rooms
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
