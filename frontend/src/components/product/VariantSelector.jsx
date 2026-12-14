import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function VariantSelector({ variants = [], selectedId, onSelect }) {
  if (!variants.length) {
    return <p className="text-sm text-slate-500">Chưa có biến thể nào.</p>
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-slate-700">Chọn phiên bản (Màu / Size)</p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedId
          return (
            <button
              key={variant.id}
              type="button"
              disabled={variant.stock <= 0}
              onClick={() => onSelect?.(variant)}
              className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              <div className="font-semibold">
                {variant.color} — {variant.size}
              </div>
              <div className="text-slate-500">{formatCurrency(getEffectivePrice(variant))}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
