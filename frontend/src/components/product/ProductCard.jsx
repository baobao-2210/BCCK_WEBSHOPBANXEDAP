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
    <article className="vz-card group flex flex-col overflow-hidden p-3 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(17,18,20,0.07)]">
      <Link
        to={`/products/${product?.slug || ''}`}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F5F7F6] p-5"
      >
        {product?.badge && (
          <span
            className={`absolute left-3.5 top-3.5 z-10 rounded-full px-3 py-1 font-display text-[10px] font-bold tracking-wide ${
              product.badge.startsWith('-')
                ? 'bg-[#D9F95F] text-[#111214]'
                : 'bg-white text-[#111214] shadow-2xs ring-1 ring-black/[0.05]'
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

        <button
          type="button"
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-[#111214] px-3.5 py-2 text-[11px] font-semibold text-white opacity-95 shadow-md transition hover:bg-[var(--color-accent)] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
          aria-label={`Thêm nhanh ${product.name} vào giỏ`}
        >
          <Plus className="h-3.5 w-3.5 text-[#D9F95F]" />
          <span>Thêm giỏ</span>
        </button>
      </Link>

      <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {product?.brand?.name || 'VELOZONE'}
            </p>
            {product?.rating && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-medium text-[#111214]">
                <Star className="h-3 w-3 fill-[#16A34A] text-[#16A34A]" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>

          <Link to={`/products/${product?.slug || ''}`} className="mt-1.5 block">
            <h3 className="font-display line-clamp-2 text-sm font-semibold text-[#111214] transition group-hover:text-[var(--color-accent)]">
              {product?.name || 'Sản phẩm xe đạp'}
            </h3>
          </Link>

          {product?.subtitle && (
            <p className="mt-1 line-clamp-1 text-xs text-neutral-500">{product.subtitle}</p>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-black/[0.05] pt-3.5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-base font-bold text-[#111214]">
              {formatCurrency(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-neutral-400 line-through">
                {formatCurrency(originalPrice)}
              </span>
            )}
          </div>

          {product?.variants?.length > 0 && (
            <div className="flex items-center gap-1.5" aria-label="Phiên bản màu sắc">
              {[...new Map(product.variants.map((v) => [v.colorHex, v])).values()].map((v) => (
                <span
                  key={v.id}
                  title={v.color}
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: v.colorHex || '#111214' }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
