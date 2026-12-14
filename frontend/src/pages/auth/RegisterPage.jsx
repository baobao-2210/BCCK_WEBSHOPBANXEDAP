import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900">Đăng ký tài khoản</h1>
      <p className="mt-1 text-sm text-slate-500">
        TODO (FE 1): Kết nối API <code>POST /api/v1/auth/register</code> (Mailtrap verify email).
      </p>
      <div className="mt-4 text-sm">
        Đã có tài khoản?{' '}
        <Link to="/login" className="font-medium text-emerald-600 hover:underline">
          Đăng nhập
        </Link>
      </div>
    </div>
  )
}
