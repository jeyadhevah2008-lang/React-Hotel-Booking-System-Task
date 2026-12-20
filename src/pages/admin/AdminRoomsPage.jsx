import { useMemo, useState } from 'react'
import { Edit3, Plus, Search, Trash2, Users, X } from 'lucide-react'
import { useRooms } from '../../context/RoomContext'
import { useBookings } from '../../context/BookingContext'
import { useToast } from '../../context/ToastContext'
import { ALL_AMENITIES, ROOM_TYPES } from '../../utils/constants'
import { formatINR } from '../../utils/dateUtils'
import ConfirmModal from '../../components/ConfirmModal'

const EMPTY_FORM = {
  roomNumber: '',
  name: '',
  type: 'Standard',
  pricePerNight: '',
  capacity: '2',
  sizeSqFt: '',
  bedType: '',
  image: '',
  extraImages: '',
  amenities: ['Free Wi-Fi', 'Air Conditioning', 'Smart TV'],
  description: '',
}

export default function AdminRoomsPage() {
  const { rooms, addRoom, updateRoom, deleteRoom } = useRooms()
  const { bookings } = useBookings()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filteredRooms = useMemo(() => {
    const q = search.trim().toLowerCase()
    return rooms.filter((room) => {
      if (typeFilter !== 'All' && room.type !== typeFilter) return false
      if (!q) return true
      return (
        room.name.toLowerCase().includes(q) ||
        room.roomNumber.toLowerCase().includes(q) ||
        room.type.toLowerCase().includes(q)
      )
    })
  }, [rooms, search, typeFilter])

  const openAddModal = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setFormError('')
    setModalOpen(true)
  }

  const openEditModal = (room) => {
    setEditingId(room.id)
    const extras = (room.images || []).filter((url) => url !== room.image)
    setForm({
      roomNumber: room.roomNumber,
      name: room.name,
      type: room.type,
      pricePerNight: String(room.pricePerNight),
      capacity: String(room.capacity),
      sizeSqFt: room.sizeSqFt ? String(room.sizeSqFt) : '',
      bedType: room.bedType || '',
      image: room.image,
      extraImages: extras.join('\n'),
      amenities: [...(room.amenities || [])],
      description: room.description || '',
    })
    setFormError('')
    setModalOpen(true)
  }

  const toggleAmenity = (amenity) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')

    if (!form.roomNumber.trim() || !form.name.trim()) {
      setFormError('Room number and room name are required.')
      return
    }
    if (!form.image.trim() || !/^https?:\/\/.+/i.test(form.image.trim())) {
      setFormError('Please provide a valid image URL starting with http:// or https://.')
      return
    }
    if (Number(form.pricePerNight) <= 0) {
      setFormError('Price per night must be greater than zero.')
      return
    }
    if (Number(form.capacity) < 1) {
      setFormError('Capacity must be at least 1 guest.')
      return
    }

    const extraImageList = form.extraImages
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => /^https?:\/\/.+/i.test(s))

    const payload = {
      roomNumber: form.roomNumber,
      name: form.name,
      type: form.type,
      pricePerNight: Number(form.pricePerNight),
      capacity: Number(form.capacity),
      sizeSqFt: form.sizeSqFt ? Number(form.sizeSqFt) : undefined,
      bedType: form.bedType,
      image: form.image,
      images: [form.image.trim(), ...extraImageList],
      amenities: form.amenities,
      description: form.description,
    }

    const result = editingId
      ? updateRoom(editingId, payload)
      : addRoom(payload)

    if (!result.success) {
      setFormError(result.error)
      return
    }

    showToast(
      editingId
        ? `Room ${form.roomNumber} updated successfully.`
        : `Room ${form.roomNumber} added to inventory.`,
      'success'
    )
    setModalOpen(false)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    deleteRoom(deleteTarget.id)
    showToast(`Room ${deleteTarget.roomNumber} deleted.`, 'info')
    setDeleteTarget(null)
  }

  const activeBookingsCount = (roomId) =>
    bookings.filter(
      (b) => b.roomId === roomId && ['Pending', 'Confirmed', 'Checked In'].includes(b.status)
    ).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#18211E] sm:text-3xl">
            Manage Rooms
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Add new suites, update nightly rates, or remove rooms from your inventory.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A67C52] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8A643F]"
        >
          <Plus className="h-4 w-4" />
          Add New Room
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by room number or name..."
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2 pl-10 pr-4 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...ROOM_TYPES].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                typeFilter === t
                  ? 'bg-[#18211E] text-white'
                  : 'bg-[#F3EFE9] text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Rooms Table */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-[#FAF9F6] text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Room</th>
                <th className="px-5 py-3.5">Number</th>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Capacity</th>
                <th className="px-5 py-3.5 text-right">Price / Night</th>
                <th className="px-5 py-3.5">Amenities</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredRooms.map((room) => (
                <tr key={room.id} className="transition hover:bg-[#FAF9F6]/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="h-12 w-16 shrink-0 rounded-lg object-cover bg-stone-100"
                      />
                      <span className="font-semibold text-stone-900">{room.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-stone-700">
                    {room.roomNumber}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-[#F3EFE9] px-2.5 py-1 text-xs font-semibold text-stone-800">
                      {room.type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 text-stone-600">
                      <Users className="h-3.5 w-3.5 text-[#A67C52]" />
                      {room.capacity}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-bold text-[#18211E] tabular-nums">
                    {formatINR(room.pricePerNight)}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex max-w-[220px] flex-wrap gap-1">
                      {room.amenities.slice(0, 2).map((a) => (
                        <span
                          key={a}
                          className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600"
                        >
                          {a}
                        </span>
                      ))}
                      {room.amenities.length > 2 && (
                        <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-500">
                          +{room.amenities.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(room)}
                        className="rounded-lg border border-stone-200 p-2 text-stone-600 transition hover:border-[#A67C52] hover:text-[#A67C52]"
                        title="Edit room"
                        aria-label={`Edit room ${room.roomNumber}`}
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(room)}
                        className="rounded-lg border border-stone-200 p-2 text-stone-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                        title="Delete room"
                        aria-label={`Delete room ${room.roomNumber}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredRooms.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-sm text-stone-500">
                    No rooms match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
              <h2 className="text-lg font-bold text-[#18211E]">
                {editingId ? `Edit Room ${form.roomNumber}` : 'Add New Room'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5">
              {formError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Room Number *
                  </span>
                  <input
                    type="text"
                    required
                    value={form.roomNumber}
                    onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
                    placeholder="e.g. 401"
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Room Type *
                  </span>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  >
                    {ROOM_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Room Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Skylight Terrace Suite"
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Price per Night (₹) *
                  </span>
                  <input
                    type="number"
                    required
                    min={500}
                    value={form.pricePerNight}
                    onChange={(e) => setForm({ ...form, pricePerNight: e.target.value })}
                    placeholder="5500"
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Capacity (Guests) *
                  </span>
                  <input
                    type="number"
                    required
                    min={1}
                    max={10}
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Bed Type
                  </span>
                  <input
                    type="text"
                    value={form.bedType}
                    onChange={(e) => setForm({ ...form, bedType: e.target.value })}
                    placeholder="King Bed"
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Room Size (sq ft)
                  </span>
                  <input
                    type="number"
                    min={100}
                    value={form.sizeSqFt}
                    onChange={(e) => setForm({ ...form, sizeSqFt: e.target.value })}
                    placeholder="420"
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>
              </div>

              {/* Image URL with Preview */}
              <div className="space-y-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                    Primary Image URL *
                  </span>
                  <input
                    type="url"
                    required
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                  />
                </label>
                {form.image && /^https?:\/\/.+/i.test(form.image.trim()) && (
                  <img
                    src={form.image}
                    alt="Room preview"
                    className="h-32 w-full rounded-xl border border-stone-200 object-cover bg-stone-100"
                  />
                )}
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                  Extra Gallery URLs <span className="font-normal text-stone-400">(one per line, optional)</span>
                </span>
                <textarea
                  rows={2}
                  value={form.extraImages}
                  onChange={(e) => setForm({ ...form, extraImages: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                />
              </label>

              {/* Amenities Multi-Select */}
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wider text-stone-600 uppercase">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  {ALL_AMENITIES.map((amenity) => {
                    const selected = form.amenities.includes(amenity)
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => toggleAmenity(amenity)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                          selected
                            ? 'border-[#A67C52] bg-[#A67C52] text-white'
                            : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                        }`}
                      >
                        {amenity}
                      </button>
                    )
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                  Description
                </span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the room ambience, view, and key highlights..."
                  className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
                />
              </label>

              <div className="flex items-center justify-end gap-3 border-t border-stone-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#18211E] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#A67C52]"
                >
                  {editingId ? 'Save Changes' : 'Add Room'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete this room?"
        message={
          deleteTarget
            ? `Delete Room ${deleteTarget.roomNumber} (${deleteTarget.name}) from StayEase?${
                activeBookingsCount(deleteTarget.id) > 0
                  ? ` Warning: There are ${activeBookingsCount(deleteTarget.id)} active booking(s) associated with this room.`
                  : ''
              }`
            : ''
        }
        confirmLabel="Delete Room"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  )
}
