import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createInitialBookings } from '../data/seed'
import {
  datesOverlap,
  getTodayStr,
  validateBookingDates,
} from '../utils/dateUtils'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.BOOKINGS, null)
    if (Array.isArray(stored) && stored.length > 0) return stored
    const initial = createInitialBookings()
    saveToStorage(STORAGE_KEYS.BOOKINGS, initial)
    return initial
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BOOKINGS, bookings)
  }, [bookings])

  const getActiveBookingsForRoom = useCallback(
    (roomId) =>
      bookings.filter(
        (b) => b.roomId === roomId && b.status !== 'Cancelled' && b.status !== 'Checked Out'
      ),
    [bookings]
  )

  const isRoomAvailable = useCallback(
    (roomId, checkIn, checkOut, excludeBookingId = null) => {
      if (!checkIn || !checkOut) return true
      return !bookings.some((b) => {
        if (b.roomId !== roomId) return false
        if (b.status === 'Cancelled') return false
        if (excludeBookingId && b.id === excludeBookingId) return false
        return datesOverlap(checkIn, checkOut, b.checkIn, b.checkOut)
      })
    },
    [bookings]
  )

  const createBooking = useCallback(
    ({ room, user, checkIn, checkOut, guests }) => {
      if (!user) {
        return { success: false, error: 'Please log in to confirm your booking.' }
      }
      const dateCheck = validateBookingDates(checkIn, checkOut)
      if (!dateCheck.valid) {
        return { success: false, error: dateCheck.error }
      }
      const guestCount = Number(guests) || 1
      if (guestCount < 1 || guestCount > room.capacity) {
        return {
          success: false,
          error: `Guest count must be between 1 and ${room.capacity} for this room.`,
        }
      }
      if (!isRoomAvailable(room.id, checkIn, checkOut)) {
        return {
          success: false,
          error:
            'This room is already booked for overlapping dates. Please choose different dates.',
        }
      }

      const nights = dateCheck.nights
      const nextSeq = 1001 + bookings.length + Math.floor(Math.random() * 50)
      const id = `BK-${nextSeq}`
      const newBooking = {
        id,
        roomId: room.id,
        roomNumber: room.roomNumber,
        roomName: room.name,
        roomType: room.type,
        roomImage: room.image,
        userId: user.id,
        guestName: user.name,
        guestEmail: user.email,
        checkIn,
        checkOut,
        nights,
        guests: guestCount,
        pricePerNight: room.pricePerNight,
        totalPrice: nights * room.pricePerNight,
        status: 'Confirmed',
        createdAt: getTodayStr(),
      }

      setBookings((prev) => [newBooking, ...prev])
      return { success: true, booking: newBooking }
    },
    [bookings.length, isRoomAvailable]
  )

  const cancelBooking = useCallback((bookingId, requestingUserId = null) => {
    const today = getTodayStr()
    const target = bookings.find((b) => b.id === bookingId)
    if (!target) {
      return { success: false, error: 'Booking not found.' }
    }
    if (requestingUserId && target.userId !== requestingUserId) {
      return { success: false, error: 'You cannot cancel another guest’s booking.' }
    }
    if (target.status === 'Cancelled') {
      return { success: false, error: 'This booking is already cancelled.' }
    }
    if (target.status === 'Checked In' || target.status === 'Checked Out') {
      return { success: false, error: 'Bookings that have already started cannot be cancelled.' }
    }
    if (target.checkIn <= today) {
      return { success: false, error: 'Only bookings that have not started yet can be cancelled.' }
    }

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled' } : b))
    )
    return { success: true }
  }, [bookings])

  const updateBookingStatus = useCallback((bookingId, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    )
    return { success: true }
  }, [])

  const getBookingsByUser = useCallback(
    (userId) => bookings.filter((b) => b.userId === userId),
    [bookings]
  )

  return (
    <BookingContext.Provider
      value={{
        bookings,
        isRoomAvailable,
        getActiveBookingsForRoom,
        getBookingsByUser,
        createBooking,
        cancelBooking,
        updateBookingStatus,
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBookings() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBookings must be used within BookingProvider')
  return ctx
}
