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
    <div className="bg-[#F5F6F8] pb-20">
      {/* Modern Floating Header Banner */}
      <section className="px-4 pt-5 sm:px-6 lg:px-8">
        <div className="hero-studio-bg mx-auto max-w-[1280px] rounded-[28px] border border-black/[0.06] px-6 py-10 shadow-2xs sm:px-10 lg:px-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#111214]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#111214]">Danh mục sản phẩm</span>
          </nav>

          <div className="relative mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="relative z-10">
              <span className="inline-block rounded-full bg-[#D9F95F] px-3 py-0.5 font-display text-[11px] font-bold text-[#111214]">
                Velozone Collection 2026
              </span>
              <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#111214] sm:text-4xl">
                {activeCategoryObj.slug === 'all' ? 'Tất cả sản phẩm' : activeCategoryObj.name}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#6B7280]">
                Tuyển chọn xe đạp địa hình, bộ truyền động và phụ kiện touring chính hãng với thiết kế
                tối giản hiện đại.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-6xl text-black/[0.04] lg:block lg:text-[82px]"
            >
              {activeCategoryObj.en}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filters.category === cat.slug
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, category: cat.slug, page: 1 }))}
                  className={`rounded-full px-5 py-2 font-display text-xs font-semibold transition ${
                    active
                      ? 'bg-[#111214] text-white shadow-xs'
                      : 'bg-white text-[#4B5563] ring-1 ring-black/[0.06] hover:bg-[#EEF7F1] hover:text-[#15803D]'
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
      <div className="mx-auto max-w-[1280px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-7 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <ProductFilter filters={filters} onChange={setFilters} onReset={handleReset} />
          </div>

          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="vz-card mb-6 flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F4F6] px-3.5 py-2 text-xs font-semibold text-[#111214] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Bộ lọc
                </button>
                <p className="text-xs text-neutral-500">
                  Hiển thị <strong className="text-[#111214]">{filteredProducts.length}</strong> sản
                  phẩm
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="catalog-sort" className="text-xs font-medium text-neutral-500">
                  Sắp xếp
                </label>
                <select
                  id="catalog-sort"
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}
                  className="rounded-full border border-black/[0.08] bg-[#F5F6F8] px-4 py-2 text-xs font-semibold text-[#111214] focus:border-[#16A34A] focus:bg-white focus:outline-none"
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
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-medium ring-1 ring-black/[0.06]">
                    Từ khóa: &ldquo;{filters.search}&rdquo;
                    <button
                      type="button"
                      onClick={() => setFilters({ ...filters, search: '', page: 1 })}
                      aria-label="Xóa từ khóa"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
                {filters.brands.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-semibold uppercase ring-1 ring-black/[0.06]"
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
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
                {filters.onSaleOnly && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F95F] px-3.5 py-1.5 font-semibold text-[#111214]">
                    Đang ưu đãi
                    <button
                      type="button"
                      onClick={() => setFilters({ ...filters, onSaleOnly: false, page: 1 })}
                      aria-label="Bỏ lọc ưu đãi"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="ml-1 text-xs font-semibold text-[#16A34A] hover:underline"
                >
                  Xóa tất cả
                </button>
              </div>
            )}

            {/* Grid */}
            {pagedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {pagedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="vz-card px-6 py-16 text-center">
                <p className="font-display text-base font-semibold text-[#111214]">
                  Không tìm thấy sản phẩm phù hợp
                </p>
                <p className="mt-2 text-xs text-neutral-500">
                  Hãy thử thay đổi bộ lọc thương hiệu, khoảng giá hoặc từ khóa tìm kiếm.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-full bg-[#111214] px-6 py-3 font-display text-xs font-semibold text-white transition hover:bg-[var(--color-accent)]"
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
                window.scrollTo({ top: 160, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/40 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc sản phẩm"
        >
          <div className="h-full w-full max-w-xs overflow-y-auto bg-[#F5F6F8] p-4">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111214] shadow-xs"
                aria-label="Đóng bộ lọc"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ProductFilter
              filters={filters}
              onChange={(next) => setFilters(next)}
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
