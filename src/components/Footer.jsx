import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#18211E] text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A67C52]/50 bg-[#A67C52]/15 text-[#E3C5A3]">
                <span className="text-base font-bold tracking-wider">SE</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-[0.14em] text-white uppercase">
                  StayEase
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-[0.22em] text-[#D8B48E] uppercase">
                  Boutique Hotel
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-400">
              Serene contemporary suites, timeless hospitality, and effortless online
              reservations tailored for modern travellers.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D8B48E] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-stone-300 transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="text-stone-300 transition hover:text-white">
                  All Rooms & Suites
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms?type=Standard"
                  className="text-stone-300 transition hover:text-white"
                >
                  Standard Rooms
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms?type=Deluxe"
                  className="text-stone-300 transition hover:text-white"
                >
                  Deluxe Rooms
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms?type=Suite"
                  className="text-stone-300 transition hover:text-white"
                >
                  Luxury Suites
                </Link>
              </li>
            </ul>
          </div>

          {/* Guest Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D8B48E] uppercase">
              Guest Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/my-bookings" className="text-stone-300 transition hover:text-white">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-stone-300 transition hover:text-white">
                  Guest Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-stone-300 transition hover:text-white">
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-stone-300 transition hover:text-[#E3C5A3]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#D8B48E]" />
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D8B48E] uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B48E]" />
                <span>42 Palm Avenue, Indiranagar, Bengaluru, Karnataka 560038</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D8B48E]" />
                <span>+91 80 4123 8900</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D8B48E]" />
                <span>reservations@stayease.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-stone-400 sm:flex-row">
          <p>© {new Date().getFullYear()} StayEase Boutique Hotel. All rights reserved.</p>
          <p className="tracking-wide">Check-in from 2:00 PM · Check-out until 11:00 AM</p>
        </div>
      </div>
    </footer>
  )
}
