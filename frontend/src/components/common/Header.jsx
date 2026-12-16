import { Menu, Search, ShoppingBag, SlidersHorizontal, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import BrandWordmark from '@/components/common/BrandWordmark'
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
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = location.pathname === '/'

  const params = new URLSearchParams(location.search)
  const currentCat = params.get('category')

  const isCatActive = (cat) => location.pathname === '/products' && currentCat === cat
  const isAllCatalogActive = location.pathname === '/products' && !currentCat

  const navClass = (active) =>
    isHome
      ? `whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
          active
            ? 'bg-white/75 text-[#111214]'
            : 'text-[#2C2D33] hover:bg-white/45 hover:text-[#111214]'
        }`
      : `whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
          active
            ? 'bg-[#111214] text-white'
            : 'text-[#374151] hover:text-[#111214]'
        }`

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products')
    setSearchOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-150 ${
        scrolled
          ? 'border-b border-black/[0.06] bg-[#F3F5F9]/96 shadow-[0_4px_18px_-10px_rgba(17,18,20,0.12)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Bold Typographic Velozone Wordmark + Editorial Nav */}
        <div className="flex items-center gap-6 xl:gap-10">
          <Link
            to="/"
            className="flex shrink-0 items-center text-[#111214] transition-opacity hover:opacity-80"
            aria-label={brandName}
          >
            <BrandWordmark name={brandName} size="md" />
          </Link>

          {/* Center-Left Navigation */}
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
            {!isHome && (
              <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>
                Trang chủ
              </NavLink>
            )}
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
              className={`relative inline-flex items-center gap-1 whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isHome
                  ? 'rounded-full text-[#2C2D33] hover:bg-white/45 hover:text-[#111214]'
                  : 'text-[#374151] hover:text-[#111214]'
              }`}
            >
              <span>Dịch vụ</span>
              {isHome && (
                <span
                  aria-hidden="true"
                  className="-mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[#7EEB7A]"
                />
              )}
            </a>
          </nav>
        </div>

        {/* Right: Hero Inline Pill Search + Yellow Account + Periwinkle Cart */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {isHome ? (
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="hidden items-center rounded-full bg-white/95 py-1 pl-4 pr-1 shadow-[0_4px_14px_-8px_rgba(17,18,20,0.16)] md:flex"
            >
              <label htmlFor="hero-inline-search" className="visually-hidden">
                Tìm kiếm xe đạp và phụ kiện
              </label>
              <input
                id="hero-inline-search"
                type="search"
                name="q"
                spellCheck="false"
                enterKeyHint="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm..."
                className="w-36 bg-transparent text-xs text-[#111214] placeholder:text-[#6B7280] focus:outline-none xl:w-48"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm sản phẩm"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111214] text-white transition-colors hover:bg-[#272930]"
              >
                <Search className="h-3.5 w-3.5 stroke-[2]" />
              </button>
            </form>
          ) : null}

          <button
            type="button"
            onClick={toggleEditor}
            className={`hidden items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#111214] transition-colors sm:inline-flex ${
              isHome
                ? 'rounded-full bg-white/65 px-3 py-2 hover:bg-[#FBF094]'
                : 'rounded-lg bg-white/65 px-3.5 py-2 hover:bg-[#D9F95F]'
            }`}
            title="Chỉnh sửa nhanh nội dung Mock UI"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className={isHome ? 'hidden xl:inline' : ''}>Chỉnh sửa</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className={`flex h-9 w-9 items-center justify-center text-[#111214] transition-opacity hover:opacity-65 ${
              isHome ? 'rounded-full bg-white/80 md:hidden' : ''
            }`}
            aria-label="Tìm kiếm sản phẩm"
            aria-expanded={searchOpen}
          >
            <Search className="h-[17px] w-[17px] stroke-[1.8]" />
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/profile"
                className={`flex items-center gap-1.5 text-xs font-medium text-[#111214] transition-opacity hover:opacity-80 ${
                  isHome ? 'rounded-full bg-[#FBF094] px-3 py-2' : 'px-2 py-2'
                }`}
                title={user.email}
              >
                <User className="h-4 w-4" />
                <span className="max-w-[84px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout()
                  showToast('Đã đăng xuất tài khoản', 'info')
                }}
                className="text-xs text-[#374151] transition-colors hover:text-[#111214]"
              >
                Thoát
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className={`flex items-center justify-center text-[#111214] transition-transform ${
                isHome
                  ? 'h-10 w-10 rounded-full bg-[#FBF094] hover:scale-105'
                  : 'h-9 w-9 hover:opacity-65'
              }`}
              aria-label="Đăng nhập hoặc đăng ký"
              title="Đăng nhập / Đăng ký"
            >
              <User className="h-[18px] w-[18px] stroke-[1.75]" />
            </Link>
          )}

          <Link
            to="/cart"
            className={`relative flex items-center justify-center text-white transition-transform ${
              isHome
                ? 'h-10 w-10 rounded-full bg-[#727CF8] hover:scale-105 hover:bg-[#626DF4]'
                : 'h-9 w-9 rounded-lg bg-[#111214] hover:opacity-85'
            }`}
            aria-label={`Giỏ hàng (${totalQuantity} sản phẩm)`}
          >
            <ShoppingBag className="h-[17px] w-[17px] stroke-[1.75]" />
            {totalQuantity > 0 && (
              <span
                className={`absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-[#111214] ${
                  isHome ? 'bg-[#FBF094]' : 'bg-[#D9F95F]'
                }`}
              >
                {totalQuantity}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`flex h-9 w-9 items-center justify-center text-[#111214] lg:hidden ${
              isHome ? 'rounded-full bg-white/75' : ''
            }`}
            aria-label="Mở menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Floating Glass Search Bar */}
      {searchOpen && (
        <div className="px-5 pb-4 sm:px-8 lg:px-10">
          <search className="glass-panel mx-auto max-w-[1280px] rounded-xl px-4 py-2.5">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5">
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
                className="w-full bg-transparent py-1 text-sm text-[#111214] placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#111214] px-5 py-2 text-xs font-medium text-white transition hover:opacity-85"
              >
                Tìm
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-neutral-500 hover:text-[#111214]"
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
        <div className="px-5 pb-4 lg:hidden">
          <nav className="glass-panel flex flex-col gap-2 rounded-2xl p-5">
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
                className="px-3 py-2 text-sm font-medium text-[#111214]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-lg bg-white/80 py-2.5 text-center text-xs font-medium text-[#111214]"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 rounded-lg bg-[#111214] py-2.5 text-center text-xs font-medium text-white"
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
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-[#CFE4D5] py-2.5 text-xs font-medium text-[#111214]"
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
