import { AlertTriangle, CheckCircle2 } from 'lucide-react'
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
  const providerLabel = provider.charAt(0).toUpperCase() + provider.slice(1)

  const [errorMsg, setErrorMsg] = useState(() => {
    if (oauthError) {
      return oauthMessage || `Xác thực qua ${providerLabel} thất bại (${oauthError}).`
    }
    return token ? '' : 'Không nhận được token xác thực từ mạng xã hội.'
  })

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
  }, [token, oauthError, isNewUser, providerLabel, setAuth, syncCartFromApi, logout, showToast, navigate])

  return (
    <div className="px-5 py-16 sm:px-8">
      <div className="glass-panel mx-auto max-w-md rounded-2xl bg-white/90 p-8 text-center">
        {errorMsg ? (
          <>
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
          </>
        ) : (
          <>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9F95F] text-[#111214]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-4 text-lg font-semibold text-[#111214]">
              Đang hoàn tất xác thực {providerLabel}...
            </h1>
            <p className="mt-2 text-xs text-neutral-500">
              Vui lòng đợi giây lát để hệ thống đồng bộ tài khoản và giỏ hàng của bạn.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
