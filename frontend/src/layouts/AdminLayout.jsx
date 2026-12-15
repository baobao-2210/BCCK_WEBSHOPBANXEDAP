import { Bell, ChevronDown, Menu, Search } from 'lucide-react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '@/components/admin/Sidebar'
import { useAuthStore } from '@/store/useAuthStore'

const titles = {
  '/admin': ['Thứ Ba, 16 tháng 12, 2026', 'Chào buổi sáng'],
  '/admin/products': ['Danh mục cửa hàng', 'Sản phẩm & kho'],
  '/admin/orders': ['Vận hành cửa hàng', 'Quản lý đơn hàng'],
  '/admin/users': ['Cộng đồng VeloZone', 'Khách hàng'],
  '/admin/reviews': ['Tiếng nói khách hàng', 'Đánh giá sản phẩm'],
  '/admin/faqs': ['Trung tâm hỗ trợ', 'Trợ lý & FAQ'],
}

export default function AdminLayout() {
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const page = titles[location.pathname] || titles['/admin']
  const displayName = user?.name || 'VeloZone Admin'

  return <div className="min-h-screen bg-[#f4f5f7] text-[#111214]">
    <div className="flex min-h-screen">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between border-b border-black/[0.055] bg-[#f8f9fb]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="Mở menu" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/[0.07] bg-white text-[#111214] lg:hidden"><Menu className="h-4 w-4" /></button>
            <div className="min-w-0"><div className="hidden items-center gap-2 text-[10px] text-neutral-400 sm:flex"><span>VeloZone</span><span>/</span><span>{page[1]}</span></div><p className="mt-0.5 truncate text-sm font-semibold text-[#111214] sm:text-[15px]">{page[0]}</p></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" className="hidden h-9 w-[190px] items-center gap-2 rounded-xl border border-black/[0.06] bg-white/70 px-3 text-left text-[11px] text-neutral-400 transition hover:border-black/15 md:flex"><Search className="h-3.5 w-3.5" /><span className="flex-1">Tìm nhanh...</span><kbd className="rounded border border-black/10 px-1 py-0.5 text-[9px]">⌘ K</kbd></button>
            <div className="relative">
              <button type="button" onClick={() => setNotificationsOpen((value) => !value)} aria-label="Thông báo" className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-black/[0.06] bg-white text-neutral-500 transition hover:text-[#111214]"><Bell className="h-[17px] w-[17px]" /><span className="absolute right-[8px] top-[7px] h-1.5 w-1.5 rounded-full border border-white bg-[#ef725d]" /></button>
              {notificationsOpen && <div className="absolute right-0 top-12 w-[280px] rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xl"><p className="text-xs font-semibold">Thông báo mới</p><p className="mt-2 text-xs leading-5 text-neutral-500">4 đơn hàng đang chờ xử lý. Kiểm tra danh sách đơn mới trong hôm nay.</p><a href="/admin/orders" onClick={() => setNotificationsOpen(false)} className="mt-3 inline-block text-[11px] font-semibold text-[#111214] underline underline-offset-4">Xem đơn hàng</a></div>}
            </div>
            <div className="mx-1 h-7 w-px bg-black/[0.08]" />
            <div className="relative">
              <button type="button" onClick={() => setProfileOpen((value) => !value)} className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-1.5 transition hover:bg-white/80">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#d9f95f] text-[11px] font-bold text-[#111214]">{displayName.slice(0, 1).toUpperCase()}</span>
                <span className="hidden max-w-[130px] text-left sm:block"><span className="block truncate text-[11px] font-semibold">{displayName}</span><span className="block text-[9px] text-neutral-400">Quản trị viên</span></span><ChevronDown className="hidden h-3.5 w-3.5 text-neutral-400 sm:block" />
              </button>
              {profileOpen && <div className="absolute right-0 top-12 w-48 rounded-xl border border-black/[0.06] bg-white p-1.5 shadow-xl"><button type="button" onClick={() => { setProfileOpen(false); logout() }} className="w-full rounded-lg px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50">Đăng xuất</button></div>}
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 py-7 sm:px-7 sm:py-8 lg:px-9 lg:py-9"><div className="mx-auto w-full max-w-[1480px]"><Outlet /></div></main>
        <footer className="flex items-center justify-between border-t border-black/[0.055] px-4 py-4 text-[10px] text-neutral-400 sm:px-7 lg:px-9"><span>© 2026 VeloZone Cycling Studio</span><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Bản xem trước · Dữ liệu minh họa</span></footer>
      </div>
    </div>
  </div>
}
