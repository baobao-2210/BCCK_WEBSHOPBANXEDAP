import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Pagination from '@/components/common/Pagination'
import ProductCard from '@/components/product/ProductCard'
import ProductFilter from '@/components/product/ProductFilter'
import { useMockStore } from '@/store/useMockStore'
import { getEffectivePrice } from '@/utils/format'

const ITEMS_PER_PAGE = 6

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const products = useMockStore((s) => s.products)
  const categories = useMockStore((s) => s.categories)
  const fetchProductsFromApi = useMockStore((s) => s.fetchProductsFromApi)

  useEffect(() => {
    fetchProductsFromApi()
  }, [fetchProductsFromApi])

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
      if (product.is_active === false) return false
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

  const activeCategoryObj =
    categories.find((c) => c.slug === filters.category) ||
    categories[0] || { slug: 'all', name: 'Tất cả sản phẩm' }

  return (
    <div className="pb-20">
      {/* Frameless Open Catalog Header */}
      <section className="px-5 pt-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px] py-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#111214]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#111214]">Danh mục sản phẩm</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-3xl font-medium tracking-tight text-[#111214] sm:text-4xl">
                {activeCategoryObj.slug === 'all' ? 'Tất cả sản phẩm' : activeCategoryObj.name}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#6B7280]">
                Xe đạp địa hình, bộ truyền động và phụ kiện touring chính hãng từ Velozone.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = filters.category === cat.slug
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, category: cat.slug, page: 1 }))}
                    className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-[#111214] text-white'
                        : 'glass-panel text-[#374151] hover:bg-white hover:text-[#111214]'
                    }`}
                  >
                    {cat.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Layout */}
      <div className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <ProductFilter filters={filters} onChange={setFilters} onReset={handleReset} />
          </div>

          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="glass-panel mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-3.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#111214] lg:hidden"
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
                <label htmlFor="catalog-sort" className="text-xs text-neutral-500">
                  Sắp xếp
                </label>
                <select
                  id="catalog-sort"
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}
                  className="border border-black/[0.08] bg-white/90 px-3 py-1.5 text-xs font-medium text-[#111214] focus:border-[#111214] focus:outline-none"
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
                  <span className="inline-flex items-center gap-1.5 border border-white/90 bg-white/85 px-3 py-1">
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
                    className="inline-flex items-center gap-1.5 border border-white/90 bg-white/85 px-3 py-1 font-medium uppercase"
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
                  <span className="inline-flex items-center gap-1.5 bg-[#D9F95F] px-3 py-1 font-semibold text-[#111214]">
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
                  className="ml-1 text-xs font-medium text-[#111214] underline"
                >
                  Xóa tất cả
                </button>
              </div>
            )}

            {pagedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {pagedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl px-6 py-16 text-center">
                <p className="font-display text-base font-medium text-[#111214]">
                  Không tìm thấy sản phẩm phù hợp
                </p>
                <p className="mt-2 text-xs text-neutral-500">
                  Hãy thử thay đổi bộ lọc thương hiệu, khoảng giá hoặc từ khóa tìm kiếm.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 bg-[#111214] px-6 py-2.5 text-xs font-medium text-white"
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
                window.scrollTo({ top: 140, behavior: 'smooth' })
              }}
            />
          </div>
        </div>
      </div>

      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/30 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc sản phẩm"
        >
          <div className="h-full w-full max-w-xs overflow-y-auto bg-[#F4F6F9] p-4">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 text-neutral-500 hover:text-[#111214]"
                aria-label="Đóng bộ lọc"
              >
                <X className="h-5 w-5" />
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
