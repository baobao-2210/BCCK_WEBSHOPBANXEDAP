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
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const FREE_SHIPPING_THRESHOLD = 5000000
const SHIPPING_FEE = 150000

export default function CartPage() {
  const {
    items,
    totalQuantity,
    subtotal,
    promoCode,
    discountRate,
    updateQuantity,
    removeItem,
    applyPromoCode,
    clearPromo,
    restoreDemoCart,
  } = useCartStore()
  const showToast = useMockStore((s) => s.showToast)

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
    <div className="bg-[#F5F6F8] pb-24">
      {/* Header Banner */}
      <section className="px-4 pt-5 sm:px-6 lg:px-8">
        <div className="hero-studio-bg mx-auto max-w-[1280px] rounded-[28px] border border-black/[0.06] px-6 py-9 sm:px-10 lg:px-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#111214]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#111214]">Giỏ hàng</span>
          </nav>

          <div className="relative mt-4 flex items-end justify-between">
            <div className="relative z-10">
              <span className="inline-block rounded-full bg-[#D9F95F] px-3 py-0.5 font-display text-[11px] font-bold text-[#111214]">
                Bước 01 / 03
              </span>
              <h1 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#111214]">
                Giỏ hàng của bạn{' '}
                <span className="font-normal text-neutral-400">({totalQuantity})</span>
              </h1>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-6xl text-black/[0.04] md:block"
            >
              Your Bag
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 pt-8 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="vz-card px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF7F1] text-[#16A34A]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-5 text-xl font-semibold text-[#111214]">
              Giỏ hàng đang trống
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Khám phá các mẫu xe đạp địa hình và phụ kiện cao cấp trong bộ sưu tập 2026.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/products"
                className="rounded-full bg-[#111214] px-7 py-3.5 font-display text-xs font-semibold text-white transition hover:bg-[var(--color-accent)]"
              >
                Khám phá danh mục
              </Link>
              <button
                type="button"
                onClick={() => {
                  restoreDemoCart()
                  showToast('Đã khôi phục giỏ hàng mẫu (2 sản phẩm)')
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF7F1] px-5 py-3.5 font-display text-xs font-semibold text-[#15803D] transition hover:bg-[#D9F95F] hover:text-[#111214]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nạp giỏ hàng mẫu
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-7 lg:grid-cols-12">
            {/* Left: Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {/* Free shipping progress card */}
              <div className="rounded-3xl border border-[#C6DFCF] bg-[#DCECE2] p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#111214]">
                    <Truck className="h-4 w-4 text-[#15803D]" />
                    {remainingForFreeShip === 0 ? (
                      <span>Chúc mừng! Đơn hàng của bạn được miễn phí vận chuyển toàn quốc.</span>
                    ) : (
                      <span>
                        Mua thêm{' '}
                        <strong className="text-[#15803D]">
                          {formatCurrency(remainingForFreeShip)}
                        </strong>{' '}
                        để được miễn phí vận chuyển.
                      </span>
                    )}
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-display text-[11px] font-bold text-[#111214]">
                    {progressPct}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/70">
                  <div
                    className="h-full rounded-full bg-[#16A34A] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="vz-card divide-y divide-black/[0.05] overflow-hidden">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <Link
                      to={`/products/${item.slug}`}
                      className="flex h-28 w-full shrink-0 items-center justify-center rounded-2xl bg-[#F5F7F6] p-4 sm:w-36"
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
                        <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                          {item.brand}
                        </p>
                        <Link
                          to={`/products/${item.slug}`}
                          className="font-display block text-sm font-semibold text-[#111214] transition hover:text-[var(--color-accent)]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-neutral-500">
                          {item.color} · {item.size}
                        </p>
                        <div className="flex items-baseline gap-2 pt-1">
                          <span className="font-display text-sm font-bold text-[#111214]">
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
                        <div className="flex h-10 items-center rounded-full border border-black/10 bg-[#F5F6F8] px-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#111214] transition hover:bg-white"
                            aria-label={`Giảm số lượng ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center font-display text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#111214] transition hover:bg-white"
                            aria-label={`Tăng số lượng ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-display text-sm font-bold text-[#111214]">
                            {formatCurrency(item.unit_price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              removeItem(item.id)
                              showToast(`Đã xóa "${item.name}" khỏi giỏ hàng`, 'info')
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500 transition hover:bg-rose-50 hover:text-rose-600"
                            aria-label={`Xóa ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111214] ring-1 ring-black/[0.06] transition hover:bg-[#111214] hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="vz-card sticky top-24 space-y-6 p-6">
                <h2 className="font-display border-b border-black/[0.06] pb-4 text-sm font-semibold text-[#111214]">
                  Tóm tắt đơn hàng
                </h2>

                {/* Promo Code */}
                <form onSubmit={handlePromoSubmit} className="space-y-2.5">
                  <label
                    htmlFor="promo-code-input"
                    className="flex items-center gap-1.5 text-xs font-medium text-neutral-600"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#16A34A]" />
                    Mã ưu đãi (Thử: <code className="font-bold text-[#111214]">VELO10</code>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-code-input"
                      type="text"
                      name="promo"
                      spellCheck="false"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Nhập mã giảm giá"
                      className="flex-1 rounded-full border border-neutral-200 bg-[#F5F6F8] px-4 py-2 text-xs uppercase tracking-wider focus:border-[#16A34A] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-[#111214] px-4 py-2 font-display text-xs font-semibold text-white transition hover:bg-[var(--color-accent)]"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoCode && (
                    <div className="flex items-center justify-between rounded-2xl bg-[#EEF7F1] px-3.5 py-2 text-xs text-[#15803D]">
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

                {/* Price Breakdown */}
                <dl className="space-y-3 border-t border-black/[0.06] pt-5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <dt>Tạm tính ({totalQuantity} sản phẩm)</dt>
                    <dd className="font-semibold text-[#111214]">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#15803D]">
                      <dt>Giảm giá ({promoCode})</dt>
                      <dd className="font-semibold">-{formatCurrency(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <dt>Phí vận chuyển</dt>
                    <dd className="font-semibold text-[#111214]">
                      {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-black/[0.06] pt-4">
                    <dt className="font-display text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Tổng cộng
                    </dt>
                    <dd className="font-display text-2xl font-bold text-[#111214]">
                      {formatCurrency(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#111214] py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--color-accent)]"
                >
                  <span>Tiến hành thanh toán</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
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
