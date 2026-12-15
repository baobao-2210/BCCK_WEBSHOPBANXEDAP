import { Menu, Search, ShoppingBag, SlidersHorizontal, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'

export default function Header() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const totalQuantity = useCartStore((s) => s.totalQuantity)
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const toggleEditor = useMockStore((s) => s.toggleEditor)
  const showToast = useMockStore((s) => s.showToast)

  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
      isActive ? 'text-[var(--color-bronze)]' : 'text-[#555555] hover:text-[#1F1F1F]'
    }`

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products')
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Velozone Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-[#2B2B2B] transition hover:opacity-85"
          aria-label={brandName}
        >
          <img
            src="/brand/velozone-logo-dark.png"
            alt={brandName}
            className="h-10 w-auto object-contain sm:h-11"
          />
          {brandName.trim().toLowerCase() !== 'velozone' && (
            <span className="font-display text-sm font-semibold tracking-[0.06em] text-[#2B2B2B]">
              {brandName}
            </span>
          )}
        </Link>

        {/* Center: Uppercase Tracked Navigation (matching reference) */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-9 md:flex">
          <NavLink to="/products?category=bikes" className={navLinkClass}>
            Xe đạp
          </NavLink>
          <NavLink to="/products?category=equipment" className={navLinkClass}>
            Phụ kiện
          </NavLink>
          <NavLink to="/products?category=parts" className={navLinkClass}>
            Phụ tùng
          </NavLink>
          <NavLink to="/products" end className={navLinkClass}>
            Danh mục
          </NavLink>
          <a
            href="/#about-us"
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#555555] transition-colors hover:text-[#1F1F1F]"
          >
            Liên hệ
          </a>
        </nav>

        {/* Right: Actions (Edit Mock, Search, Account, Bag) */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          <button
            type="button"
            onClick={toggleEditor}
            className="hidden items-center gap-1.5 border border-neutral-200 bg-[#FAF9F7] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-[#555555] transition hover:border-[var(--color-bronze)] hover:text-[#1F1F1F] sm:inline-flex"
            title="Mở bảng chỉnh sửa nhanh nội dung Mock UI"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--color-bronze)]" />
            <span>Chỉnh sửa</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-[#3D3D3D] transition hover:text-[var(--color-bronze)]"
            aria-label="Tìm kiếm sản phẩm"
            aria-expanded={searchOpen}
          >
            <Search className="h-[18px] w-[18px] stroke-[1.7]" />
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/profile"
                className="flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-[#3D3D3D] transition hover:text-[var(--color-bronze)]"
                title={user.email}
              >
                <User className="h-[17px] w-[17px] stroke-[1.7]" />
                <span className="max-w-[96px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout()
                  showToast('Đã đăng xuất tài khoản', 'info')
                }}
                className="text-[11px] uppercase tracking-[0.12em] text-neutral-400 transition hover:text-[#2B2B2B]"
              >
                Thoát
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex h-9 w-9 items-center justify-center text-[#3D3D3D] transition hover:text-[var(--color-bronze)]"
              aria-label="Đăng nhập hoặc đăng ký"
              title="Đăng nhập / Đăng ký"
            >
              <User className="h-[18px] w-[18px] stroke-[1.7]" />
            </Link>
          )}

          <Link
            to="/cart"
            className="relative flex h-9 w-9 items-center justify-center text-[#3D3D3D] transition hover:text-[var(--color-bronze)]"
            aria-label={`Giỏ hàng (${totalQuantity} sản phẩm)`}
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.7]" />
            {totalQuantity > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-bronze)] px-1 text-[10px] font-semibold text-white">
                {totalQuantity}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-[#3D3D3D] md:hidden"
            aria-label="Mở menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-neutral-200 bg-[#FAF9F7]">
          <search className="mx-auto max-w-[1280px] px-5 py-3.5 sm:px-8 lg:px-10">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <label htmlFor="header-search" className="visually-hidden">
                Tìm kiếm xe đạp và phụ kiện
              </label>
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
                className="w-full bg-transparent py-1.5 text-sm text-[#2B2B2B] placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[var(--color-bronze)] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[var(--color-bronze-dark)]"
              >
                Tìm
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-neutral-400 hover:text-[#2B2B2B]"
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
          <nav className="flex flex-col gap-4">
            <Link
              to="/products?category=bikes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#2B2B2B]"
            >
              Xe đạp
            </Link>
            <Link
              to="/products?category=equipment"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#2B2B2B]"
            >
              Phụ kiện
            </Link>
            <Link
              to="/products?category=parts"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#2B2B2B]"
            >
              Phụ tùng
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#2B2B2B]"
            >
              Tất cả danh mục
            </Link>
            <div className="flex items-center gap-3 border-t border-neutral-100 pt-4">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 border border-neutral-300 py-2 text-center text-xs font-medium uppercase tracking-[0.14em]"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 bg-[var(--color-bronze)] py-2 text-center text-xs font-medium uppercase tracking-[0.14em] text-white"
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
              className="flex items-center justify-center gap-2 border border-neutral-200 bg-[#FAF9F7] py-2 text-xs font-medium text-[#555555]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--color-bronze)]" />
              Mở trình chỉnh sửa UI Mock
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
