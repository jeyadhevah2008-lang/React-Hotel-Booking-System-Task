import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { INITIAL_ROOMS } from '../data/rooms'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage'

const RoomContext = createContext(null)

export function RoomProvider({ children }) {
  const [rooms, setRooms] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.ROOMS, null)
    if (Array.isArray(stored) && stored.length > 0) return stored
    saveToStorage(STORAGE_KEYS.ROOMS, INITIAL_ROOMS)
    return INITIAL_ROOMS
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ROOMS, rooms)
  }, [rooms])

  const getRoomById = useCallback(
    (id) => rooms.find((room) => room.id === id) || null,
    [rooms]
  )

  const addRoom = useCallback(
    (roomData) => {
      const normalizedNumber = String(roomData.roomNumber).trim()
      if (rooms.some((r) => r.roomNumber.toLowerCase() === normalizedNumber.toLowerCase())) {
        return { success: false, error: `Room ${normalizedNumber} already exists.` }
      }
      const primaryImage = roomData.image.trim()
      const extraImages = (roomData.images || [])
        .map((url) => url.trim())
        .filter((url) => url && url !== primaryImage)
      const newRoom = {
        id: `room-${Date.now()}`,
        roomNumber: normalizedNumber,
        name: roomData.name.trim(),
        type: roomData.type,
        pricePerNight: Number(roomData.pricePerNight),
        capacity: Number(roomData.capacity),
        sizeSqFt: Number(roomData.sizeSqFt) || (roomData.type === 'Suite' ? 680 : roomData.type === 'Deluxe' ? 430 : 300),
        bedType: roomData.bedType?.trim() || (roomData.type === 'Standard' ? 'Queen Bed' : 'King Bed'),
        image: primaryImage,
        images: [primaryImage, ...extraImages],
        amenities: roomData.amenities || [],
        description:
          roomData.description?.trim() ||
          'Thoughtfully appointed accommodations crafted for a restful StayEase experience.',
      }
      setRooms((prev) => [...prev, newRoom])
      return { success: true, room: newRoom }
    },
    [rooms]
  )

  const updateRoom = useCallback(
    (id, updates) => {
      const normalizedNumber = String(updates.roomNumber).trim()
      if (
        rooms.some(
          (r) =>
            r.id !== id && r.roomNumber.toLowerCase() === normalizedNumber.toLowerCase()
        )
      ) {
        return { success: false, error: `Room ${normalizedNumber} is already in use.` }
      }
      const primaryImage = updates.image.trim()
      const extraImages = (updates.images || [])
        .map((url) => url.trim())
        .filter((url) => url && url !== primaryImage)

      setRooms((prev) =>
        prev.map((room) =>
          room.id === id
            ? {
                ...room,
                roomNumber: normalizedNumber,
                name: updates.name.trim(),
                type: updates.type,
                pricePerNight: Number(updates.pricePerNight),
                capacity: Number(updates.capacity),
                sizeSqFt: Number(updates.sizeSqFt) || room.sizeSqFt,
                bedType: updates.bedType?.trim() || room.bedType,
                image: primaryImage,
                images: [primaryImage, ...extraImages],
                amenities: updates.amenities || [],
                description: updates.description?.trim() || room.description,
              }
            : room
        )
      )
      return { success: true }
    },
    [rooms]
  )

  const deleteRoom = useCallback((id) => {
    setRooms((prev) => prev.filter((room) => room.id !== id))
    return { success: true }
  }, [])

  return (
    <RoomContext.Provider
      value={{
        rooms,
        getRoomById,
        addRoom,
        updateRoom,
        deleteRoom,
      }}
    >
      {children}
    </RoomContext.Provider>
  )
}

export function useRooms() {
  const ctx = useContext(RoomContext)
  if (!ctx) throw new Error('useRooms must be used within RoomProvider')
  return ctx
}
