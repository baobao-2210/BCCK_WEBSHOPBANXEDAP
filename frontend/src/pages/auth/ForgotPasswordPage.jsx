import { ArrowLeft, Eye, EyeOff, KeyRound, Mail, RefreshCw, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import { useMockStore } from '@/store/useMockStore'

const OTP_LENGTH = 6

export default function ForgotPasswordPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const showToast = useMockStore((s) => s.showToast)

  const initialEmail = params.get('email') || ''
  const initialOtp = (params.get('otp') || params.get('token') || '').replace(/\D/g, '').slice(0, OTP_LENGTH)

  const [step, setStep] = useState(() => (initialEmail && initialOtp.length === OTP_LENGTH ? 'reset' : 'request'))
  const [email, setEmail] = useState(initialEmail)
  const [otpDigits, setOtpDigits] = useState(() =>
    Array.from({ length: OTP_LENGTH }, (_, idx) => initialOtp[idx] || ''),
  )
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const [message, setMessage] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const otpRefs = useRef([])
  const otpCode = otpDigits.join('')

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  const handleOtpChange = (index, rawValue) => {
    const cleaned = rawValue.replace(/\D/g, '')
    if (!cleaned) {
      setOtpDigits((prev) => prev.map((d, i) => (i === index ? '' : d)))
      return
    }

    if (cleaned.length > 1) {
      const next = Array.from({ length: OTP_LENGTH }, (_, i) => cleaned[i] || '')
      setOtpDigits(next)
      const focusIdx = Math.min(cleaned.length, OTP_LENGTH - 1)
      otpRefs.current[focusIdx]?.focus()
      return
    }

    setOtpDigits((prev) => prev.map((d, i) => (i === index ? cleaned : d)))
    if (index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  const handleRequestOtp = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    setLoading(true)
    setErrorMsg('')
    setMessage('')
    try {
      const res = await authApi.forgotPassword({ email: email.trim() })
      const msg =
        res?.message ||
        'Mã OTP 6 chữ số đã được gửi về email (Mailtrap). Vui lòng kiểm tra trong 15 phút.'
      setMessage(msg)
      showToast(msg)
      setOtpDigits(Array(OTP_LENGTH).fill(''))
      setCooldown(60)
      setStep('verify')
    } catch (err) {
      const firstErr = err?.errors ? Object.values(err.errors).flat()[0] : null
      setErrorMsg(firstErr || err?.message || 'Không thể gửi mã OTP đặt lại mật khẩu.')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (!email.trim() || cooldown > 0 || resending) return
    setResending(true)
    setErrorMsg('')
    try {
      const res = await authApi.forgotPassword({ email: email.trim() })
      const msg = res?.message || 'Đã gửi lại mã OTP mới qua Mailtrap.'
      setMessage(msg)
      showToast(msg)
      setOtpDigits(Array(OTP_LENGTH).fill(''))
      setCooldown(60)
      otpRefs.current[0]?.focus()
    } catch (err) {
      setErrorMsg(err?.message || 'Không thể gửi lại mã OTP.')
    } finally {
      setResending(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    if (otpCode.length !== OTP_LENGTH) {
      setErrorMsg('Vui lòng nhập đầy đủ 6 chữ số OTP từ email.')
      return
    }

    setLoading(true)
    setErrorMsg('')
    try {
      const res = await authApi.verifyResetOtp({
        email: email.trim(),
        otp: otpCode,
      })
      const msg = res?.message || 'Xác thực OTP thành công. Hãy nhập mật khẩu mới.'
      setMessage(msg)
      showToast(msg)
      setStep('reset')
    } catch (err) {
      const firstErr = err?.errors ? Object.values(err.errors).flat()[0] : null
      setErrorMsg(firstErr || err?.message || 'Mã OTP không chính xác hoặc đã hết hạn.')
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (password.length < 8) {
      setErrorMsg('Mật khẩu mới phải có tối thiểu 8 ký tự.')
      return
    }
    if (password !== confirmPassword) {
      setErrorMsg('Mật khẩu xác nhận không khớp.')
      return
    }

    setLoading(true)
    setErrorMsg('')
    try {
      const res = await authApi.resetPassword({
        email: email.trim(),
        otp: otpCode,
        password,
      })
      showToast(res?.message || 'Đặt lại mật khẩu thành công!')
      navigate('/login')
    } catch (err) {
      const firstErr = err?.errors ? Object.values(err.errors).flat()[0] : null
      setErrorMsg(firstErr || err?.message || 'Mã OTP không hợp lệ hoặc đã hết hạn.')
    } finally {
      setLoading(false)
    }
  }

  const stepIndex = step === 'request' ? 1 : step === 'verify' ? 2 : 3

  return (
    <div className="px-5 py-14 sm:px-8 lg:py-20">
      <div className="glass-panel vz-card-asym mx-auto max-w-md bg-white/90 p-8 sm:p-10">
        {/* Progress Indicator */}
        <div className="mb-6 flex items-center gap-2 text-[11px] font-medium">
          {[
            { num: 1, label: 'Email' },
            { num: 2, label: 'Nhập OTP' },
            { num: 3, label: 'Mật khẩu mới' },
          ].map((item) => (
            <div key={item.num} className="flex flex-1 items-center gap-1.5">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                  stepIndex >= item.num
                    ? 'bg-[#111214] text-[#D9F95F]'
                    : 'bg-neutral-100 text-neutral-400'
                }`}
              >
                {item.num}
              </span>
              <span
                className={stepIndex >= item.num ? 'text-[#111214]' : 'text-neutral-400'}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111214] text-[#D9F95F]">
            {step === 'request' ? (
              <Mail className="h-5 w-5" />
            ) : step === 'verify' ? (
              <ShieldCheck className="h-5 w-5" />
            ) : (
              <KeyRound className="h-5 w-5" />
            )}
          </div>
          <div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-[#111214]">
              {step === 'request'
                ? 'Quên mật khẩu'
                : step === 'verify'
                  ? 'Nhập mã OTP (6 số)'
                  : 'Đặt mật khẩu mới'}
            </h1>
            <p className="text-xs text-neutral-500">
              {step === 'request'
                ? 'Nhận mã OTP 6 chữ số qua Mailtrap (hiệu lực 15 phút).'
                : step === 'verify'
                  ? `Mã OTP đã được gửi tới ${email}`
                  : 'Tạo mật khẩu mới để bảo vệ tài khoản của bạn.'}
            </p>
          </div>
        </div>

        {message && (
          <div className="mt-5 border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-700">
            {message}
          </div>
        )}
        {errorMsg && (
          <div className="mt-5 border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        {step === 'request' && (
          <form onSubmit={handleRequestOtp} className="mt-6 space-y-4">
            <div>
              <label htmlFor="fp-email" className="block text-xs text-neutral-600">
                Email đã đăng ký <span aria-hidden="true">*</span>
              </label>
              <input
                id="fp-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@bikeshop.local"
                className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang gửi mã OTP...' : 'Gửi mã OTP qua Mailtrap'}
            </button>
          </form>
        )}

        {step === 'verify' && (
          <form onSubmit={handleVerifyOtp} className="mt-6 space-y-5">
            <div>
              <label className="block text-xs text-neutral-600">
                Nhập mã OTP 6 chữ số từ hộp thư Mailtrap
              </label>
              <div className="mt-2.5 grid grid-cols-6 gap-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    aria-label={`Chữ số OTP thứ ${idx + 1}`}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="h-12 w-full border border-black/15 bg-white text-center font-display text-lg font-semibold text-[#111214] focus:border-[#111214] focus:outline-none"
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || otpCode.length !== OTP_LENGTH}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang kiểm tra OTP...' : 'Xác nhận mã OTP'}
            </button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep('request')
                  setErrorMsg('')
                }}
                className="inline-flex items-center gap-1 text-neutral-500 transition hover:text-[#111214]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Đổi email
              </button>

              <button
                type="button"
                disabled={cooldown > 0 || resending}
                onClick={handleResendOtp}
                className="inline-flex items-center gap-1 font-medium text-[#111214] disabled:text-neutral-400"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${resending ? 'animate-spin' : ''}`} />
                {cooldown > 0 ? `Gửi lại sau ${cooldown}s` : 'Gửi lại mã OTP'}
              </button>
            </div>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
            <div className="rounded-lg bg-neutral-50 px-3.5 py-2.5 text-xs text-neutral-600">
              Tài khoản: <strong className="text-[#111214]">{email}</strong> · OTP:{' '}
              <strong className="font-mono text-[#111214]">{otpCode}</strong>
            </div>

            <div>
              <label htmlFor="rp-pass" className="block text-xs text-neutral-600">
                Mật khẩu mới (tối thiểu 8 ký tự)
              </label>
              <div className="relative mt-1.5">
                <input
                  id="rp-pass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="min-h-[46px] w-full border border-black/10 bg-white px-3.5 pr-11 text-sm focus:border-[#111214]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-neutral-400 hover:text-[#111214]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="rp-confirm" className="block text-xs text-neutral-600">
                Nhập lại mật khẩu mới
              </label>
              <input
                id="rp-confirm"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang cập nhật mật khẩu...' : 'Xác nhận đặt lại mật khẩu'}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-neutral-500">
          Nhớ mật khẩu rồi?{' '}
          <Link to="/login" className="font-semibold text-[#111214] underline">
            Quay lại đăng nhập
          </Link>
        </p>
      </div>
    </div>
  )
}
