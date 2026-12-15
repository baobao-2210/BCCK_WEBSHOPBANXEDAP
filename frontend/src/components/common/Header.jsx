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

  const navClass = (active) =>
    `relative py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
      active
        ? 'text-[#0A3D2E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--color-accent)]'
        : 'text-[#4B5563] hover:text-[#0A3D2E]'
    }`

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products')
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      {/* Crisp multi-tone green architectural top hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0A3D2E] via-[#059669] to-[#A3E635]" />

      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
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
            <span className="font-display text-sm font-bold tracking-[0.04em] text-[#111214]">
              {brandName}
            </span>
          )}
        </Link>

        {/* Center: Sharp Editorial Uppercase Navigation */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>
            Trang chủ
          </NavLink>
          <Link to="/products?category=bikes" className={navClass(isCatActive('bikes'))}>
            Xe đạp
          </Link>
          <Link to="/products?category=equipment" className={navClass(isCatActive('equipment'))}>
            Phụ kiện
          </Link>
          <Link to="/products?category=parts" className={navClass(isCatActive('parts'))}>
            Phụ tùng
          </Link>
          <Link to="/products" className={navClass(isAllCatalogActive)}>
            Danh mục
          </Link>
          <a
            href="/#about-us"
            className="py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4B5563] transition-colors hover:text-[#0A3D2E]"
          >
            Liên hệ
          </a>
        </nav>

        {/* Right: Sharp Square Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleEditor}
            className="hidden items-center gap-1.5 border border-[#0A3D2E]/20 bg-[#F2F7F4] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A3D2E] transition hover:border-[#0A3D2E] hover:bg-[#0A3D2E] hover:text-[#A3E635] sm:inline-flex"
            title="Mở bảng chỉnh sửa nhanh nội dung Mock UI"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Chỉnh sửa</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-neutral-200 bg-white text-[#111214] transition hover:border-[#059669] hover:text-[#059669]"
            aria-label="Tìm kiếm sản phẩm"
            aria-expanded={searchOpen}
          >
            <Search className="h-[17px] w-[17px] stroke-[1.8]" />
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/profile"
                className="flex items-center gap-1.5 border border-neutral-200 px-3 py-2 text-xs font-semibold text-[#111214] transition hover:border-[#059669] hover:text-[#059669]"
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
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400 transition hover:text-[#111214]"
              >
                Thoát
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex h-9 w-9 items-center justify-center border border-neutral-200 bg-white text-[#111214] transition hover:border-[#059669] hover:text-[#059669]"
              aria-label="Đăng nhập hoặc đăng ký"
              title="Đăng nhập / Đăng ký"
            >
              <User className="h-[17px] w-[17px] stroke-[1.8]" />
            </Link>
          )}

          <Link
            to="/cart"
            className="relative flex h-9 w-9 items-center justify-center bg-[#0A3D2E] text-white transition hover:bg-[var(--color-accent)]"
            aria-label={`Giỏ hàng (${totalQuantity} sản phẩm)`}
          >
            <ShoppingBag className="h-[17px] w-[17px] stroke-[1.8]" />
            {totalQuantity > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#A3E635] px-1 text-[10px] font-extrabold text-[#111214]">
                {totalQuantity}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-neutral-200 text-[#111214] md:hidden"
            aria-label="Mở menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-neutral-200 bg-[#F3F4F5]">
          <search className="mx-auto max-w-[1280px] px-5 py-3.5 sm:px-8 lg:px-10">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5">
              <label htmlFor="header-search" className="visually-hidden">
                Tìm kiếm xe đạp và phụ kiện
              </label>
              <div className="flex flex-1 items-center gap-2.5 border border-neutral-300 bg-white px-3.5 py-2 focus-within:border-[#059669]">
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
                className="bg-[#059669] px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#0A3D2E]"
              >
                Tìm
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-9 w-9 items-center justify-center border border-neutral-300 bg-white text-neutral-500 hover:text-[#111214]"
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
        <div className="border-t border-neutral-200 bg-white px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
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
                className="border-b border-neutral-100 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#111214]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 flex items-center gap-2.5 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 border border-neutral-300 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 bg-[#059669] py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white"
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
              className="flex items-center justify-center gap-2 border border-[#0A3D2E]/25 bg-[#F2F7F4] py-2.5 text-xs font-semibold text-[#0A3D2E]"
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
