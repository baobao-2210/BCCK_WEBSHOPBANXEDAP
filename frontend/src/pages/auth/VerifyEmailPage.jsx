import { CheckCircle2, MailCheck, RefreshCw, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function VerifyEmailPage() {
  const [params] = useSearchParams()
  const showToast = useMockStore((s) => s.showToast)
  const setUser = useAuthStore((s) => s.setUser)

  const initialEmail = params.get('email') || ''
  const initialToken = params.get('token') || params.get('otp') || ''

  const [email, setEmail] = useState(initialEmail)
  const [otp, setOtp] = useState(initialToken)
  const [status, setStatus] = useState(initialEmail && initialToken ? 'verifying' : 'idle')
  const [message, setMessage] = useState('')
  const [resending, setResending] = useState(false)

  useEffect(() => {
    if (!initialEmail || !initialToken) return
    let cancelled = false

    authApi
      .verifyEmail({ email: initialEmail, otp: initialToken })
      .then((res) => {
        if (cancelled) return
        if (res?.data) setUser(res.data)
        const msg = res?.message || 'Xác thực email thành công!'
        setStatus('success')
        setMessage(msg)
        showToast(msg)
      })
      .catch((err) => {
        if (cancelled) return
        setStatus('error')
        setMessage(err?.message || 'Mã OTP xác thực không hợp lệ hoặc đã hết hạn.')
      })

    return () => {
      cancelled = true
    }
  }, [initialEmail, initialToken, showToast, setUser])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !otp.trim()) return

    setStatus('verifying')
    setMessage('')
    try {
      const res = await authApi.verifyEmail({ email: email.trim(), otp: otp.trim() })
      if (res?.data) setUser(res.data)
      const msg = res?.message || 'Xác thực email thành công!'
      setStatus('success')
      setMessage(msg)
      showToast(msg)
    } catch (err) {
      setStatus('error')
      setMessage(err?.message || 'Mã OTP xác thực không hợp lệ hoặc đã hết hạn.')
    }
  }

  const handleResend = async () => {
    if (!email.trim() || resending) return
    setResending(true)
    try {
      const res = await authApi.resendVerification({ email: email.trim() })
      const msg = res?.message || 'Đã gửi lại mã OTP xác thực qua Mailtrap.'
      setMessage(msg)
      setStatus('idle')
      showToast(msg)
    } catch (err) {
      setStatus('error')
      setMessage(err?.message || 'Không thể gửi lại mã xác thực.')
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="px-5 py-14 sm:px-8 lg:py-20">
      <div className="glass-panel vz-card-asym mx-auto max-w-md bg-white/90 p-8 sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111214] text-[#D9F95F]">
            <MailCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-[#111214]">
              Xác thực email (OTP)
            </h1>
            <p className="text-xs text-neutral-500">
              Nhập mã OTP 6 chữ số được gửi tới hộp thư Mailtrap của bạn
            </p>
          </div>
        </div>

        {status === 'verifying' && (
          <div className="mt-6 border border-black/10 bg-neutral-50 px-4 py-3 text-xs text-neutral-600">
            Đang xác thực tài khoản của bạn...
          </div>
        )}

        {status === 'success' && (
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-2.5 border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{message}</span>
            </div>
            <Link
              to="/"
              className="vz-cta-asym vz-btn-lime-shadow block w-full bg-[#111214] py-3 text-center font-display text-xs font-medium text-white"
            >
              Khám phá cửa hàng ngay
            </Link>
          </div>
        )}

        {status !== 'success' && (
          <>
            {status === 'error' && (
              <div className="mt-6 flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}
            {status === 'idle' && message && (
              <div className="mt-6 border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="ve-email" className="block text-xs text-neutral-600">
                  Email đăng ký
                </label>
                <input
                  id="ve-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
                />
              </div>

              <div>
                <label htmlFor="ve-otp" className="block text-xs text-neutral-600">
                  Mã OTP xác thực (6 chữ số từ Mailtrap)
                </label>
                <input
                  id="ve-otp"
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Nhập 6 chữ số OTP"
                  className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 font-mono text-base tracking-[0.3em] focus:border-[#111214]"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'verifying'}
                className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
              >
                {status === 'verifying' ? 'Đang xác thực...' : 'Xác thực email'}
              </button>
            </form>

            <div className="mt-4 flex items-center justify-between text-xs">
              <button
                type="button"
                disabled={resending || !email.trim()}
                onClick={handleResend}
                className="inline-flex items-center gap-1 font-medium text-[#111214] disabled:text-neutral-400"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${resending ? 'animate-spin' : ''}`} />
                Gửi lại mã OTP
              </button>
              <Link to="/" className="text-neutral-500 underline hover:text-[#111214]">
                Xác thực sau
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
