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
    `whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-all ${
      active
        ? 'bg-[#111214] text-white'
        : 'bg-white/60 text-[#374151] hover:bg-white hover:text-[#111214]'
    }`

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products')
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/80 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Velozone Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[#111214] transition hover:opacity-80"
          aria-label={brandName}
        >
          <img
            src="/brand/velozone-logo-dark.png"
            alt={brandName}
            className="h-10 w-auto object-contain sm:h-11"
          />
          {brandName.trim().toLowerCase() !== 'velozone' && (
            <span className="font-display text-sm font-semibold text-[#111214]">{brandName}</span>
          )}
        </Link>

        {/* Center: Clean Minimal Squared Glass Nav Tabs (zero underlines, zero clutter) */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1.5 lg:flex">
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
            className="whitespace-nowrap bg-white/60 px-3.5 py-2 text-xs font-medium text-[#374151] transition hover:bg-white hover:text-[#111214]"
          >
            Liên hệ
          </a>
        </nav>

        {/* Right: Clean Glass Action Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleEditor}
            className="hidden items-center gap-1.5 whitespace-nowrap border border-white/90 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#111214] backdrop-blur-md transition hover:bg-[#D9F95F] sm:inline-flex"
            title="Chỉnh sửa nhanh nội dung Mock UI"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Chỉnh sửa</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-white/90 bg-white/75 text-[#111214] backdrop-blur-md transition hover:bg-[#111214] hover:text-white"
            aria-label="Tìm kiếm sản phẩm"
            aria-expanded={searchOpen}
          >
            <Search className="h-[17px] w-[17px] stroke-[1.7]" />
          </button>

          {user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                to="/profile"
                className="flex items-center gap-1.5 border border-white/90 bg-white/75 px-3 py-2 text-xs font-medium text-[#111214] backdrop-blur-md transition hover:bg-white"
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
                className="px-2 py-2 text-xs text-neutral-500 transition hover:text-[#111214]"
              >
                Thoát
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex h-9 w-9 items-center justify-center border border-white/90 bg-white/75 text-[#111214] backdrop-blur-md transition hover:bg-[#111214] hover:text-white"
              aria-label="Đăng nhập hoặc đăng ký"
              title="Đăng nhập / Đăng ký"
            >
              <User className="h-[17px] w-[17px] stroke-[1.7]" />
            </Link>
          )}

          <Link
            to="/cart"
            className="relative flex h-9 w-9 items-center justify-center bg-[#111214] text-white transition hover:opacity-90"
            aria-label={`Giỏ hàng (${totalQuantity} sản phẩm)`}
          >
            <ShoppingBag className="h-[17px] w-[17px] stroke-[1.7]" />
            {totalQuantity > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#D9F95F] px-1 text-[10px] font-bold text-[#111214]">
                {totalQuantity}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-white/90 bg-white/75 text-[#111214] lg:hidden"
            aria-label="Mở menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Glass Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/80 bg-white/80 backdrop-blur-xl">
          <search className="mx-auto max-w-[1280px] px-5 py-3.5 sm:px-8 lg:px-10">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5">
              <label htmlFor="header-search" className="visually-hidden">
                Tìm kiếm xe đạp và phụ kiện
              </label>
              <div className="flex flex-1 items-center gap-2.5 border border-black/[0.08] bg-white/90 px-3.5 py-2">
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
                className="bg-[#111214] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#1f2937]"
              >
                Tìm
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-9 w-9 items-center justify-center border border-black/[0.08] bg-white text-neutral-500 hover:text-[#111214]"
                aria-label="Đóng tìm kiếm"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </search>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-white/80 bg-white/90 px-5 py-5 backdrop-blur-xl lg:hidden">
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
                className="bg-white/80 px-3.5 py-2.5 text-sm font-medium text-[#111214]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 border border-black/10 bg-white py-2.5 text-center text-xs font-medium text-[#111214]"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 bg-[#111214] py-2.5 text-center text-xs font-medium text-white"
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
              className="mt-1 flex items-center justify-center gap-2 bg-[#CFE4D5] py-2.5 text-xs font-medium text-[#111214]"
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
