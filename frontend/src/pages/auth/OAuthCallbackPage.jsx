import { AlertTriangle, CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'

export default function OAuthCallbackPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { setAuth, logout } = useAuthStore()
  const syncCartFromApi = useCartStore((s) => s.syncFromApi)
  const showToast = useMockStore((s) => s.showToast)

  const token = params.get('token')
  const oauthError = params.get('error')
  const oauthMessage = params.get('message')
  const provider = params.get('provider') || 'mạng xã hội'
  const isNewUser = params.get('is_new') === '1'
  const needsSetupParam = params.get('needs_setup') === '1'
  const providerLabel = provider.charAt(0).toUpperCase() + provider.slice(1)

  const [errorMsg, setErrorMsg] = useState(() => {
    if (oauthError) {
      return oauthMessage || `Xác thực qua ${providerLabel} thất bại (${oauthError}).`
    }
    return token ? '' : 'Không nhận được token xác thực từ mạng xã hội.'
  })

  const [setupUser, setSetupUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (!token || oauthError) return

    let cancelled = false
    setAuth(null, token)

    authApi
      .getProfile()
      .then((res) => {
        if (cancelled) return
        const user = res?.data
        if (user) {
          setAuth(user, token)
          syncCartFromApi()

          if (needsSetupParam) {
            setSetupUser(user)
            setUsername(user.name || '')
            return
          }

          showToast(
            isNewUser
              ? `Đăng ký thành công qua ${providerLabel}, chào mừng ${user.name}!`
              : `Đăng nhập thành công qua ${providerLabel}, chào ${user.name}!`,
          )
          navigate(user.role === 'admin' ? '/admin' : '/', { replace: true })
        } else {
          navigate('/', { replace: true })
        }
      })
      .catch(() => {
        if (cancelled) return
        logout()
        setErrorMsg('Không thể lấy thông tin tài khoản. Vui lòng đăng nhập lại.')
      })

    return () => {
      cancelled = true
    }
  }, [
    token,
    oauthError,
    isNewUser,
    needsSetupParam,
    providerLabel,
    setAuth,
    syncCartFromApi,
    logout,
    showToast,
    navigate,
  ])

  const handleCompleteSetup = async (e) => {
    e.preventDefault()
    setFormError('')

    if (!username.trim()) {
      setFormError('Vui lòng nhập tên đăng nhập / họ tên.')
      return
    }
    if (password.length < 8) {
      setFormError('Mật khẩu phải có ít nhất 8 ký tự.')
      return
    }
    if (password !== confirmPassword) {
      setFormError('Mật khẩu xác nhận không khớp.')
      return
    }

    setSaving(true)
    try {
      const profileRes = await authApi.updateProfile({ name: username.trim() })
      await authApi.changePassword({ new_password: password })
      const updatedUser = profileRes?.data || { ...setupUser, name: username.trim() }
      setAuth(updatedUser, token)
      showToast(`Hoàn tất tài khoản thành công! Chào mừng ${updatedUser.name}`)
      navigate(updatedUser.role === 'admin' ? '/admin' : '/', { replace: true })
    } catch (err) {
      setFormError(err?.message || 'Không thể lưu thông tin tài khoản. Vui lòng thử lại.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="px-5 py-16 sm:px-8">
      <div className="glass-panel mx-auto max-w-md rounded-2xl bg-white/90 p-8">
        {errorMsg ? (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-4 text-lg font-semibold text-[#111214]">
              Không thể xác thực qua {providerLabel}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-red-700">{errorMsg}</p>

            {oauthError === 'missing_config' && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-left text-[11px] leading-5 text-amber-900">
                <p className="font-semibold">Hướng dẫn kích hoạt {providerLabel} OAuth:</p>
                <p className="mt-1">
                  Điền{' '}
                  <code className="font-mono font-semibold">
                    {provider.toUpperCase()}_CLIENT_ID
                  </code>{' '}
                  và{' '}
                  <code className="font-mono font-semibold">
                    {provider.toUpperCase()}_CLIENT_SECRET
                  </code>{' '}
                  vào file <code className="font-mono">backend/.env</code> rồi khởi động lại server
                  Laravel.
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                to="/register"
                className="bg-[#111214] px-5 py-2.5 text-xs font-medium text-white"
              >
                Quay lại Đăng ký
              </Link>
              <Link
                to="/login"
                className="border border-black/10 bg-white px-5 py-2.5 text-xs font-medium text-[#111214]"
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        ) : setupUser ? (
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9F95F] text-[#111214]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-display text-lg font-semibold text-[#111214]">
                  Hoàn tất tài khoản {providerLabel}
                </h1>
                <p className="text-xs text-neutral-500">{setupUser.email}</p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-neutral-600">
              Vui lòng đặt <strong>tên đăng nhập</strong> và <strong>mật khẩu</strong> để bạn có thể
              đăng nhập bằng cả {providerLabel} lẫn Email/Mật khẩu sau này.
            </p>

            {formError && (
              <div className="mt-4 border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleCompleteSetup} className="mt-5 space-y-4">
              <div>
                <label htmlFor="oauth-username" className="block text-xs text-neutral-600">
                  Tên đăng nhập / Họ tên <span aria-hidden="true">*</span>
                </label>
                <input
                  id="oauth-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nhập tên hiển thị của bạn"
                  className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
                />
              </div>

              <div>
                <label htmlFor="oauth-password" className="block text-xs text-neutral-600">
                  Tạo mật khẩu (tối thiểu 8 ký tự) <span aria-hidden="true">*</span>
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="oauth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu mới"
                    className="min-h-[44px] w-full border border-black/10 bg-white px-3.5 pr-11 text-sm focus:border-[#111214]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-neutral-400 hover:text-[#111214]"
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="oauth-password-confirm" className="block text-xs text-neutral-600">
                  Xác nhận mật khẩu <span aria-hidden="true">*</span>
                </label>
                <input
                  id="oauth-password-confirm"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm focus:border-[#111214]"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="vz-cta-asym vz-btn-lime-shadow w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
              >
                {saving ? 'Đang lưu...' : 'Lưu & Vào trang chủ'}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9F95F] text-[#111214]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-4 text-lg font-semibold text-[#111214]">
              Đang hoàn tất xác thực {providerLabel}...
            </h1>
            <p className="mt-2 text-xs text-neutral-500">
              Vui lòng đợi giây lát để hệ thống đồng bộ tài khoản và giỏ hàng của bạn.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
