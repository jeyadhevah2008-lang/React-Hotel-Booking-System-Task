import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { ADMIN_CREDENTIALS } from '../../utils/constants'

export default function AdminLoginPage() {
  const { isAdmin, adminLogin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')

  if (isAdmin) {
    return <Navigate to="/admin" replace />
  }

  const from = location.state?.from?.pathname || '/admin'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = adminLogin({ email, password })
    if (!result.success) {
      setError(result.error)
      return
    }
    showToast('Signed in to StayEase Admin Panel.', 'success')
    navigate(from, { replace: true })
  }

  const fillAdminDemo = () => {
    setEmail(ADMIN_CREDENTIALS.email)
    setPassword(ADMIN_CREDENTIALS.password)
    setError('')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#18211E] px-4 py-12">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-300 uppercase transition hover:text-[#E3C5A3]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to StayEase Website
      </Link>

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-8 shadow-2xl sm:p-9">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#18211E] text-[#E3C5A3]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A67C52] uppercase">
              Protected Area
            </p>
            <h1 className="text-2xl font-bold text-[#18211E]">Admin Sign In</h1>
          </div>
        </div>

        <p className="mt-4 text-sm text-stone-600">
          Enter your administrator credentials to manage rooms, reservations, and guests.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wider text-stone-600 uppercase">
              Admin Email
            </span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@stayease.com"
                className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-3 pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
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
                placeholder="••••••••"
                className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-3 pl-10 pr-11 text-sm text-stone-900 outline-none focus:border-[#A67C52] focus:bg-white focus:ring-2 focus:ring-[#A67C52]/15"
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
            className="mt-2 w-full rounded-xl bg-[#A67C52] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8A643F]"
          >
            Enter Admin Panel
          </button>
        </form>

        <div className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold tracking-wider text-stone-600 uppercase">
              Admin Credentials
            </p>
            <button
              type="button"
              onClick={fillAdminDemo}
              className="text-xs font-semibold text-[#A67C52] underline underline-offset-2 hover:text-[#8A643F]"
            >
              Auto-fill
            </button>
          </div>
          <p className="mt-1.5 text-xs text-stone-600">
            Email: <span className="font-semibold text-stone-900">{ADMIN_CREDENTIALS.email}</span>
            <br />
            Password:{' '}
            <span className="font-semibold text-stone-900">{ADMIN_CREDENTIALS.password}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
