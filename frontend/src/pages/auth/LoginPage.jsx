import { Eye, EyeOff, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import BrandWordmark from '@/components/common/BrandWordmark'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const mockLogin = useAuthStore((s) => s.mockLogin)
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const showToast = useMockStore((s) => s.showToast)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password) return

    if (email.trim() === '1' && password === '1') {
      const user = mockLogin({ email: 'admin@velozone.vn', name: 'VeloZone Admin' })
      showToast(`Chào mừng trở lại, ${user.name}!`)
      navigate('/admin')
      return
    }

    setLoading(true)
    setErrorMsg('')
    try {
      const res = await authApi.login({ email: email.trim(), password })
      const user = res?.data?.user
      const token = res?.data?.token
      if (user && token) {
        setAuth(user, token)
        showToast(`Chào mừng trở lại, ${user.name}!`)
        navigate(user.role === 'admin' ? '/admin' : '/')
      }
    } catch (err) {
      const msg = err?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.'
      setErrorMsg(msg)
      showToast(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleQuickDemo = () => {
    const user = mockLogin({ email: 'khachhang@velozone.vn', name: 'Minh Khang' })
    showToast(`Đã đăng nhập tài khoản mẫu (${user.name})`)
    navigate('/')
  }

  const handleSocialRedirect = (provider) => {
    window.location.href =
      provider === 'Google' ? authApi.getGoogleOAuthUrl() : authApi.getFacebookOAuthUrl()
  }

  return (
    <div className="px-5 py-12 sm:px-8 lg:py-20">
      <div className="glass-panel vz-card-asym mx-auto grid max-w-[1040px] overflow-hidden lg:grid-cols-12">
        {/* Left Ice-Blue Frosted Glass Panel */}
        <div className="glass-ice relative hidden flex-col justify-between p-10 text-[#111214] lg:col-span-5 lg:flex">
          <div>
            <BrandWordmark name={brandName} size="lg" />
            <h2 className="font-display mt-6 text-2xl font-medium leading-snug tracking-tight">
              Chào mừng trở lại với hành trình của bạn.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">
              Theo dõi đơn hàng, lưu cấu hình xe yêu thích và nhận ưu đãi riêng dành cho thành viên
              Velozone Club.
            </p>
          </div>

          <div className="my-8 flex items-center justify-center rounded-xl bg-white/65 p-6">
            <img
              src="/clean/homesheel-b1.png"
              alt="Homesheel Trailblazer B1"
              className="max-h-52 w-auto object-contain drop-shadow-[0_12px_18px_rgba(15,23,42,0.12)]"
            />
          </div>

          <span className="inline-block self-start bg-[#D9F95F] px-3 py-1 text-xs font-semibold text-[#111214]">
            Velozone Cycling · 2026
          </span>
        </div>

        {/* Right Clean Form Panel */}
        <div className="bg-white/85 p-8 sm:p-12 lg:col-span-7">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
            Đăng nhập
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Nhập email và mật khẩu để truy cập giỏ hàng và lịch sử đơn hàng.
          </p>

          {errorMsg && (
            <div className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-xs text-neutral-600">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="login-email"
                name="email"
                type={email.trim() === '1' ? 'text' : 'email'}
                required
                autoComplete="username"
                spellCheck="false"
                enterKeyHint="next"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com · demo: 1"
                className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-base focus:border-[#111214] sm:text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs text-neutral-600">
                  Mật khẩu <span aria-hidden="true">*</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-neutral-500 transition hover:text-[#111214]"
                >
                  Quên mật khẩu?
                </Link>
              </div>
              <div className="relative mt-1.5">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={email.trim() === '1' && password === '1' ? undefined : 6}
                  autoComplete="current-password"
                  enterKeyHint="done"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="min-h-[48px] w-full border border-black/10 bg-white px-3.5 pr-12 text-base focus:border-[#111214] sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-neutral-400 transition hover:text-[#111214]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 accent-[#111214]"
              />
              <span>Ghi nhớ đăng nhập</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3.5 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </form>

          <button
            type="button"
            onClick={handleQuickDemo}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9F95F] py-3 text-xs font-semibold text-[#111214] transition hover:bg-[#cde954]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Đăng nhập nhanh với tài khoản Demo
          </button>

          <div className="relative my-6 text-center">
            <span className="relative z-10 bg-white px-3 text-[11px] text-neutral-400">
              Hoặc tiếp tục với
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-black/[0.06]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSocialRedirect('Google')}
              className="flex items-center justify-center gap-2 border border-black/10 bg-white py-3 text-xs font-medium text-[#111214] transition hover:bg-[#F4F6F9]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96z" />
              </svg>
              Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialRedirect('Facebook')}
              className="flex items-center justify-center gap-2 border border-black/10 bg-white py-3 text-xs font-medium text-[#111214] transition hover:bg-[#F4F6F9]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#1877F2" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
              </svg>
              Facebook
            </button>
          </div>

          <p className="mt-7 text-center text-xs text-neutral-500">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="font-semibold text-[#111214] underline">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
