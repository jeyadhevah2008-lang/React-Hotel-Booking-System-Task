import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'

export default function LoginPage() {
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from
  const redirectPath = from
    ? `${from.pathname || '/'}${from.search || ''}`
    : '/my-bookings'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = login({ email, password })
    if (!result.success) {
      setError(result.error)
      return
    }
    showToast(`Welcome back, ${result.user.name}!`, 'success')
    navigate(redirectPath, { replace: true })
  }

  const fillDemo = () => {
    setEmail('aarav.mehta@example.com')
    setPassword('Password@123')
    setError('')
  }

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] pt-20">
      {/* Left Visual Panel */}
      <div className="relative hidden w-1/2 overflow-hidden bg-[#18211E] lg:flex lg:flex-col lg:justify-end">
        <img
          src={AUTH_IMAGE}
          alt="StayEase poolside courtyard"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18211E]/95 via-[#18211E]/40 to-transparent" />
        <div className="relative z-10 p-12 text-white">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#E3C5A3] uppercase">
            Welcome Back
          </p>
          <h2 className="mt-3 max-w-md text-3xl font-bold leading-snug">
            Your next calm escape is just one click away.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300">
            Access your reservations, modify upcoming stays, and book curated rooms across
            StayEase effortlessly.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex w-full items-center justify-center px-4 py-12 sm:px-6 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
            Guest Account
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#18211E]">
            Sign in to StayEase
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            New to StayEase?{' '}
            <Link
              to="/register"
              state={location.state}
              className="font-semibold text-[#A67C52] hover:text-[#8A643F]"
            >
              Create an account
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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
                Email Address
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-4 text-sm text-stone-900 outline-none transition focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
                Password
              </span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-11 text-sm text-stone-900 outline-none transition focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#18211E] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A67C52]"
            >
              Log In
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Demo Helper */}
          <div className="mt-6 rounded-2xl border border-stone-200 bg-[#F3EFE9]/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wider text-stone-700 uppercase">
                Demo Guest Account
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="text-xs font-semibold text-[#A67C52] underline underline-offset-2 hover:text-[#8A643F]"
              >
                Auto-fill
              </button>
            </div>
            <p className="mt-1.5 text-xs text-stone-600">
              Email: <span className="font-semibold text-stone-800">aarav.mehta@example.com</span>
              <br />
              Password: <span className="font-semibold text-stone-800">Password@123</span>
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-stone-500">
            Hotel staff?{' '}
            <Link to="/admin/login" className="font-semibold text-[#18211E] hover:text-[#A67C52]">
              Go to Admin Login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
