import { RotateCcw, Search } from 'lucide-react'
import { BRANDS, CATEGORIES } from '@/data/mockData'

const PRICE_RANGES = [
  { id: 'all', label: 'Tất cả mức giá' },
  { id: 'under-1m', label: 'Dưới 1.000.000đ' },
  { id: '1m-5m', label: '1.000.000đ – 5.000.000đ' },
  { id: 'over-5m', label: 'Trên 5.000.000đ' },
]

export default function ProductFilter({ filters = {}, onChange, onReset }) {
  const selectedBrands = filters.brands || []

  const toggleBrand = (brandId) => {
    const next = selectedBrands.includes(brandId)
      ? selectedBrands.filter((b) => b !== brandId)
      : [...selectedBrands, brandId]
    onChange?.({ ...filters, brands: next, page: 1 })
  }

  return (
    <aside className="space-y-7 border border-neutral-200/80 bg-white p-6">
      <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
        <h2 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#2B2B2B]">
          Bộ lọc
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400 transition hover:text-[var(--color-bronze)]"
        >
          <RotateCcw className="h-3 w-3" />
          Đặt lại
        </button>
      </div>

      {/* Search */}
      <search>
        <label
          htmlFor="catalog-search-input"
          className="block font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500"
        >
          Tìm kiếm
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            id="catalog-search-input"
            type="search"
            name="search"
            spellCheck="false"
            enterKeyHint="search"
            value={filters.search || ''}
            onChange={(e) => onChange?.({ ...filters, search: e.target.value, page: 1 })}
            placeholder="Tên xe, phụ kiện..."
            className="w-full border border-neutral-300 bg-[#FAF9F7] py-2.5 pl-9 pr-3 text-xs text-[#2B2B2B] placeholder:text-neutral-400 focus:border-[var(--color-bronze)] focus:bg-white focus:outline-none"
          />
        </div>
      </search>

      {/* Categories */}
      <fieldset className="space-y-2.5 border-t border-neutral-100 pt-5">
        <legend className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Danh mục
        </legend>
        <div className="space-y-1.5 pt-1">
          {CATEGORIES.map((cat) => {
            const active = (filters.category || 'all') === cat.slug
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChange?.({ ...filters, category: cat.slug, page: 1 })}
                className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs transition ${
                  active
                    ? 'bg-[#2B2B2B] font-medium text-white'
                    : 'text-[#555555] hover:bg-[#F5F5F3] hover:text-[#2B2B2B]'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] tracking-[0.16em] ${active ? 'text-[#C8B29B]' : 'text-neutral-400'}`}>
                  {cat.en}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* Brands */}
      <fieldset className="space-y-2.5 border-t border-neutral-100 pt-5">
        <legend className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Thương hiệu
        </legend>
        <div className="space-y-2 pt-1">
          {BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand.id)
            return (
              <label
                key={brand.id}
                className="flex cursor-pointer items-center gap-2.5 text-xs text-[#444444] transition hover:text-[#1F1F1F]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand.id)}
                  className="h-4 w-4 accent-[var(--color-bronze)]"
                />
                <span className="font-display text-[11px] font-medium tracking-[0.12em]">
                  {brand.name}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Price Range */}
      <fieldset className="space-y-2.5 border-t border-neutral-100 pt-5">
        <legend className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Khoảng giá
        </legend>
        <div className="space-y-2 pt-1">
          {PRICE_RANGES.map((range) => {
            const checked = (filters.priceRange || 'all') === range.id
            return (
              <label
                key={range.id}
                className="flex cursor-pointer items-center gap-2.5 text-xs text-[#444444] transition hover:text-[#1F1F1F]"
              >
                <input
                  type="radio"
                  name="priceRange"
                  checked={checked}
                  onChange={() => onChange?.({ ...filters, priceRange: range.id, page: 1 })}
                  className="h-4 w-4 accent-[var(--color-bronze)]"
                />
                <span>{range.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Only discounted toggle */}
      <div className="border-t border-neutral-100 pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#2B2B2B]">
          <input
            type="checkbox"
            checked={Boolean(filters.onSaleOnly)}
            onChange={(e) => onChange?.({ ...filters, onSaleOnly: e.target.checked, page: 1 })}
            className="h-4 w-4 accent-[var(--color-bronze)]"
          />
          <span>Chỉ hiện sản phẩm đang ưu đãi</span>
        </label>
      </div>
    </aside>
  )
}
