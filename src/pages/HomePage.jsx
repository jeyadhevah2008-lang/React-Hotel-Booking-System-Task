import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Car,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react'
import { useRooms } from '../context/RoomContext'
import { ROOM_TYPES, ROOM_TYPE_META } from '../utils/constants'
import { formatINR } from '../utils/dateUtils'
import RoomCard from '../components/RoomCard'
import SearchBar from '../components/SearchBar'

const AMENITIES = [
  {
    title: 'High-Speed Wi-Fi',
    description:
      'Seamless fibre-optic connectivity throughout every suite, lounge, and courtyard terrace.',
    icon: Wifi,
  },
  {
    title: 'Infinity Pool',
    description:
      'Heated outdoor lap pool surrounded by sun loungers, shaded cabanas, and garden palms.',
    icon: Waves,
  },
  {
    title: 'Complimentary Parking',
    description:
      'Secure covered valet and self-parking with dedicated EV charging bays for registered guests.',
    icon: Car,
  },
  {
    title: 'Artisan Restaurant',
    description:
      'All-day dining celebrating seasonal regional flavours, craft coffee, and evening cocktails.',
    icon: UtensilsCrossed,
  },
]

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85'

export default function HomePage() {
  const { rooms } = useRooms()

  const typeStats = ROOM_TYPES.map((type) => {
    const matching = rooms.filter((r) => r.type === type)
    const minPrice = matching.length
      ? Math.min(...matching.map((r) => r.pricePerNight))
      : ROOM_TYPE_META[type].fromPrice
    return {
      type,
      count: matching.length,
      minPrice,
      tagline: ROOM_TYPE_META[type].tagline,
      image: matching[0]?.image || ROOM_TYPE_META[type].image,
    }
  })

  const featuredRooms = [
    rooms.find((r) => r.type === 'Standard'),
    rooms.find((r) => r.type === 'Deluxe'),
    rooms.find((r) => r.type === 'Suite'),
  ].filter(Boolean)

  return (
    <div className="bg-[#FAF9F6]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-[#18211E] pt-24 pb-16">
        <img
          src={HERO_IMAGE}
          alt="StayEase boutique hotel exterior at dusk"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-[#18211E]/85" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#F3EFE9] uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E3C5A3]" />
            Bengaluru · Boutique Sanctuary
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Quiet luxury designed for{' '}
            <span className="font-light text-[#E3C5A3]">effortless stays.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base font-normal leading-relaxed text-white/85 sm:text-lg">
            Discover {rooms.length} curated rooms and suites with real-time availability,
            transparent pricing, and warm contemporary hospitality.
          </p>

          {/* Search Form */}
          <div className="mx-auto mt-10 max-w-4xl text-left">
            <SearchBar />
          </div>

          {/* Subtle Trust Metrics */}
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium tracking-wider text-white/80 uppercase">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#E3C5A3]" />
              Instant Confirmation
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Free Cancellation Before Check-in</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>No Hidden Charges</span>
          </div>
        </div>
      </section>

      {/* Room Types Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
              Accommodations
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E] sm:text-4xl">
              Explore Our Room Types
            </h2>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18211E] transition hover:text-[#A67C52]"
          >
            View all {rooms.length} rooms
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {typeStats.map((item) => (
            <Link
              key={item.type}
              to={`/rooms?type=${item.type}`}
              className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl bg-stone-900 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src={item.image}
                alt={`${item.type} room`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 p-6 sm:p-7">
                <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
                  {item.count} {item.count === 1 ? 'Room' : 'Rooms'}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-white">{item.type}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                  {item.tagline}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.16em] text-white/70 uppercase">
                      Starting from
                    </p>
                    <p className="text-lg font-bold text-[#E3C5A3] tabular-nums">
                      {formatINR(item.minPrice)}
                      <span className="text-xs font-normal text-white/70"> / night</span>
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition group-hover:bg-[#A67C52]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Amenities Section */}
      <section className="bg-[#18211E] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D8B48E] uppercase">
              Guest Experience
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Signature Amenities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
              Every stay includes thoughtful essentials crafted for relaxation, productivity,
              and culinary delight.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AMENITIES.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:border-[#A67C52]/50 hover:bg-white/[0.08]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A67C52]/20 text-[#E3C5A3] transition group-hover:bg-[#A67C52] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms Preview */}
      {featuredRooms.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
                Handpicked Stays
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E] sm:text-4xl">
                Guest Favourites
              </h2>
            </div>
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 rounded-full border border-[#18211E] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#18211E] uppercase transition hover:bg-[#18211E] hover:text-white"
            >
              Browse All Rooms
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#F3EFE9] px-6 py-14 text-center sm:px-12 lg:py-16">
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
              Plan Your Visit
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E] sm:text-4xl">
              Ready to reserve your StayEase retreat?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Pick your dates, check instant room availability, and confirm your booking in
              under a minute.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 rounded-full bg-[#18211E] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#A67C52]"
              >
                Explore Rooms
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3 text-sm font-semibold text-stone-800 transition hover:border-[#A67C52] hover:text-[#A67C52]"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
