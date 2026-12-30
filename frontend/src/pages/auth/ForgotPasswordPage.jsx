import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import { useMockStore } from '@/store/useMockStore'

export default function ForgotPasswordPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const showToast = useMockStore((s) => s.showToast)

  const initialEmail = params.get('email') || ''
  const initialToken = params.get('token') || ''

  const [step, setStep] = useState(initialToken ? 'reset' : 'request')
  const [email, setEmail] = useState(initialEmail)
  const [token, setToken] = useState(initialToken)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleRequest = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    setLoading(true)
    setErrorMsg('')
    setMessage('')
    try {
      const res = await authApi.forgotPassword({ email: email.trim() })
      const msg = res?.message || 'Đã gửi email đặt lại mật khẩu. Vui lòng kiểm tra Mailtrap.'
      setMessage(msg)
      showToast(msg)
      setStep('reset')
    } catch (err) {
      setErrorMsg(err?.message || 'Không thể gửi yêu cầu đặt lại mật khẩu.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    if (!email.trim() || !token.trim() || password.length < 8) return

    setLoading(true)
    setErrorMsg('')
    try {
      const res = await authApi.resetPassword({
        email: email.trim(),
        token: token.trim(),
        password,
      })
      showToast(res?.message || 'Đặt lại mật khẩu thành công!')
      navigate('/login')
    } catch (err) {
      setErrorMsg(err?.message || 'Token không hợp lệ hoặc đã hết hạn.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="px-5 py-14 sm:px-8 lg:py-20">
      <div className="glass-panel vz-card-asym mx-auto max-w-md bg-white/90 p-8 sm:p-10">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#111214]">
          {step === 'request' ? 'Quên mật khẩu' : 'Đặt lại mật khẩu'}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          {step === 'request'
            ? 'Nhập email đã đăng ký để nhận liên kết và mã xác nhận đặt lại mật khẩu qua Mailtrap.'
            : 'Nhập mã token từ email (hiệu lực 15 phút) và mật khẩu mới.'}
        </p>

        {message && (
          <div className="mt-4 border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-700">
            {message}
          </div>
        )}
        {errorMsg && (
          <div className="mt-4 border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        {step === 'request' ? (
          <form onSubmit={handleRequest} className="mt-6 space-y-4">
            <div>
              <label htmlFor="fp-email" className="block text-xs text-neutral-600">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="fp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang gửi...' : 'Gửi mã đặt lại mật khẩu'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="mt-6 space-y-4">
            <div>
              <label htmlFor="rp-email" className="block text-xs text-neutral-600">
                Email
              </label>
              <input
                id="rp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
              />
            </div>

            <div>
              <label htmlFor="rp-token" className="block text-xs text-neutral-600">
                Mã xác nhận (Token)
              </label>
              <input
                id="rp-token"
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Nhập mã token trong email"
                className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
              />
            </div>

            <div>
              <label htmlFor="rp-pass" className="block text-xs text-neutral-600">
                Mật khẩu mới (tối thiểu 8 ký tự)
              </label>
              <input
                id="rp-pass"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 min-h-[46px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang cập nhật...' : 'Xác nhận đặt lại mật khẩu'}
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
