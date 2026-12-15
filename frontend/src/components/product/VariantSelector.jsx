import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function VariantSelector({ variants = [], selectedId, onSelect }) {
  if (!variants.length) {
    return <p className="text-xs text-neutral-500">Chưa có phiên bản khả dụng.</p>
  }

  return (
    <div className="space-y-3">
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
        Chọn phiên bản (Màu / Kích cỡ)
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
              className={`flex items-start justify-between gap-3 border px-4 py-3 text-left transition ${
                isSelected
                  ? 'border-[#0A3D2E] border-l-4 bg-[#F2F7F4] text-[#111214]'
                  : 'border-neutral-200 bg-white text-[#4B5563] hover:border-[#059669]'
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 border border-black/25"
                  style={{ backgroundColor: variant.colorHex || '#111214' }}
                />
                <div>
                  <div className="text-xs font-bold text-[#111214]">{variant.color}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">{variant.size}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xs font-bold text-[#111214]">
                  {formatCurrency(getEffectivePrice(variant))}
                </div>
                <div className={`mt-0.5 text-[10px] font-semibold ${outOfStock ? 'text-rose-500' : 'text-[#059669]'}`}>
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
