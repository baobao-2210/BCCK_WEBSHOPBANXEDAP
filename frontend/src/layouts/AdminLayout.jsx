import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/admin/Sidebar'
import { useAuthStore } from '@/store/useAuthStore'

export default function AdminLayout() {
  const { user, logout } = useAuthStore()

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
          <h1 className="text-base font-semibold text-slate-800">Trang quản trị hệ thống</h1>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-600">{user?.name || 'Admin'}</span>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg px-3 py-1.5 font-medium text-rose-600 hover:bg-rose-50"
            >
              Đăng xuất
            </button>
          </div>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
