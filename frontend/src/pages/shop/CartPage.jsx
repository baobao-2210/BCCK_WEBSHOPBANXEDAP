import {
  ArrowLeft,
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
    <div className="bg-[#FAF9F7] pb-24">
      {/* Studio Header */}
      <section className="hero-studio-bg border-b border-neutral-200/80">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#2B2B2B]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#2B2B2B]">Giỏ hàng</span>
          </nav>

          <div className="relative mt-4 flex items-end justify-between">
            <div className="relative z-10">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-bronze)]">
                Bước 01 / 03
              </p>
              <h1 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#2B2B2B]">
                Giỏ hàng của bạn{' '}
                <span className="font-light text-neutral-400">({totalQuantity})</span>
              </h1>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-6xl text-black/[0.045] md:block"
            >
              Your Bag
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 lg:px-14">
        {items.length === 0 ? (
          <div className="border border-neutral-200 bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F5F3] text-neutral-400">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-5 text-xl font-medium text-[#2B2B2B]">
              Giỏ hàng đang trống
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Khám phá các mẫu xe đạp địa hình và phụ kiện cao cấp trong bộ sưu tập 2026.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/products"
                className="bg-[var(--color-bronze)] px-7 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--color-bronze-dark)]"
              >
                Khám phá danh mục
              </Link>
              <button
                type="button"
                onClick={() => {
                  restoreDemoCart()
                  showToast('Đã khôi phục giỏ hàng mẫu (2 sản phẩm)')
                }}
                className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-5 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2B2B2B] transition hover:border-[#2B2B2B]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nạp giỏ hàng mẫu
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {/* Free shipping progress banner */}
              <div className="border border-neutral-200 bg-white p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-medium text-[#2B2B2B]">
                    <Truck className="h-4 w-4 text-[var(--color-bronze)]" />
                    {remainingForFreeShip === 0 ? (
                      <span>Chúc mừng! Đơn hàng của bạn được miễn phí vận chuyển toàn quốc.</span>
                    ) : (
                      <span>
                        Mua thêm{' '}
                        <strong className="text-[var(--color-bronze-dark)]">
                          {formatCurrency(remainingForFreeShip)}
                        </strong>{' '}
                        để được miễn phí vận chuyển.
                      </span>
                    )}
                  </div>
                  <span className="font-display text-[11px] font-semibold text-neutral-400">
                    {progressPct}%
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden bg-neutral-100">
                  <div
                    className="h-full bg-[var(--color-bronze)] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <Link
                      to={`/products/${item.slug}`}
                      className="flex h-28 w-full shrink-0 items-center justify-center bg-[#F5F5F3] p-4 sm:w-36"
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
                        <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-bronze)]">
                          {item.brand}
                        </p>
                        <Link
                          to={`/products/${item.slug}`}
                          className="font-display block text-sm font-semibold text-[#2B2B2B] transition hover:text-[var(--color-bronze)]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-neutral-500">
                          {item.color} · {item.size}
                        </p>
                        <div className="flex items-baseline gap-2 pt-1">
                          <span className="font-display text-sm font-bold text-[#2B2B2B]">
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
                        <div className="flex h-10 items-center border border-neutral-300">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-full w-9 items-center justify-center text-[#2B2B2B] transition hover:bg-neutral-100"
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
                            className="flex h-full w-9 items-center justify-center text-[#2B2B2B] transition hover:bg-neutral-100"
                            aria-label={`Tăng số lượng ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-display text-sm font-bold text-[#2B2B2B]">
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

              <div className="pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#555555] transition hover:text-[#2B2B2B]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6 border border-neutral-200 bg-white p-6">
                <h2 className="font-display border-b border-neutral-100 pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#2B2B2B]">
                  Tóm tắt đơn hàng
                </h2>

                {/* Promo Code */}
                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <label
                    htmlFor="promo-code-input"
                    className="flex items-center gap-1.5 text-xs font-medium text-neutral-600"
                  >
                    <Tag className="h-3.5 w-3.5 text-[var(--color-bronze)]" />
                    Mã ưu đãi (Thử: <code className="font-semibold text-[#2B2B2B]">VELO10</code>)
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
                      className="flex-1 border border-r-0 border-neutral-300 px-3 py-2 text-xs uppercase tracking-wider focus:border-[var(--color-bronze)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#2B2B2B] px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--color-bronze)]"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoCode && (
                    <div className="flex items-center justify-between bg-[#FAF7F3] px-3 py-2 text-xs text-[var(--color-bronze-dark)]">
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
                        className="underline"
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
                <dl className="space-y-3 border-t border-neutral-100 pt-5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <dt>Tạm tính ({totalQuantity} sản phẩm)</dt>
                    <dd className="font-medium text-[#2B2B2B]">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[var(--color-bronze-dark)]">
                      <dt>Giảm giá ({promoCode})</dt>
                      <dd className="font-medium">-{formatCurrency(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <dt>Phí vận chuyển</dt>
                    <dd className="font-medium text-[#2B2B2B]">
                      {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-neutral-200 pt-4">
                    <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#2B2B2B]">
                      Tổng cộng
                    </dt>
                    <dd className="font-display text-xl font-bold text-[#2B2B2B]">
                      {formatCurrency(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="block w-full bg-[var(--color-bronze)] py-4 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--color-bronze-dark)]"
                >
                  Tiến hành thanh toán
                </Link>

                <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-400">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-bronze)]" />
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
