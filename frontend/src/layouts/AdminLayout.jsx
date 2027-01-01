import {
  Bell,
  Folder,
  LayoutGrid,
  LogOut,
  Mail,
  Menu,
  Package,
  Plus,
  ShoppingBag,
  Store,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Sidebar from '@/components/admin/Sidebar'
import BrandWordmark from '@/components/common/BrandWordmark'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

const TOP_PILLS = [
  { to: '/admin', label: 'Tổng quan', icon: LayoutGrid, end: true },
  { to: '/admin/orders', label: 'Đơn hàng', icon: ShoppingBag },
  { to: '/admin/products', label: 'Sản phẩm', icon: Package },
  { to: '/admin/users', label: 'Khách hàng', icon: Users },
]

const PAGE_CRUMBS = {
  '/admin': 'Bảng điều khiển',
  '/admin/products': 'Sản phẩm & kho',
  '/admin/orders': 'Quản lý đơn hàng',
  '/admin/users': 'Khách hàng',
  '/admin/reviews': 'Đánh giá sản phẩm',
  '/admin/faqs': 'Trợ lý & FAQ',
}

const AVATAR_TONES = [
  'bg-[#727CF8] text-white',
  'bg-[#FBF094] text-[#111214]',
  'bg-[#CFE4D5] text-[#111214]',
]

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'VZ'

export default function AdminLayout() {
  const { user, logout } = useAuthStore()
  const brandName = useMockStore((state) => state.siteConfig.brandName)
  const orders = useAdminMockStore((state) => state.orders)
  const users = useAdminMockStore((state) => state.users)
  const reviews = useAdminMockStore((state) => state.reviews)
  const location = useLocation()
  const syncAdminFromApi = useAdminMockStore((state) => state.syncAdminFromApi)
  const fetchProductsFromApi = useMockStore((state) => state.fetchProductsFromApi)

  useEffect(() => {
    syncAdminFromApi()
    fetchProductsFromApi()
  }, [syncAdminFromApi, fetchProductsFromApi])

  const [menuOpen, setMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const displayName = user?.name || 'VeloZone Admin'
  const pendingOrders = orders.filter((order) => order.status === 'pending')
  const hiddenReviews = reviews.filter((review) => !review.visible)
  const isDashboard = location.pathname === '/admin'
  const currentCrumb = PAGE_CRUMBS[location.pathname] || 'Bảng điều khiển'
  const teamAvatars = users.slice(0, 3)
  const extraUsers = Math.max(0, users.length - 3)

  return (
    <div className="admin-canvas min-h-dvh text-[#111214]">
      <div className="mx-auto flex min-h-dvh max-w-[1520px] flex-col px-4 pb-8 sm:px-6 lg:px-8">
        {/* TOP NAVIGATION HEADER — Reference Pill Architecture + Velozone Identity */}
        <header className="sticky top-0 z-30 -mx-4 flex h-[78px] shrink-0 items-center justify-between gap-3 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {/* Left: Mobile Trigger + Velozone Mark & Wordmark + Top Pill Tabs */}
          <div className="flex min-w-0 items-center gap-3 lg:gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Mở menu quản trị"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-white/90 text-[#111214] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              to="/admin"
              className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
              aria-label={`${brandName} Admin`}
            >
              <img
                src="/brand/velozone-favicon.png"
                alt="Velozone"
                width={34}
                height={34}
                className="h-[34px] w-[34px] rounded-[11px] object-contain shadow-[0_6px_14px_-8px_rgba(17,18,20,0.45)]"
              />
              <BrandWordmark name={brandName} size="sm" />
            </Link>

            <nav aria-label="Điều hướng chính quản trị" className="hidden items-center gap-2 md:flex">
              {TOP_PILLS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-[#111214] text-white shadow-[0_10px_22px_-12px_rgba(17,18,20,0.65)]'
                        : 'border border-black/[0.045] bg-white/75 text-[#4B5563] hover:bg-white hover:text-[#111214]'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center-Right: Team / Rider Avatars Stack + Add Action Pill */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              to="/admin/users"
              className="flex items-center -space-x-2"
              title="Xem danh sách khách hàng & quản trị viên"
            >
              {teamAvatars.map((member, index) => (
                <span
                  key={member.id}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold ring-2 ring-[#F4F5F9] ${
                    AVATAR_TONES[index % AVATAR_TONES.length]
                  }`}
                >
                  {getInitials(member.name)}
                </span>
              ))}
              {extraUsers > 0 && (
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111214] text-[11px] font-semibold text-[#D9F95F] ring-2 ring-[#F4F5F9]">
                  +{extraUsers}
                </span>
              )}
            </Link>

            <Link
              to="/admin/products"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.045] bg-white/80 px-4 text-xs font-medium text-[#111214] transition hover:bg-[#FBF094]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Thêm sản phẩm</span>
            </Link>
          </div>

          {/* Far Right: Notification Bell + Reviews Inbox + Admin Profile Avatar */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((v) => !v)
                  setProfileOpen(false)
                }}
                aria-label="Thông báo quản trị"
                aria-expanded={notificationsOpen}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.045] bg-white/85 text-[#4B5563] transition hover:bg-white hover:text-[#111214]"
              >
                <Bell className="h-[17px] w-[17px]" strokeWidth={1.85} />
                {pendingOrders.length > 0 && (
                  <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#EE8964] ring-2 ring-white" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-12 z-50 w-[300px] rounded-[24px] border border-black/[0.06] bg-white p-4 shadow-[0_20px_48px_-16px_rgba(17,18,20,0.22)]">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#111214]">Thông báo vận hành</p>
                    <span className="rounded-full bg-[#FBF094] px-2 py-0.5 text-[10px] font-semibold text-[#111214]">
                      {pendingOrders.length} mới
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-5 text-[#6B7280]">
                    Có <strong className="text-[#111214]">{pendingOrders.length} đơn hàng</strong> đang chờ
                    xác nhận và{' '}
                    <strong className="text-[#111214]">{hiddenReviews.length} đánh giá</strong> chờ kiểm
                    duyệt hôm nay.
                  </p>
                  <div className="mt-3.5 flex items-center gap-2">
                    <Link
                      to="/admin/orders"
                      onClick={() => setNotificationsOpen(false)}
                      className="inline-flex flex-1 items-center justify-center rounded-full bg-[#111214] py-2 text-[11px] font-semibold text-white transition hover:bg-black"
                    >
                      Xử lý đơn hàng
                    </Link>
                    <Link
                      to="/admin/reviews"
                      onClick={() => setNotificationsOpen(false)}
                      className="inline-flex flex-1 items-center justify-center rounded-full bg-[#F3F4F6] py-2 text-[11px] font-semibold text-[#111214] transition hover:bg-[#E7EEF9]"
                    >
                      Xem đánh giá
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/admin/reviews"
              aria-label="Đánh giá & phản hồi khách hàng"
              title="Đánh giá & phản hồi khách hàng"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.045] bg-white/85 text-[#4B5563] transition hover:bg-white hover:text-[#111214]"
            >
              <Mail className="h-[17px] w-[17px]" strokeWidth={1.85} />
              {hiddenReviews.length > 0 && (
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#727CF8] ring-2 ring-white" />
              )}
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v)
                  setNotificationsOpen(false)
                }}
                aria-label="Tài khoản quản trị viên"
                aria-expanded={profileOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF094] text-xs font-bold text-[#111214] ring-2 ring-white transition hover:scale-105"
                title={displayName}
              >
                {getInitials(displayName)}
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-56 rounded-[22px] border border-black/[0.06] bg-white p-2 shadow-[0_20px_48px_-16px_rgba(17,18,20,0.22)]">
                  <div className="border-b border-black/[0.05] px-3 py-2.5">
                    <p className="truncate text-xs font-semibold text-[#111214]">{displayName}</p>
                    <p className="mt-0.5 truncate text-[10px] text-[#6B7280]">
                      {user?.email || 'admin@velozone.vn'}
                    </p>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <Link
                      to="/"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#111214] transition hover:bg-[#F3F5F9]"
                    >
                      <Store className="h-3.5 w-3.5 text-[#727CF8]" />
                      Mở trang chủ Velozone
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false)
                        logout()
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Đăng xuất
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* BODY AREA: Left Floating Circular Rail + Main Content */}
        <div className="mt-2 flex flex-1 items-start gap-5 lg:gap-7">
          <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

          <div className="min-w-0 flex-1">
            {/* Subtle Reference Breadcrumb on non-dashboard subpages */}
            {!isDashboard && (
              <div className="mb-3 flex items-center gap-2 text-[11px] text-[#6B7280]">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#111214]"
                >
                  <Folder className="h-3.5 w-3.5 text-neutral-400" />
                  <span>Trang chủ</span>
                </Link>
                <span aria-hidden="true">→</span>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#111214]"
                >
                  <Folder className="h-3.5 w-3.5 text-neutral-400" />
                  <span>Bảng điều khiển</span>
                </Link>
                <span aria-hidden="true">→</span>
                <span className="font-medium text-[#111214]">{currentCrumb}</span>
              </div>
            )}

            <main className="w-full">
              <Outlet />
            </main>

            <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.05] pt-4 text-[11px] text-neutral-400">
              <span>© 2026 Velozone Cycling Studio · Quản trị hệ thống</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#5ECBC6]" />
                Đồng bộ giao diện Velozone Landing
              </span>
            </footer>
          </div>
        </div>
      </div>
    </div>
  )
}
