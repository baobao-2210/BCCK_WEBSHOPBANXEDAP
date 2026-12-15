import { Eye, EyeOff, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function LoginPage() {
  const navigate = useNavigate()
  const mockLogin = useAuthStore((s) => s.mockLogin)
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const showToast = useMockStore((s) => s.showToast)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password) return
    const user = mockLogin({ email: email.trim() })
    showToast(`Chào mừng trở lại, ${user.name}!`)
    navigate('/')
  }

  const handleQuickDemo = () => {
    const user = mockLogin({ email: 'khachhang@velozone.vn', name: 'Minh Khang' })
    showToast(`Đã đăng nhập tài khoản mẫu (${user.name})`)
    navigate('/')
  }

  const handleSocialMock = (provider) => {
    const user = mockLogin({
      email: `rider.${provider.toLowerCase()}@velozone.vn`,
      name: `${provider} Rider`,
    })
    showToast(`Đã đăng nhập nhanh qua ${provider} (${user.name})`)
    navigate('/')
  }

  return (
    <div className="bg-[#FAF9F7] px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1040px] overflow-hidden border border-neutral-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)] lg:grid-cols-12">
        {/* Left Editorial Showcase Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#242426] p-10 text-white lg:col-span-5 lg:flex">
          <div className="relative z-10">
            <img
              src="/brand/velozone-logo-light.png"
              alt={brandName}
              className="h-11 w-auto object-contain"
            />
            <h2 className="font-display mt-6 text-2xl font-light leading-snug tracking-wide">
              Chào mừng trở lại với hành trình của bạn.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              Theo dõi đơn hàng, lưu cấu hình xe yêu thích và nhận ưu đãi riêng dành cho thành viên
              Velozone Club.
            </p>
          </div>

          <div className="hero-studio-bg relative z-10 my-8 flex items-center justify-center p-6">
            <img
              src="/clean/homesheel-b1.png"
              alt="Homesheel Trailblazer B1"
              className="relative z-10 max-h-52 w-auto object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.14)]"
            />
          </div>

          <p className="relative z-10 font-display text-[10px] uppercase tracking-[0.22em] text-neutral-500">
            Velozone Cycling · Since 2016
          </p>
        </div>

        {/* Right Login Form Panel */}
        <div className="p-8 sm:p-12 lg:col-span-7">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-bronze)]">
            Tài khoản thành viên
          </p>
          <h1 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#2B2B2B] sm:text-3xl">
            Đăng nhập
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Nhập email và mật khẩu để truy cập giỏ hàng, lịch sử đơn hàng và đặc quyền thành viên.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-neutral-600">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                spellCheck="false"
                enterKeyHint="next"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-base sm:text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-medium text-neutral-600">
                  Mật khẩu <span aria-hidden="true">*</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-neutral-500 transition hover:text-[var(--color-bronze)]"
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
                  minLength={6}
                  autoComplete="current-password"
                  enterKeyHint="done"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="min-h-[48px] w-full border border-neutral-300 px-3.5 pr-12 text-base sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-neutral-400 transition hover:text-[#2B2B2B]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-bronze)]"
                />
                <span>Ghi nhớ đăng nhập</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--color-bronze)] py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--color-bronze-dark)]"
            >
              Đăng nhập
            </button>
          </form>

          {/* One-click demo account */}
          <button
            type="button"
            onClick={handleQuickDemo}
            className="mt-3 flex w-full items-center justify-center gap-2 border border-dashed border-[var(--color-bronze)] bg-[#FAF7F3] py-3 text-xs font-medium text-[var(--color-bronze-dark)] transition hover:bg-[#F3ECE3]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Đăng nhập nhanh với tài khoản Demo
          </button>

          <div className="relative my-6 text-center">
            <span className="relative z-10 bg-white px-3 text-[11px] uppercase tracking-[0.16em] text-neutral-400">
              Hoặc tiếp tục với
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-neutral-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSocialMock('Google')}
              className="border border-neutral-300 py-3 font-display text-xs font-medium text-[#2B2B2B] transition hover:border-[#2B2B2B] hover:bg-[#FAF9F7]"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialMock('Facebook')}
              className="border border-neutral-300 py-3 font-display text-xs font-medium text-[#2B2B2B] transition hover:border-[#2B2B2B] hover:bg-[#FAF9F7]"
            >
              Facebook
            </button>
          </div>

          <p className="mt-7 text-center text-xs text-neutral-500">
            Chưa có tài khoản?{' '}
            <Link
              to="/register"
              className="font-semibold text-[var(--color-bronze-dark)] underline-offset-4 hover:underline"
            >
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
