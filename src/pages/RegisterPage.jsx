import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowRight, Lock, Mail, Phone, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'

export default function RegisterPage() {
  const { register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')

  const from = location.state?.from
  const redirectPath = from
    ? `${from.pathname || '/'}${from.search || ''}`
    : '/rooms'

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const result = register({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password,
    })

    if (!result.success) {
      setError(result.error)
      return
    }

    showToast(`Account created! Welcome to StayEase, ${result.user.name}.`, 'success')
    navigate(redirectPath, { replace: true })
  }

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] pt-20">
      {/* Left Visual Panel */}
      <div className="relative hidden w-1/2 overflow-hidden bg-[#18211E] lg:flex lg:flex-col lg:justify-end">
        <img
          src={AUTH_IMAGE}
          alt="StayEase suite interior"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18211E]/95 via-[#18211E]/40 to-transparent" />
        <div className="relative z-10 p-12 text-white">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#E3C5A3] uppercase">
            Join StayEase
          </p>
          <h2 className="mt-3 max-w-md text-3xl font-bold leading-snug">
            Direct bookings, instant availability, zero hassle.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300">
            Create your guest profile to manage reservations, cancel upcoming trips with one
            click, and enjoy our best direct rates.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex w-full items-center justify-center px-4 py-12 sm:px-6 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
            Create Account
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E]">
            Guest Registration
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Already have an account?{' '}
            <Link
              to="/login"
              state={location.state}
              className="font-semibold text-[#A67C52] hover:text-[#8A643F]"
            >
              Sign in here
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                Full Name
              </span>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Ananya Sharma"
                  className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                Email Address
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="ananya@example.com"
                  className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                Phone Number <span className="font-normal text-stone-400">(optional)</span>
              </span>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                />
              </div>
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                  Password
                </span>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={form.password}
                    onChange={handleChange('password')}
                    placeholder="Min. 6 chars"
                    className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-3 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                  Confirm Password
                </span>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={form.confirmPassword}
                    onChange={handleChange('confirmPassword')}
                    placeholder="Re-enter password"
                    className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-3 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                  />
                </div>
              </label>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A67C52] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8A643F]"
            >
              Create Account
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
