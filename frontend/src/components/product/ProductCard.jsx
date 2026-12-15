import { Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem)
  const showToast = useMockStore((s) => s.showToast)

  const defaultVariant = product?.variants?.[0]
  const effectivePrice = getEffectivePrice(defaultVariant)
  const originalPrice = Number(defaultVariant?.price || 0)
  const hasDiscount = originalPrice > 0 && effectivePrice < originalPrice

  const primaryImageObj =
    product?.images?.find((img) => img.is_primary) || product?.images?.[0]
  const primaryImage = primaryImageObj?.image_url

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!defaultVariant) return
    addItem(product, defaultVariant, 1)
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`)
  }

  return (
    <article className="group flex flex-col border border-neutral-200/80 bg-white transition duration-300 hover:border-neutral-300 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)]">
      <Link
        to={`/products/${product?.slug || ''}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F5F5F3] p-6"
      >
        {/* Top-left refined badge */}
        {product?.badge && (
          <span
            className={`absolute left-4 top-4 z-10 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] ${
              product.badge.startsWith('-')
                ? 'bg-[var(--color-bronze)] text-white'
                : 'bg-white/95 text-[#2B2B2B] shadow-xs'
            }`}
          >
            {product.badge}
          </span>
        )}

        {primaryImage ? (
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-contain transition duration-500 group-hover:scale-105 ${
              primaryImageObj?.blendMultiply ? 'mix-blend-multiply' : ''
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-neutral-400">
            Chưa có ảnh
          </div>
        )}

        {/* Quick add button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 bg-[#2B2B2B] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white opacity-95 shadow-md transition hover:bg-[var(--color-bronze)] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
          aria-label={`Thêm nhanh ${product.name} vào giỏ`}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Thêm giỏ</span>
        </button>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-bronze)]">
              {product?.brand?.name || 'VELOZONE'}
            </p>
            {product?.rating && (
              <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500">
                <Star className="h-3 w-3 fill-[var(--color-bronze)] text-[var(--color-bronze)]" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>

          <Link to={`/products/${product?.slug || ''}`} className="mt-1.5 block">
            <h3 className="font-display line-clamp-2 text-sm font-semibold text-[#2B2B2B] transition group-hover:text-[var(--color-bronze)]">
              {product?.name || 'Sản phẩm xe đạp'}
            </h3>
          </Link>

          {product?.subtitle && (
            <p className="mt-1 line-clamp-1 text-xs text-neutral-500">{product.subtitle}</p>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-neutral-100 pt-3.5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-base font-bold text-[#2B2B2B]">
              {formatCurrency(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-neutral-400 line-through">
                {formatCurrency(originalPrice)}
              </span>
            )}
          </div>

          {/* Subtle color swatch dots */}
          {product?.variants?.length > 0 && (
            <div className="flex items-center gap-1.5" aria-label="Phiên bản màu sắc">
              {[...new Map(product.variants.map((v) => [v.colorHex, v])).values()].map((v) => (
                <span
                  key={v.id}
                  title={v.color}
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: v.colorHex || '#2B2B2B' }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
