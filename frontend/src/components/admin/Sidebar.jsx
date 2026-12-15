import {
  Bike, ChevronRight, LayoutDashboard, MessageSquareText, Package,
  PanelLeftClose, PanelLeftOpen, ShoppingBag, Star, Users, X,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useMockStore } from '@/store/useMockStore'

const items = [
  { to: '/admin', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Sản phẩm & kho', icon: Package, count: 'products' },
  { to: '/admin/orders', label: 'Đơn hàng', icon: ShoppingBag, count: 'pending' },
  { to: '/admin/users', label: 'Khách hàng', icon: Users },
  { to: '/admin/reviews', label: 'Đánh giá', icon: Star, count: 'reviews' },
  { to: '/admin/faqs', label: 'Trợ lý & FAQ', icon: MessageSquareText },
]

export default function Sidebar({ open = false, onClose, collapsed = false, onToggleCollapse }) {
  const productCount = useMockStore((state) => state.products.length)
  const pendingCount = useAdminMockStore((state) => state.orders.filter((order) => order.status === 'pending').length)
  const reviewCount = useAdminMockStore((state) => state.reviews.filter((review) => !review.visible).length)
  const counts = { products: productCount, pending: pendingCount, reviews: reviewCount }
  return <>
    {open && <button type="button" aria-label="Đóng menu" onClick={onClose} className="fixed inset-0 z-40 bg-[#111214]/40 lg:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-white/[0.08] bg-[#111214] text-white transition-all duration-200 lg:static lg:z-20 lg:translate-x-0 ${collapsed ? 'lg:w-[76px]' : 'lg:w-[264px]'} ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className={`flex h-[76px] shrink-0 items-center border-b border-white/[0.08] ${collapsed ? 'justify-center px-3' : 'justify-between px-5'}`}>
        <Link to="/" aria-label="VeloZone" className="flex min-w-0 items-center gap-3" onClick={onClose}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#d9f95f] text-[#111214]"><Bike className="h-[19px] w-[19px]" strokeWidth={2.3} /></span>
          {!collapsed && <span className="min-w-0"><span className="font-display block text-[15px] font-bold leading-none tracking-tight">VELOZONE</span><span className="mt-1 block text-[9px] font-medium uppercase tracking-[.22em] text-white/45">Cycling studio</span></span>}
        </Link>
        <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 lg:hidden" aria-label="Đóng menu"><X className="h-4 w-4" /></button>
      </div>

      {!collapsed && <div className="px-4 pt-6"><p className="px-3 text-[9px] font-semibold uppercase tracking-[.2em] text-white/35">Không gian làm việc</p></div>}
      <nav className={`flex-1 space-y-1 overflow-y-auto ${collapsed ? 'px-3 pt-6' : 'px-3 pt-3'}`} aria-label="Điều hướng quản trị">
        {items.map(({ to, label, icon: Icon, end, count }) => <NavLink key={to} to={to} end={end} onClick={onClose} title={collapsed ? label : undefined} className={({ isActive }) => `group relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition ${collapsed ? 'justify-center' : ''} ${isActive ? 'bg-[#d9f95f] text-[#111214] shadow-[0_5px_18px_-8px_rgba(217,249,95,.7)]' : 'text-white/62 hover:bg-white/[0.07] hover:text-white'}`}>
          <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} />
          {!collapsed && <><span className="flex-1">{label}</span>{count && counts[count] > 0 && <span className="rounded-md bg-white/[0.09] px-1.5 py-0.5 text-[10px] text-white/55 group-[.active]:bg-black/10 group-[.active]:text-[#111214]">{counts[count]}</span>}</>}
        </NavLink>)}
      </nav>

      <div className="border-t border-white/[0.08] p-3">
        {!collapsed && <Link to="/" className="mb-3 flex items-center gap-3 rounded-xl px-3 py-3 text-white/55 transition hover:bg-white/[0.07] hover:text-white" onClick={onClose}><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.07]"><Bike className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="block text-xs font-medium">Cửa hàng trực tuyến</span><span className="mt-0.5 block text-[10px] text-white/35">Mở storefront <ChevronRight className="ml-1 inline h-3 w-3" /></span></span></Link>}
        <button type="button" onClick={onToggleCollapse} className="hidden h-10 w-full items-center justify-center gap-2 rounded-xl text-[11px] text-white/40 transition hover:bg-white/[0.07] hover:text-white lg:flex" aria-label={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}>{collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <><PanelLeftClose className="h-4 w-4" /> Thu gọn menu</>}</button>
      </div>
    </aside>
  </>
}
