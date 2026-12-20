import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  CalendarCheck,
  ChevronDown,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Navbar() {
  const { currentUser, isAdmin, isCustomer, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const solid = !isHome || scrolled || mobileOpen

  const handleLogout = () => {
    logout()
    showToast('You have been logged out.', 'info')
    navigate('/')
  }

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      solid
        ? isActive
          ? 'text-[#A67C52]'
          : 'text-stone-700 hover:text-[#A67C52]'
        : isActive
          ? 'text-[#E3C5A3]'
          : 'text-white/90 hover:text-white'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solid
          ? 'border-b border-stone-200/80 bg-[#FAF9F6]/95 shadow-xs backdrop-blur-md'
          : 'bg-gradient-to-b from-black/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
              solid
                ? 'border-[#A67C52]/30 bg-[#18211E] text-[#E3C5A3]'
                : 'border-white/30 bg-white/15 text-white backdrop-blur-sm'
            }`}
          >
            <span className="text-base font-bold tracking-wider">SE</span>
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`text-lg font-bold tracking-[0.14em] uppercase transition-colors ${
                solid ? 'text-[#18211E]' : 'text-white'
              }`}
            >
              StayEase
            </span>
            <span
              className={`mt-0.5 text-[10px] font-medium tracking-[0.22em] uppercase ${
                solid ? 'text-[#A67C52]' : 'text-white/75'
              }`}
            >
              Boutique Hotel
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/rooms" className={navLinkClass}>
            Rooms & Suites
          </NavLink>
          {isCustomer && (
            <NavLink to="/my-bookings" className={navLinkClass}>
              My Bookings
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin Panel
            </NavLink>
          )}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {currentUser ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className={`flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-3.5 text-sm font-medium transition ${
                  solid
                    ? 'border-stone-200 bg-white text-stone-800 hover:border-[#A67C52]/50'
                    : 'border-white/25 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25'
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A67C52] text-xs font-bold text-white uppercase">
                  {currentUser.name?.charAt(0) || 'U'}
                </span>
                <span className="max-w-[130px] truncate">{currentUser.name}</span>
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-stone-200 bg-white py-1.5 shadow-xl">
                  <div className="border-b border-stone-100 px-4 py-2.5">
                    <p className="truncate text-sm font-semibold text-stone-900">
                      {currentUser.name}
                    </p>
                    <p className="truncate text-xs text-stone-500">{currentUser.email}</p>
                  </div>
                  {isCustomer && (
                    <Link
                      to="/my-bookings"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-[#FAF9F6] hover:text-[#A67C52]"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      My Bookings
                    </Link>
                  )}
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-[#FAF9F6] hover:text-[#A67C52]"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  solid
                    ? 'text-stone-700 hover:bg-stone-100 hover:text-[#18211E]'
                    : 'text-white hover:bg-white/15'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[#A67C52] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8A643F]"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-xl p-2 md:hidden ${
            solid ? 'text-stone-800 hover:bg-stone-100' : 'text-white hover:bg-white/15'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FAF9F6] px-4 pb-6 pt-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[#F3EFE9] text-[#A67C52]'
                    : 'text-stone-700 hover:bg-stone-100'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/rooms"
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[#F3EFE9] text-[#A67C52]'
                    : 'text-stone-700 hover:bg-stone-100'
                }`
              }
            >
              Rooms & Suites
            </NavLink>
            {isCustomer && (
              <NavLink
                to="/my-bookings"
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#F3EFE9] text-[#A67C52]'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`
                }
              >
                My Bookings
              </NavLink>
            )}
            <NavLink
              to={isAdmin ? '/admin' : '/admin/login'}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[#F3EFE9] text-[#A67C52]'
                    : 'text-stone-700 hover:bg-stone-100'
                }`
              }
            >
              Admin Portal
            </NavLink>
          </nav>

          <div className="mt-4 border-t border-stone-200 pt-4">
            {currentUser ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A67C52] text-sm font-bold text-white uppercase">
                    {currentUser.name?.charAt(0) || <User className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-stone-900">
                      {currentUser.name}
                    </p>
                    <p className="truncate text-xs text-stone-500">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="shrink-0 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-stone-800"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl bg-[#A67C52] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
