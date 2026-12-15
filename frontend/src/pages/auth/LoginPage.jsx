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
    <div className="bg-[#F5F6F8] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto grid max-w-[1040px] overflow-hidden rounded-[32px] border border-black/[0.06] bg-white shadow-[0_20px_50px_rgba(17,18,20,0.06)] lg:grid-cols-12">
        {/* Left Clean Dark Showcase Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#111214] p-10 text-white lg:col-span-5 lg:flex">
          <div className="relative z-10">
            <img
              src="/brand/velozone-logo-light.png"
              alt={brandName}
              className="h-11 w-auto object-contain"
            />
            <h2 className="font-display mt-6 text-2xl font-semibold leading-snug tracking-tight">
              Chào mừng trở lại với hành trình của bạn.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              Theo dõi đơn hàng, lưu cấu hình xe yêu thích và nhận ưu đãi riêng dành cho thành viên
              Velozone Club.
            </p>
          </div>

          <div className="relative z-10 my-8 flex items-center justify-center rounded-3xl bg-[#DCECE2] p-6">
            <img
              src="/clean/homesheel-b1.png"
              alt="Homesheel Trailblazer B1"
              className="relative z-10 max-h-52 w-auto object-contain drop-shadow-[0_12px_16px_rgba(17,18,20,0.14)]"
            />
          </div>

          <p className="relative z-10 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-[#D9F95F]">
            Velozone Cycling · Since 2016
          </p>
        </div>

        {/* Right Login Form Panel */}
        <div className="p-8 sm:p-12 lg:col-span-7">
          <span className="inline-block rounded-full bg-[#EEF7F1] px-3 py-1 font-display text-[11px] font-bold text-[#15803D]">
            Tài khoản thành viên
          </span>
          <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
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
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-neutral-200 bg-[#F8F9FA] px-4 text-base focus:border-[#16A34A] focus:bg-white sm:text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-medium text-neutral-600">
                  Mật khẩu <span aria-hidden="true">*</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-neutral-500 transition hover:text-[#16A34A]"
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
                  className="min-h-[48px] w-full rounded-2xl border border-neutral-200 bg-[#F8F9FA] px-4 pr-12 text-base focus:border-[#16A34A] focus:bg-white sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-neutral-400 transition hover:bg-neutral-200/70 hover:text-[#111214]"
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
                  className="h-4 w-4 accent-[#16A34A]"
                />
                <span>Ghi nhớ đăng nhập</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#111214] py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--color-accent)]"
            >
              Đăng nhập
            </button>
          </form>

          {/* One-click demo account */}
          <button
            type="button"
            onClick={handleQuickDemo}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#D9F95F] py-3 text-xs font-bold text-[#111214] transition hover:bg-[#c8eb49]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Đăng nhập nhanh với tài khoản Demo
          </button>

          <div className="relative my-6 text-center">
            <span className="relative z-10 bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-neutral-400">
              Hoặc tiếp tục với
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-neutral-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSocialMock('Google')}
              className="rounded-full border border-neutral-200 bg-[#F8F9FA] py-3 font-display text-xs font-semibold text-[#111214] transition hover:border-[#111214] hover:bg-white"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialMock('Facebook')}
              className="rounded-full border border-neutral-200 bg-[#F8F9FA] py-3 font-display text-xs font-semibold text-[#111214] transition hover:border-[#111214] hover:bg-white"
            >
              Facebook
            </button>
          </div>

          <p className="mt-7 text-center text-xs text-neutral-500">
            Chưa có tài khoản?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#16A34A] underline-offset-4 hover:underline"
            >
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
