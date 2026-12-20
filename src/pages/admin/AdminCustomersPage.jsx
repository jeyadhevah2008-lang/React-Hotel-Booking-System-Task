import { useMemo, useState } from 'react'
import { Mail, Phone, Search, Users } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useBookings } from '../../context/BookingContext'
import { formatDateDisplay, formatINR } from '../../utils/dateUtils'

export default function AdminCustomersPage() {
  const { customers } = useAuth()
  const { bookings } = useBookings()
  const [search, setSearch] = useState('')

  const customerRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return customers
      .map((c) => {
        const userBookings = bookings.filter((b) => b.userId === c.id)
        const activeCount = userBookings.filter(
          (b) => b.status !== 'Cancelled'
        ).length
        const totalSpent = userBookings
          .filter((b) => ['Confirmed', 'Checked In', 'Checked Out'].includes(b.status))
          .reduce((sum, b) => sum + b.totalPrice, 0)
        return {
          ...c,
          bookingCount: userBookings.length,
          activeCount,
          totalSpent,
        }
      })
      .filter((c) => {
        if (!q) return true
        return (
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          (c.phone || '').toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.bookingCount - a.bookingCount)
  }, [customers, bookings, search])

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#18211E] sm:text-3xl">
            Registered Customers
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Directory of StayEase guest accounts and their booking activity.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-stone-700 border border-stone-200">
          <Users className="h-3.5 w-3.5 text-[#A67C52]" />
          {customers.length} {customers.length === 1 ? 'Customer' : 'Customers'}
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers by name, email, or phone..."
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#A67C52] focus:bg-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-[#FAF9F6] text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Joined</th>
                <th className="px-5 py-3.5 text-center">Bookings</th>
                <th className="px-5 py-3.5 text-right">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customerRows.map((c) => (
                <tr key={c.id} className="transition hover:bg-[#FAF9F6]/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#18211E] text-xs font-bold text-[#E3C5A3] uppercase">
                        {c.name.charAt(0)}
                      </span>
                      <div>
                        <p className="font-semibold text-stone-900">{c.name}</p>
                        <p className="text-xs text-stone-400">{c.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 space-y-1 text-xs text-stone-600">
                    <p className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-[#A67C52]" />
                      {c.email}
                    </p>
                    {c.phone && (
                      <p className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#A67C52]" />
                        {c.phone}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-xs text-stone-600">
                    {formatDateDisplay(c.createdAt)}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className="inline-flex items-center justify-center rounded-full bg-[#F3EFE9] px-3 py-1 text-xs font-bold text-[#18211E] tabular-nums">
                      {c.bookingCount}
                    </span>
                    <p className="mt-1 text-[11px] text-stone-400">
                      {c.activeCount} active
                    </p>
                  </td>
                  <td className="px-5 py-4 text-right font-bold text-[#18211E] tabular-nums">
                    {formatINR(c.totalSpent)}
                  </td>
                </tr>
              ))}
              {customerRows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-sm text-stone-500">
                    No registered customers found.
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
