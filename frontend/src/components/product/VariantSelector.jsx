import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function VariantSelector({ variants = [], selectedId, onSelect }) {
  if (!variants.length) {
    return <p className="text-xs text-neutral-500">Chưa có phiên bản khả dụng.</p>
  }

  return (
    <div className="space-y-3">
      <p className="font-display text-xs font-semibold text-[#4B5563]">
        Chọn phiên bản (Màu sắc / Kích cỡ)
      </p>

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
              className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                isSelected
                  ? 'border-[#111214] bg-[#EEF7F1] text-[#111214] ring-1 ring-[#111214]'
                  : 'border-black/[0.08] bg-white text-[#4B5563] hover:border-[#16A34A]'
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full border border-black/20"
                  style={{ backgroundColor: variant.colorHex || '#111214' }}
                />
                <div>
                  <div className="text-xs font-semibold text-[#111214]">{variant.color}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">{variant.size}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xs font-bold text-[#111214]">
                  {formatCurrency(getEffectivePrice(variant))}
                </div>
                <div className={`mt-0.5 text-[10px] font-medium ${outOfStock ? 'text-rose-500' : 'text-[#15803D]'}`}>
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
