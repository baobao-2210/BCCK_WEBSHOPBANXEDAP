import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { authApi } from '@/api/authApi'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function OAuthCallbackPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { setAuth, logout } = useAuthStore()
  const showToast = useMockStore((s) => s.showToast)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const token = params.get('token')
    if (!token) {
      setErrorMsg('Không nhận được token xác thực từ mạng xã hội.')
      return
    }

    let cancelled = false
    setAuth(null, token)

    authApi
      .getProfile()
      .then((res) => {
        if (cancelled) return
        const user = res?.data
        if (user) {
          setAuth(user, token)
          showToast(`Đăng nhập thành công, chào ${user.name}!`)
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
  }, [params, setAuth, logout, showToast, navigate])

  return (
    <div className="py-16 text-center text-sm text-slate-600">
      {errorMsg ? (
        <div className="mx-auto max-w-md border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          {errorMsg}
        </div>
      ) : (
        'Đang xử lý đăng nhập mạng xã hội...'
      )}
    </div>
  )
}
