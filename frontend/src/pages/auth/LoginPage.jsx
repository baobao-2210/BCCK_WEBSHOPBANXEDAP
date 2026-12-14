import { Link } from 'react-router-dom'
import { authApi } from '@/api/authApi'

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900">Đăng nhập</h1>
      <p className="mt-1 text-sm text-slate-500">
        TODO (FE 1): Kết nối API <code>POST /api/v1/auth/login</code> & Social OAuth.
      </p>

      <form className="mt-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Mật khẩu</label>
          <input
            type="password"
            placeholder="••••••••"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Đăng nhập
        </button>
      </form>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <a
          href={authApi.getGoogleOAuthUrl()}
          className="rounded-lg border border-slate-200 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Google
        </a>
        <a
          href={authApi.getFacebookOAuthUrl()}
          className="rounded-lg border border-slate-200 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Facebook
        </a>
      </div>

      <div className="mt-4 flex justify-between text-xs text-slate-500">
        <Link to="/forgot-password" className="hover:text-emerald-600">
          Quên mật khẩu?
        </Link>
        <Link to="/register" className="text-emerald-600 hover:underline">
          Chưa có tài khoản? Đăng ký
        </Link>
      </div>
    </div>
  )
}
