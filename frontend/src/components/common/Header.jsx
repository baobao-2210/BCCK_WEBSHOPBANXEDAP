import { Menu, Search, ShoppingBag, SlidersHorizontal, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuthStore()
  const totalQuantity = useCartStore((s) => s.totalQuantity)
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const toggleEditor = useMockStore((s) => s.toggleEditor)
  const showToast = useMockStore((s) => s.showToast)

  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const params = new URLSearchParams(location.search)
  const currentCat = params.get('category')

  const isCatActive = (cat) => location.pathname === '/products' && currentCat === cat
  const isAllCatalogActive = location.pathname === '/products' && !currentCat

  const pillClass = (active) =>
    `rounded-full px-4 py-2 text-xs font-medium transition-all ${
      active
        ? 'bg-[#111214] text-white shadow-xs'
        : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E7F3EB] hover:text-[#15803D]'
    }`

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products')
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.05] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Velozone Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-[#111214] transition hover:opacity-85"
          aria-label={brandName}
        >
          <img
            src="/brand/velozone-logo-dark.png"
            alt={brandName}
            className="h-10 w-auto object-contain sm:h-11"
          />
          {brandName.trim().toLowerCase() !== 'velozone' && (
            <span className="font-display text-sm font-semibold tracking-tight text-[#111214]">
              {brandName}
            </span>
          )}
        </Link>

        {/* Center: Clean Modern Pill Navigation (inspired by reference top bar) */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-2 md:flex">
          <NavLink to="/" end className={({ isActive }) => pillClass(isActive)}>
            Trang chủ
          </NavLink>
          <Link to="/products?category=bikes" className={pillClass(isCatActive('bikes'))}>
            Xe đạp
          </Link>
          <Link to="/products?category=equipment" className={pillClass(isCatActive('equipment'))}>
            Phụ kiện
          </Link>
          <Link to="/products?category=parts" className={pillClass(isCatActive('parts'))}>
            Phụ tùng
          </Link>
          <Link to="/products" className={pillClass(isAllCatalogActive)}>
            Danh mục
          </Link>
          <a
            href="/#about-us"
            className="rounded-full bg-[#F3F4F6] px-4 py-2 text-xs font-medium text-[#4B5563] transition hover:bg-[#E7F3EB] hover:text-[#15803D]"
          >
            Liên hệ
          </a>
        </nav>

        {/* Right: Circular Utility Pills */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleEditor}
            className="hidden items-center gap-1.5 rounded-full bg-[#EEF7F1] px-3.5 py-2 text-xs font-medium text-[#15803D] transition hover:bg-[#D9F95F] hover:text-[#111214] sm:inline-flex"
            title="Mở bảng chỉnh sửa nhanh nội dung Mock UI"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Chỉnh sửa</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111214] transition hover:bg-[#111214] hover:text-white"
            aria-label="Tìm kiếm sản phẩm"
            aria-expanded={searchOpen}
          >
            <Search className="h-[17px] w-[17px] stroke-[1.8]" />
          </button>

          {user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                to="/profile"
                className="flex items-center gap-1.5 rounded-full bg-[#F3F4F6] px-3.5 py-2 text-xs font-medium text-[#111214] transition hover:bg-[#E7F3EB] hover:text-[#15803D]"
                title={user.email}
              >
                <User className="h-3.5 w-3.5" />
                <span className="max-w-[90px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout()
                  showToast('Đã đăng xuất tài khoản', 'info')
                }}
                className="rounded-full px-2.5 py-2 text-xs font-medium text-neutral-500 transition hover:text-[#111214]"
              >
                Thoát
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111214] transition hover:bg-[#111214] hover:text-white"
              aria-label="Đăng nhập hoặc đăng ký"
              title="Đăng nhập / Đăng ký"
            >
              <User className="h-[17px] w-[17px] stroke-[1.8]" />
            </Link>
          )}

          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#111214] text-white transition hover:bg-[var(--color-accent)]"
            aria-label={`Giỏ hàng (${totalQuantity} sản phẩm)`}
          >
            <ShoppingBag className="h-[17px] w-[17px] stroke-[1.8]" />
            {totalQuantity > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9F95F] px-1 text-[10px] font-bold text-[#111214] shadow-xs">
                {totalQuantity}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111214] md:hidden"
            aria-label="Mở menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-black/[0.05] bg-white">
          <search className="mx-auto max-w-[1280px] px-5 py-3.5 sm:px-8 lg:px-10">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5">
              <label htmlFor="header-search" className="visually-hidden">
                Tìm kiếm xe đạp và phụ kiện
              </label>
              <div className="flex flex-1 items-center gap-2.5 rounded-full bg-[#F3F4F6] px-4 py-2">
                <Search className="h-4 w-4 text-neutral-400" />
                <input
                  id="header-search"
                  type="search"
                  name="q"
                  autoFocus
                  spellCheck="false"
                  enterKeyHint="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm Homesheel, Fascino, Shimano Deore, túi Rockbros..."
                  className="w-full bg-transparent text-sm text-[#111214] placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#111214] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[var(--color-accent)]"
              >
                Tìm kiếm
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500 hover:text-[#111214]"
                aria-label="Đóng tìm kiếm"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </search>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-black/[0.05] bg-white px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-2">
            {[
              { to: '/', label: 'Trang chủ' },
              { to: '/products?category=bikes', label: 'Xe đạp' },
              { to: '/products?category=equipment', label: 'Phụ kiện' },
              { to: '/products?category=parts', label: 'Phụ tùng' },
              { to: '/products', label: 'Tất cả danh mục' },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl bg-[#F5F6F8] px-4 py-3 text-sm font-medium text-[#111214]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2.5 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-full border border-neutral-200 py-2.5 text-center text-xs font-semibold text-[#111214]"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-full bg-[#111214] py-2.5 text-center text-xs font-semibold text-white"
              >
                Đăng ký
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                toggleEditor()
              }}
              className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#EEF7F1] py-2.5 text-xs font-semibold text-[#15803D]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Mở trình chỉnh sửa UI Mock
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
