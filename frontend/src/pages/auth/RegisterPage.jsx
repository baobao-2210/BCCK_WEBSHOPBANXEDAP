import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function RegisterPage() {
  const navigate = useNavigate()
  const mockLogin = useAuthStore((s) => s.mockLogin)
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const showToast = useMockStore((s) => s.showToast)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreed, setAgreed] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim() || password.length < 8) return
    mockLogin({ email: email.trim(), name: fullName.trim() })
    showToast(`Đăng ký thành công! Chào mừng ${fullName.trim()} gia nhập ${brandName}`)
    navigate('/')
  }

  const handleSocialMock = (provider) => {
    mockLogin({
      email: `member.${provider.toLowerCase()}@velozone.vn`,
      name: `${provider} Member`,
    })
    showToast(`Đã tạo tài khoản nhanh với ${provider}`)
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
              Gia nhập cộng đồng yêu xe đạp hiện đại.
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-300">
              <li>• Giảm ngay 10% đơn đầu tiên với mã VELO10</li>
              <li>• Miễn phí căn chỉnh &amp; bảo dưỡng năm đầu</li>
              <li>• Ưu tiên trải nghiệm các mẫu xe 2026 mới nhất</li>
            </ul>
          </div>

          <div className="relative z-10 my-8 flex items-center justify-center rounded-3xl bg-[#DCECE2] p-6">
            <img
              src="/clean/fascino-328-black.png"
              alt="Fascino 328 All-Terrain Pro"
              className="relative z-10 max-h-48 w-auto object-contain drop-shadow-[0_12px_16px_rgba(17,18,20,0.14)]"
            />
          </div>

          <p className="relative z-10 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-[#D9F95F]">
            #velozone · Cycling Community
          </p>
        </div>

        {/* Right Register Form */}
        <div className="p-8 sm:p-12 lg:col-span-7">
          <span className="inline-block rounded-full bg-[#EEF7F1] px-3 py-1 font-display text-[11px] font-bold text-[#15803D]">
            Tạo tài khoản mới
          </span>
          <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
            Đăng ký
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Chỉ mất 30 giây để mở khóa trải nghiệm mua sắm và bảo hành chính hãng.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="reg-fullname" className="block text-xs font-medium text-neutral-600">
                Họ và tên <span aria-hidden="true">*</span>
              </label>
              <input
                id="reg-fullname"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Trần Gia Huy"
                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-neutral-200 bg-[#F8F9FA] px-4 text-base focus:border-[#16A34A] focus:bg-white sm:text-sm"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-email" className="block text-xs font-medium text-neutral-600">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="reg-email"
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
                <label htmlFor="reg-phone" className="block text-xs font-medium text-neutral-600">
                  Số điện thoại (Tùy chọn)
                </label>
                <input
                  id="reg-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0909 888 666"
                  className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-neutral-200 bg-[#F8F9FA] px-4 text-base focus:border-[#16A34A] focus:bg-white sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-xs font-medium text-neutral-600">
                Mật khẩu <span aria-hidden="true">*</span>
              </label>
              <div className="relative mt-1.5">
                <input
                  id="reg-password"
                  name="new-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  aria-describedby="reg-password-hint"
                  enterKeyHint="done"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 8 ký tự"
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
              <p id="reg-password-hint" className="mt-1.5 text-[11px] text-neutral-500">
                Từ 8 ký tự trở lên. Bấm biểu tượng mắt để kiểm tra nhanh mật khẩu đã nhập.
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-neutral-600">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#16A34A]"
              />
              <span>
                Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của {brandName}.
              </span>
            </label>

            <button
              type="submit"
              className="w-full rounded-full bg-[#111214] py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--color-accent)]"
            >
              Tạo tài khoản
            </button>
          </form>

          <div className="relative my-6 text-center">
            <span className="relative z-10 bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-neutral-400">
              Hoặc đăng ký bằng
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
            Đã có tài khoản?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#16A34A] underline-offset-4 hover:underline"
            >
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
