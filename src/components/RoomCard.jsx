import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Maximize2, Users } from 'lucide-react'
import { formatINR } from '../utils/dateUtils'

export default function RoomCard({ room, queryString = '', available = null }) {
  const detailsUrl = queryString ? `/rooms/${room.id}?${queryString}` : `/rooms/${room.id}`

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#A67C52]/40 hover:shadow-xl">
      {/* Image */}
      <Link to={detailsUrl} className="relative block aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={room.image}
          alt={room.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="rounded-full bg-[#18211E]/85 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F3EFE9] uppercase backdrop-blur-xs">
            {room.type}
          </span>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-stone-800 backdrop-blur-xs">
            Room {room.roomNumber}
          </span>
        </div>
        {available === true && (
          <span className="absolute bottom-3.5 left-3.5 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
            Available for selected dates
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={detailsUrl}>
              <h3 className="text-lg font-semibold text-[#18211E] transition-colors group-hover:text-[#A67C52]">
                {room.name}
              </h3>
            </Link>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-stone-500">
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#A67C52]" />
                Up to {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
              </span>
              {room.bedType && (
                <span className="inline-flex items-center gap-1">
                  <BedDouble className="h-3.5 w-3.5 text-[#A67C52]" />
                  {room.bedType}
                </span>
              )}
              {room.sizeSqFt && (
                <span className="inline-flex items-center gap-1">
                  <Maximize2 className="h-3.5 w-3.5 text-[#A67C52]" />
                  {room.sizeSqFt} sq ft
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Amenities preview */}
        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="rounded-lg bg-[#F3EFE9] px-2.5 py-1 text-[11px] font-medium text-stone-700"
            >
              {amenity}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="rounded-lg border border-stone-200 px-2 py-1 text-[11px] font-medium text-stone-500">
              +{room.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Footer price + CTA */}
        <div className="mt-auto flex items-end justify-between border-t border-stone-100 pt-4">
          <div>
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
              Per night
            </p>
            <p className="text-xl font-bold text-[#18211E] tabular-nums">
              {formatINR(room.pricePerNight)}
            </p>
          </div>
          <Link
            to={detailsUrl}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#18211E] px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:bg-[#A67C52]"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
