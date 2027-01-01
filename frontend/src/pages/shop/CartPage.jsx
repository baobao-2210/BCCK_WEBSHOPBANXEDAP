import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const FREE_SHIPPING_THRESHOLD = 5000000
const SHIPPING_FEE = 50000

export default function CartPage() {
  const token = useAuthStore((s) => s.token)
  const {
    items,
    totalQuantity,
    subtotal,
    promoCode,
    discountRate,
    syncFromApi,
    updateQuantity,
    removeItem,
    applyPromoCode,
    clearPromo,
    restoreDemoCart,
  } = useCartStore()
  const showToast = useMockStore((s) => s.showToast)

  useEffect(() => {
    if (token && !token.startsWith('mock-jwt-')) {
      syncFromApi()
    }
  }, [token, syncFromApi])

  const [promoInput, setPromoInput] = useState(promoCode || '')
  const [promoFeedback, setPromoFeedback] = useState(null)

  const discountAmount = Math.round(subtotal * discountRate)
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee)
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  const handlePromoSubmit = (e) => {
    e.preventDefault()
    if (!promoInput.trim()) return
    const result = applyPromoCode(promoInput)
    setPromoFeedback(result)
    if (result.ok) showToast(result.message)
  }

  return (
    <div className="pb-24">
      <section className="px-5 pt-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px] py-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#111214]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#111214]">Giỏ hàng</span>
          </nav>

          <div className="mt-4 flex items-end justify-between">
            <h1 className="font-display text-3xl font-medium tracking-tight text-[#111214]">
              Giỏ hàng của bạn{' '}
              <span className="font-normal text-neutral-400">({totalQuantity})</span>
            </h1>
            <span className="rounded-md bg-[#D9F95F] px-3.5 py-1 text-xs font-semibold text-[#111214]">
              Bước 01 / 03
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-8 lg:px-10">
        {items.length === 0 ? (
          <div className="glass-panel rounded-2xl px-6 py-20 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#111214] text-[#D9F95F]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <h2 className="font-display mt-5 text-xl font-medium text-[#111214]">
              Giỏ hàng đang trống
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Khám phá các mẫu xe đạp địa hình và phụ kiện trong bộ sưu tập 2026.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/products"
                className="bg-[#111214] px-7 py-3.5 text-xs font-medium text-white transition hover:bg-[#1f2937]"
              >
                Khám phá danh mục
              </Link>
              <button
                type="button"
                onClick={() => {
                  restoreDemoCart()
                  showToast('Đã khôi phục giỏ hàng mẫu (2 sản phẩm)')
                }}
                className="inline-flex items-center gap-1.5 border border-black/10 bg-white px-5 py-3.5 text-xs font-medium text-[#111214]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nạp giỏ hàng mẫu
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {/* Mint-Sage Frosted Glass Shipping Bar */}
              <div className="glass-sage vz-card-asym-alt p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-medium text-[#111214]">
                    <Truck className="h-4 w-4 text-[#111214]" />
                    {remainingForFreeShip === 0 ? (
                      <span>Đơn hàng của bạn được miễn phí vận chuyển toàn quốc.</span>
                    ) : (
                      <span>
                        Mua thêm <strong>{formatCurrency(remainingForFreeShip)}</strong> để được miễn
                        phí vận chuyển.
                      </span>
                    )}
                  </div>
                  <span className="bg-white/85 px-2 py-0.5 text-[11px] font-semibold text-[#111214]">
                    {progressPct}%
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden bg-white/60">
                  <div
                    className="h-full bg-[#111214] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="glass-panel vz-card-asym divide-y divide-black/[0.05] overflow-hidden">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <Link
                      to={`/products/${item.slug}`}
                      className="flex h-28 w-full shrink-0 items-center justify-center bg-white/75 p-4 sm:w-36"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`h-full w-full object-contain ${
                          item.blendMultiply ? 'mix-blend-multiply' : ''
                        }`}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="space-y-1">
                        <p className="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
                          {item.brand}
                        </p>
                        <Link
                          to={`/products/${item.slug}`}
                          className="font-display block text-sm font-medium text-[#111214] transition hover:opacity-75"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-neutral-500">
                          {item.color} · {item.size}
                        </p>
                        <div className="flex items-baseline gap-2 pt-1">
                          <span className="font-display text-sm font-semibold text-[#111214]">
                            {formatCurrency(item.unit_price)}
                          </span>
                          {item.original_price > item.unit_price && (
                            <span className="text-xs text-neutral-400 line-through">
                              {formatCurrency(item.original_price)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                        <div className="flex h-10 items-center border border-black/10 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-full w-9 items-center justify-center text-[#111214] transition hover:bg-neutral-100"
                            aria-label={`Giảm số lượng ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center font-display text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-full w-9 items-center justify-center text-[#111214] transition hover:bg-neutral-100"
                            aria-label={`Tăng số lượng ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-display text-sm font-semibold text-[#111214]">
                            {formatCurrency(item.unit_price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              removeItem(item.id)
                              showToast(`Đã xóa "${item.name}" khỏi giỏ hàng`, 'info')
                            }}
                            className="p-1.5 text-neutral-400 transition hover:text-rose-600"
                            aria-label={`Xóa ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 transition hover:text-[#111214]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="glass-panel vz-card-asym-alt sticky top-24 space-y-6 p-6">
                <h2 className="font-display text-sm font-medium text-[#111214]">
                  Tóm tắt đơn hàng
                </h2>

                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <label
                    htmlFor="promo-code-input"
                    className="flex items-center gap-1.5 text-xs text-neutral-600"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#111214]" />
                    Mã ưu đãi (Thử: <code className="font-semibold text-[#111214]">VELO10</code>)
                  </label>
                  <div className="flex">
                    <input
                      id="promo-code-input"
                      type="text"
                      name="promo"
                      spellCheck="false"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Nhập mã giảm giá"
                      className="flex-1 border border-r-0 border-black/10 bg-white/90 px-3 py-2 text-xs uppercase tracking-wider focus:border-[#111214] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#111214] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#1f2937]"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoCode && (
                    <div className="flex items-center justify-between bg-[#D9F95F] px-3 py-2 text-xs text-[#111214]">
                      <span>
                        Đang áp dụng <strong>{promoCode}</strong> (-{Math.round(discountRate * 100)}%)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearPromo()
                          setPromoInput('')
                          setPromoFeedback(null)
                        }}
                        className="font-semibold underline"
                      >
                        Gỡ bỏ
                      </button>
                    </div>
                  )}
                  {promoFeedback && !promoFeedback.ok && (
                    <p role="alert" className="text-xs text-rose-600">
                      {promoFeedback.message}
                    </p>
                  )}
                </form>

                <dl className="space-y-3 border-t border-black/[0.06] pt-5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <dt>Tạm tính ({totalQuantity} sản phẩm)</dt>
                    <dd className="font-medium text-[#111214]">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <dt>Giảm giá ({promoCode})</dt>
                      <dd className="font-medium">-{formatCurrency(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <dt>Phí vận chuyển</dt>
                    <dd className="font-medium text-[#111214]">
                      {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-black/[0.06] pt-4">
                    <dt className="text-xs font-medium text-neutral-500">Tổng cộng</dt>
                    <dd className="font-display text-2xl font-semibold text-[#111214]">
                      {formatCurrency(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="vz-cta-asym vz-btn-lime-shadow flex w-full items-center justify-center gap-2 bg-[#111214] py-4 text-center font-display text-xs font-medium text-white"
                >
                  <span>Tiến hành thanh toán</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500">
                  <ShieldCheck className="h-4 w-4 text-[#111214]" />
                  <span>Thanh toán bảo mật · Hỗ trợ Stripe &amp; COD</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
