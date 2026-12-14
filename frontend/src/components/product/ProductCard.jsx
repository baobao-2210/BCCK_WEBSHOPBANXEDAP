import { Link } from 'react-router-dom'
import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function ProductCard({ product }) {
  const defaultVariant = product?.variants?.[0]
  const price = getEffectivePrice(defaultVariant)
  const primaryImage =
    product?.images?.find((img) => img.is_primary)?.image_url ||
    product?.images?.[0]?.image_url

  return (
    <Link
      to={`/products/${product?.slug || ''}`}
      className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-md"
    >
      <div className="aspect-[4/3] w-full bg-slate-100">
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={product.name}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Chưa có ảnh
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
          {product?.brand?.name || 'BikeShop'}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-slate-900">
          {product?.name || 'Sản phẩm xe đạp'}
        </h3>
        <p className="mt-2 text-base font-bold text-slate-900">{formatCurrency(price)}</p>
      </div>
    </Link>
  )
}
