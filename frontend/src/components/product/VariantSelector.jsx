import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function VariantSelector({ variants = [], selectedId, onSelect }) {
  if (!variants.length) {
    return <p className="text-xs text-neutral-500">Chưa có phiên bản khả dụng.</p>
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#555555]">
          Chọn phiên bản (Màu / Kích cỡ)
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedId
          const outOfStock = (variant.stock ?? 0) <= 0
          return (
            <button
              key={variant.id}
              type="button"
              disabled={outOfStock}
              onClick={() => onSelect?.(variant)}
              aria-pressed={isSelected}
              className={`flex items-start justify-between gap-3 border px-4 py-3 text-left transition ${
                isSelected
                  ? 'border-[var(--color-bronze)] bg-[#FAF7F3] text-[#2B2B2B]'
                  : 'border-neutral-200 bg-white text-[#444444] hover:border-neutral-400'
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full border border-black/20"
                  style={{ backgroundColor: variant.colorHex || '#2B2B2B' }}
                />
                <div>
                  <div className="text-xs font-semibold text-[#2B2B2B]">{variant.color}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">{variant.size}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xs font-bold text-[#2B2B2B]">
                  {formatCurrency(getEffectivePrice(variant))}
                </div>
                <div className="mt-0.5 text-[10px] text-neutral-400">
                  {outOfStock ? 'Hết hàng' : `Còn ${variant.stock}`}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
