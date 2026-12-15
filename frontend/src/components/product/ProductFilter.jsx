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
    <aside className="vz-card space-y-6 p-6">
      <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
        <h2 className="font-display text-sm font-semibold text-[#111214]">Bộ lọc</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-3 py-1 text-[11px] font-medium text-neutral-600 transition hover:bg-[#111214] hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          Đặt lại
        </button>
      </div>

      {/* Search */}
      <search>
        <label htmlFor="catalog-search-input" className="block text-xs font-semibold text-neutral-500">
          Tìm kiếm
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            id="catalog-search-input"
            type="search"
            name="search"
            spellCheck="false"
            enterKeyHint="search"
            value={filters.search || ''}
            onChange={(e) => onChange?.({ ...filters, search: e.target.value, page: 1 })}
            placeholder="Tên xe, phụ kiện..."
            className="w-full rounded-full border border-transparent bg-[#F3F4F6] py-2.5 pl-9 pr-3.5 text-xs text-[#111214] placeholder:text-neutral-400 focus:border-[#16A34A] focus:bg-white focus:outline-none"
          />
        </div>
      </search>

      {/* Categories */}
      <fieldset className="space-y-2 border-t border-black/[0.06] pt-5">
        <legend className="text-xs font-semibold text-neutral-500">Danh mục</legend>
        <div className="space-y-1.5 pt-1">
          {CATEGORIES.map((cat) => {
            const active = (filters.category || 'all') === cat.slug
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChange?.({ ...filters, category: cat.slug, page: 1 })}
                className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 text-left text-xs font-medium transition ${
                  active
                    ? 'bg-[#111214] text-white'
                    : 'bg-[#F5F6F8] text-[#4B5563] hover:bg-[#EEF7F1] hover:text-[#15803D]'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] tracking-wider ${active ? 'text-[#D9F95F]' : 'text-neutral-400'}`}>
                  {cat.en}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* Brands */}
      <fieldset className="space-y-2 border-t border-black/[0.06] pt-5">
        <legend className="text-xs font-semibold text-neutral-500">Thương hiệu</legend>
        <div className="space-y-2 pt-1">
          {BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand.id)
            return (
              <label
                key={brand.id}
                className="flex cursor-pointer items-center gap-2.5 text-xs text-[#374151] transition hover:text-[#111214]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand.id)}
                  className="h-4 w-4 rounded accent-[#16A34A]"
                />
                <span className="font-display text-[11px] font-semibold tracking-wider">
                  {brand.name}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Price Range */}
      <fieldset className="space-y-2 border-t border-black/[0.06] pt-5">
        <legend className="text-xs font-semibold text-neutral-500">Khoảng giá</legend>
        <div className="space-y-2 pt-1">
          {PRICE_RANGES.map((range) => {
            const checked = (filters.priceRange || 'all') === range.id
            return (
              <label
                key={range.id}
                className="flex cursor-pointer items-center gap-2.5 text-xs text-[#374151] transition hover:text-[#111214]"
              >
                <input
                  type="radio"
                  name="priceRange"
                  checked={checked}
                  onChange={() => onChange?.({ ...filters, priceRange: range.id, page: 1 })}
                  className="h-4 w-4 accent-[#16A34A]"
                />
                <span>{range.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* Discounted toggle */}
      <div className="border-t border-black/[0.06] pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#EEF7F1] px-3.5 py-2.5 text-xs font-semibold text-[#15803D]">
          <input
            type="checkbox"
            checked={Boolean(filters.onSaleOnly)}
            onChange={(e) => onChange?.({ ...filters, onSaleOnly: e.target.checked, page: 1 })}
            className="h-4 w-4 accent-[#16A34A]"
          />
          <span>Chỉ hiện sản phẩm ưu đãi</span>
        </label>
      </div>
    </aside>
  )
}
