import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import BrandWordmark from '@/components/common/BrandWordmark'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function RegisterPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const showToast = useMockStore((s) => s.showToast)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreed, setAgreed] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim() || password.length < 8) return

    setLoading(true)
    setErrorMsg('')
    try {
      const res = await authApi.register({
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        password,
      })
      const user = res?.data?.user
      const token = res?.data?.token
      if (user && token) {
        setAuth(user, token)
        showToast(res?.message || `Đăng ký thành công! Chào mừng ${user.name}`)
        navigate('/')
      }
    } catch (err) {
      const firstFieldError = err?.errors ? Object.values(err.errors).flat()[0] : null
      const msg = firstFieldError || err?.message || 'Đăng ký thất bại. Vui lòng thử lại.'
      setErrorMsg(msg)
      showToast(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleSocialRedirect = (provider) => {
    window.location.href =
      provider === 'Google' ? authApi.getGoogleOAuthUrl() : authApi.getFacebookOAuthUrl()
  }

  return (
    <div className="px-5 py-12 sm:px-8 lg:py-20">
      <div className="glass-panel vz-card-asym-alt mx-auto grid max-w-[1040px] overflow-hidden lg:grid-cols-12">
        {/* Left Mint-Sage Frosted Glass Panel */}
        <div className="glass-sage relative hidden flex-col justify-between p-10 text-[#111214] lg:col-span-5 lg:flex">
          <div>
            <BrandWordmark name={brandName} size="lg" />
            <h2 className="font-display mt-6 text-2xl font-medium leading-snug tracking-tight">
              Gia nhập cộng đồng yêu xe đạp tinh tuyển.
            </h2>
            <ul className="mt-5 space-y-2 text-xs text-[#374151]">
              <li>• Giảm ngay 10% đơn đầu tiên với mã VELO10</li>
              <li>• Miễn phí căn chỉnh &amp; bảo dưỡng năm đầu</li>
              <li>• Ưu tiên trải nghiệm các mẫu xe 2026 mới nhất</li>
            </ul>
          </div>

          <div className="my-8 flex items-center justify-center rounded-xl bg-white/65 p-6">
            <img
              src="/clean/fascino-328-black.png"
              alt="Fascino 328 All-Terrain Pro"
              className="max-h-48 w-auto object-contain drop-shadow-[0_12px_18px_rgba(15,23,42,0.12)]"
            />
          </div>

          <span className="inline-block self-start bg-[#D9F95F] px-3 py-1 text-xs font-semibold text-[#111214]">
            #velozone · Community
          </span>
        </div>

        {/* Right Clean Register Form */}
        <div className="bg-white/85 p-8 sm:p-12 lg:col-span-7">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
            Đăng ký
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Chỉ mất 30 giây để mở khóa trải nghiệm mua sắm và bảo hành chính hãng.
          </p>

          {errorMsg && (
            <div className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label htmlFor="reg-fullname" className="block text-xs text-neutral-600">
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
                className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-base focus:border-[#111214] sm:text-sm"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-email" className="block text-xs text-neutral-600">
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
                  className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-base focus:border-[#111214] sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-xs text-neutral-600">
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
                  className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-base focus:border-[#111214] sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-xs text-neutral-600">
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
                className="mt-0.5 h-4 w-4 accent-[#111214]"
              />
              <span>
                Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của {brandName}.
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3.5 font-display text-xs font-medium text-white disabled:opacity-60"
            >
              {loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
            </button>
          </form>

          <div className="relative my-6 text-center">
            <span className="relative z-10 bg-white px-3 text-[11px] text-neutral-400">
              Hoặc đăng ký bằng
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-black/[0.06]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSocialRedirect('Google')}
              className="border border-black/10 bg-white py-3 text-xs font-medium text-[#111214] transition hover:bg-[#F4F6F9]"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialRedirect('Facebook')}
              className="border border-black/10 bg-white py-3 text-xs font-medium text-[#111214] transition hover:bg-[#F4F6F9]"
            >
              Facebook
            </button>
          </div>

          <p className="mt-7 text-center text-xs text-neutral-500">
            Đã có tài khoản?{' '}
            <Link to="/login" className="font-semibold text-[#111214] underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
