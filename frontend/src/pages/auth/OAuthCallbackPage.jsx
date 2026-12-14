import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'

export default function OAuthCallbackPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()

  useEffect(() => {
    const token = params.get('token')
    if (token) {
      setAuth(null, token)
      navigate('/', { replace: true })
    }
  }, [params, setAuth, navigate])

  return (
    <div className="py-12 text-center text-sm text-slate-600">
      Đang xử lý đăng nhập mạng xã hội...
    </div>
  )
}
