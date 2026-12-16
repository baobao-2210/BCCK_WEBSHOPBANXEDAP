import {
  Bike,
  ChevronRight,
  Home,
  MessageSquareText,
  Package,
  ShoppingBag,
  Star,
  Store,
  Users,
  X,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import BrandWordmark from '@/components/common/BrandWordmark'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useMockStore } from '@/store/useMockStore'

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Tổng quan', icon: Home, end: true },
  { to: '/admin/products', label: 'Sản phẩm & kho', icon: Package, countKey: 'products' },
  { to: '/admin/orders', label: 'Đơn hàng', icon: ShoppingBag, countKey: 'pending' },
  { to: '/admin/users', label: 'Khách hàng', icon: Users },
  { to: '/admin/reviews', label: 'Đánh giá', icon: Star, countKey: 'reviews' },
  { to: '/admin/faqs', label: 'Trợ lý & FAQ', icon: MessageSquareText },
]

export default function Sidebar({ open = false, onClose }) {
  const brandName = useMockStore((state) => state.siteConfig.brandName)
  const productCount = useMockStore((state) => state.products.length)
  const pendingCount = useAdminMockStore(
    (state) => state.orders.filter((order) => order.status === 'pending').length
  )
  const reviewCount = useAdminMockStore(
    (state) => state.reviews.filter((review) => !review.visible).length
  )
  const counts = { products: productCount, pending: pendingCount, reviews: reviewCount }

  return (
    <>
      {/* Desktop Slim Floating Circular Icon Rail — Reference Style */}
      <aside
        aria-label="Thanh điều hướng nhanh"
        className="sticky top-[92px] hidden h-[calc(100dvh-116px)] w-[54px] shrink-0 flex-col items-center justify-between py-1 lg:flex"
      >
        <nav aria-label="Điều hướng quản trị" className="flex flex-col items-center gap-3">
          {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon, end, countKey }) => {
            const badge = countKey ? counts[countKey] : 0
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                title={label}
                aria-label={label}
                className={({ isActive }) =>
                  `group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-150 ${
                    isActive
                      ? 'bg-[#111214] text-white shadow-[0_12px_24px_-10px_rgba(17,18,20,0.55)]'
                      : 'border border-black/[0.05] bg-white/85 text-[#525660] hover:bg-white hover:text-[#111214] hover:shadow-sm'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                    {countKey === 'pending' && badge > 0 && !isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#EE8964] ring-2 ring-white"
                      />
                    )}
                    <span className="pointer-events-none absolute left-[56px] z-40 whitespace-nowrap rounded-full bg-[#111214] px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                      {label}
                      {badge > 0 && countKey !== 'products' ? ` (${badge})` : ''}
                    </span>
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <Link
          to="/"
          title="Mở trang chủ Velozone"
          aria-label="Mở trang chủ Velozone"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.05] bg-white/85 text-[#525660] transition hover:bg-[#FBF094] hover:text-[#111214]"
        >
          <Store className="h-[18px] w-[18px]" strokeWidth={1.85} />
          <span className="pointer-events-none absolute left-[56px] z-40 whitespace-nowrap rounded-full bg-[#111214] px-3 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
            Cửa hàng Velozone
          </span>
        </Link>
      </aside>

      {/* Mobile & Tablet Frosted Drawer */}
      {open && (
        <button
          type="button"
          aria-label="Đóng menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#111214]/30 backdrop-blur-[2px] lg:hidden"
        />
      )}
      <aside
        aria-label="Menu quản trị di động"
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-black/[0.06] bg-[#F7F8FB]/98 backdrop-blur-xl transition-transform duration-200 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[74px] items-center justify-between border-b border-black/[0.06] px-5">
          <Link to="/admin" onClick={onClose} className="flex items-center gap-2.5">
            <img
              src="/brand/velozone-favicon.png"
              alt="Velozone"
              width={32}
              height={32}
              className="h-8 w-8 rounded-xl object-contain"
            />
            <BrandWordmark name={brandName} size="sm" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111214]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto p-4" aria-label="Điều hướng di động">
          {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon, end, countKey }) => {
            const badge = countKey ? counts[countKey] : 0
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-full px-4 text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#111214] text-white shadow-sm'
                      : 'text-[#4B5563] hover:bg-white hover:text-[#111214]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                    <span className="flex-1">{label}</span>
                    {badge > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isActive
                            ? 'bg-[#D9F95F] text-[#111214]'
                            : 'bg-black/[0.06] text-[#4B5563]'
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-black/[0.06] p-4">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-2xl bg-white p-3 text-[#111214] shadow-sm transition hover:bg-[#FBF094]/60"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111214] text-[#D9F95F]">
              <Bike className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">Trang chủ Velozone</span>
              <span className="block text-[10px] text-neutral-500">Xem giao diện khách hàng</span>
            </span>
            <ChevronRight className="h-4 w-4 text-neutral-400" />
          </Link>
        </div>
      </aside>
    </>
  )
}
