import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function VariantSelector({ variants = [], selectedId, onSelect }) {
  if (!variants.length) {
    return <p className="text-xs text-neutral-500">Chưa có phiên bản khả dụng.</p>
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-neutral-500">Chọn phiên bản (Màu / Kích cỡ)</p>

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
              className={`vz-btn-asym flex items-start justify-between gap-3 px-4 py-3 text-left transition ${
                isSelected
                  ? 'bg-[#CFE4D5]/75 text-[#111214] ring-1 ring-[#111214]'
                  : 'bg-white/80 text-[#374151] hover:bg-white'
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 border border-black/20"
                  style={{ backgroundColor: variant.colorHex || '#111214' }}
                />
                <div>
                  <div className="text-xs font-semibold text-[#111214]">{variant.color}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">{variant.size}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xs font-semibold text-[#111214]">
                  {formatCurrency(getEffectivePrice(variant))}
                </div>
                <div className="mt-0.5 text-[10px] text-neutral-500">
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
