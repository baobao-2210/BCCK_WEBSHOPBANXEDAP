import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Pagination from '@/components/common/Pagination'
import ProductCard from '@/components/product/ProductCard'
import ProductFilter from '@/components/product/ProductFilter'
import { CATEGORIES } from '@/data/mockData'
import { useMockStore } from '@/store/useMockStore'
import { getEffectivePrice } from '@/utils/format'

const ITEMS_PER_PAGE = 6

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const products = useMockStore((s) => s.products)

  const queryKey = searchParams.toString()
  const [prevQueryKey, setPrevQueryKey] = useState(queryKey)
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'all',
    brands: searchParams.get('brand') ? [searchParams.get('brand')] : [],
    priceRange: 'all',
    onSaleOnly: false,
    sort: 'featured',
    page: 1,
  })
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Sync URL query params when navigating from Header / HomePage
  if (prevQueryKey !== queryKey) {
    setPrevQueryKey(queryKey)
    const qCategory = searchParams.get('category') || 'all'
    const qBrand = searchParams.get('brand')
    const qSearch = searchParams.get('search') || ''
    setFilters((prev) => ({
      ...prev,
      category: qCategory,
      search: qSearch,
      brands: qBrand ? [qBrand] : [],
      page: 1,
    }))
  }

  const handleReset = () => {
    setSearchParams({})
    setFilters({
      search: '',
      category: 'all',
      brands: [],
      priceRange: 'all',
      onSaleOnly: false,
      sort: 'featured',
      page: 1,
    })
  }

  const filteredProducts = useMemo(() => {
    const keyword = filters.search.trim().toLowerCase()

    const list = products.filter((product) => {
      if (filters.category !== 'all' && product.category !== filters.category) return false
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand?.id)) return false

      const v0 = product.variants?.[0]
      const price = getEffectivePrice(v0)
      if (filters.priceRange === 'under-1m' && price >= 1000000) return false
      if (filters.priceRange === '1m-5m' && (price < 1000000 || price > 5000000)) return false
      if (filters.priceRange === 'over-5m' && price <= 5000000) return false

      if (filters.onSaleOnly && !(v0?.sale_price > 0 && v0.sale_price < v0.price)) return false

      if (keyword) {
        const haystack = `${product.name} ${product.subtitle} ${product.brand?.name} ${product.categoryName}`.toLowerCase()
        if (!haystack.includes(keyword)) return false
      }
      return true
    })

    if (filters.sort === 'price-asc') {
      return [...list].sort(
        (a, b) => getEffectivePrice(a.variants[0]) - getEffectivePrice(b.variants[0]),
      )
    }
    if (filters.sort === 'price-desc') {
      return [...list].sort(
        (a, b) => getEffectivePrice(b.variants[0]) - getEffectivePrice(a.variants[0]),
      )
    }
    if (filters.sort === 'rating') {
      return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }
    return list
  }, [products, filters])

  const pagedProducts = useMemo(() => {
    const start = (filters.page - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredProducts, filters.page])

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === filters.category) || CATEGORIES[0]

  return (
    <div className="bg-[#FAF9F7] pb-20">
      {/* Studio Editorial Header Banner */}
      <section className="hero-studio-bg relative overflow-hidden border-b border-neutral-200/80">
        <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#2B2B2B]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#2B2B2B]">Danh mục sản phẩm</span>
          </nav>

          <div className="relative mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="relative z-10">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--color-bronze)]">
                Velozone Collection 2026
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#2B2B2B] sm:text-4xl">
                {activeCategoryObj.slug === 'all'
                  ? 'Tất cả sản phẩm'
                  : activeCategoryObj.name}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#6E6E6C]">
                Tuyển chọn xe đạp địa hình, bộ truyền động và phụ kiện touring chính hãng với độ hoàn
                thiện tinh xảo.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-6xl text-black/[0.045] lg:block lg:text-[86px]"
            >
              {activeCategoryObj.en}
            </span>
          </div>

          {/* Quick Category Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filters.category === cat.slug
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, category: cat.slug, page: 1 }))}
                  className={`border px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                    active
                      ? 'border-[#2B2B2B] bg-[#2B2B2B] text-white'
                      : 'border-neutral-300 bg-white/80 text-[#555555] hover:border-[var(--color-bronze)] hover:text-[#2B2B2B]'
                  }`}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Catalog Layout */}
      <div className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar Filter */}
          <div className="hidden lg:col-span-3 lg:block">
            <ProductFilter filters={filters} onChange={setFilters} onReset={handleReset} />
          </div>

          {/* Product Grid Column */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-neutral-200/80 bg-white px-5 py-3.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 border border-neutral-300 px-3 py-1.5 text-xs font-medium text-[#2B2B2B] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Bộ lọc
                </button>
                <p className="text-xs text-neutral-500">
                  Hiển thị <strong className="text-[#2B2B2B]">{filteredProducts.length}</strong> sản
                  phẩm
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="catalog-sort"
                  className="text-[11px] uppercase tracking-[0.14em] text-neutral-500"
                >
                  Sắp xếp
                </label>
                <select
                  id="catalog-sort"
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}
                  className="border border-neutral-300 bg-[#FAF9F7] px-3 py-1.5 text-xs font-medium text-[#2B2B2B] focus:border-[var(--color-bronze)] focus:outline-none"
                >
                  <option value="featured">Nổi bật nhất</option>
                  <option value="price-asc">Giá: Thấp đến cao</option>
                  <option value="price-desc">Giá: Cao đến thấp</option>
                  <option value="rating">Đánh giá cao nhất</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {(filters.search ||
              filters.brands.length > 0 ||
              filters.priceRange !== 'all' ||
              filters.onSaleOnly) && (
              <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
                {filters.search && (
                  <span className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-3 py-1">
                    Từ khóa: &ldquo;{filters.search}&rdquo;
                    <button
                      type="button"
                      onClick={() => setFilters({ ...filters, search: '', page: 1 })}
                      aria-label="Xóa từ khóa"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {filters.brands.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-3 py-1 uppercase"
                  >
                    {b}
                    <button
                      type="button"
                      onClick={() =>
                        setFilters({
                          ...filters,
                          brands: filters.brands.filter((item) => item !== b),
                          page: 1,
                        })
                      }
                      aria-label={`Bỏ lọc ${b}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {filters.onSaleOnly && (
                  <span className="inline-flex items-center gap-1.5 border border-[var(--color-bronze)] bg-[#FAF7F3] px-3 py-1 text-[var(--color-bronze-dark)]">
                    Đang ưu đãi
                    <button
                      type="button"
                      onClick={() => setFilters({ ...filters, onSaleOnly: false, page: 1 })}
                      aria-label="Bỏ lọc ưu đãi"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="ml-1 text-xs font-medium text-[var(--color-bronze)] underline-offset-4 hover:underline"
                >
                  Xóa tất cả
                </button>
              </div>
            )}

            {/* Grid */}
            {pagedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {pagedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="border border-neutral-200 bg-white px-6 py-16 text-center">
                <p className="font-display text-base font-medium text-[#2B2B2B]">
                  Không tìm thấy sản phẩm phù hợp
                </p>
                <p className="mt-2 text-xs text-neutral-500">
                  Hãy thử thay đổi bộ lọc thương hiệu, khoảng giá hoặc từ khóa tìm kiếm.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 bg-[var(--color-bronze)] px-6 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[var(--color-bronze-dark)]"
                >
                  Xem toàn bộ danh mục
                </button>
              </div>
            )}

            <Pagination
              page={filters.page}
              total={filteredProducts.length}
              limit={ITEMS_PER_PAGE}
              onPageChange={(p) => {
                setFilters({ ...filters, page: p })
                window.scrollTo({ top: 180, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/45 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc sản phẩm"
        >
          <div className="h-full w-full max-w-xs overflow-y-auto bg-white p-4">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 text-neutral-500 hover:text-[#2B2B2B]"
                aria-label="Đóng bộ lọc"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ProductFilter
              filters={filters}
              onChange={(next) => {
                setFilters(next)
              }}
              onReset={() => {
                handleReset()
                setMobileFilterOpen(false)
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
