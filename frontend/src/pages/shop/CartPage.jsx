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
    <div className="bg-[#F3F4F5] pb-24">
      <section className="hero-studio-bg border-b border-neutral-200">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link to="/" className="transition hover:text-[#0A3D2E]">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#111214]">Giỏ hàng</span>
          </nav>

          <div className="relative mt-4 flex items-end justify-between">
            <div className="relative z-10">
              <span className="inline-block bg-[#0A3D2E] px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#A3E635]">
                Bước 01 / 03
              </span>
              <h1 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-[#111214]">
                Giỏ hàng của bạn{' '}
                <span className="font-normal text-neutral-400">({totalQuantity})</span>
              </h1>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-6xl text-[#0A3D2E]/[0.05] md:block"
            >
              Your Bag
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 lg:px-14">
        {items.length === 0 ? (
          <div className="border border-neutral-200 bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center bg-[#0A3D2E] text-[#A3E635]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-5 text-xl font-bold text-[#111214]">
              Giỏ hàng đang trống
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Khám phá các mẫu xe đạp địa hình và phụ kiện cao cấp trong bộ sưu tập 2026.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/products"
                className="border-b-2 border-[#A3E635] bg-[#0A3D2E] px-7 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#059669]"
              >
                Khám phá danh mục
              </Link>
              <button
                type="button"
                onClick={() => {
                  restoreDemoCart()
                  showToast('Đã khôi phục giỏ hàng mẫu (2 sản phẩm)')
                }}
                className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-5 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#111214] transition hover:border-[#0A3D2E]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#059669]" />
                Nạp giỏ hàng mẫu
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Cart Items */}
            <div className="space-y-4 lg:col-span-8">
              {/* Deep Forest Free Shipping Banner */}
              <div className="border-l-4 border-[#A3E635] bg-[#0A3D2E] p-5 text-white">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold">
                    <Truck className="h-4 w-4 text-[#A3E635]" />
                    {remainingForFreeShip === 0 ? (
                      <span>Chúc mừng! Đơn hàng của bạn được miễn phí vận chuyển toàn quốc.</span>
                    ) : (
                      <span>
                        Mua thêm{' '}
                        <strong className="text-[#A3E635]">
                          {formatCurrency(remainingForFreeShip)}
                        </strong>{' '}
                        để được miễn phí vận chuyển.
                      </span>
                    )}
                  </div>
                  <span className="bg-[#A3E635] px-2 py-0.5 font-display text-[10px] font-extrabold text-[#111214]">
                    {progressPct}%
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden bg-white/15">
                  <div
                    className="h-full bg-[#A3E635] transition-all duration-500"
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
                      className="flex h-28 w-full shrink-0 items-center justify-center bg-[#F5F7F6] p-4 sm:w-36"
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
                        <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#059669]">
                          {item.brand}
                        </p>
                        <Link
                          to={`/products/${item.slug}`}
                          className="font-display block text-sm font-bold text-[#111214] transition hover:text-[#059669]"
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
                        <div className="flex h-10 items-center border border-neutral-300">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-full w-9 items-center justify-center text-[#111214] transition hover:bg-neutral-100"
                            aria-label={`Giảm số lượng ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center font-display text-xs font-bold">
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
                          <span className="font-display text-sm font-bold text-[#111214]">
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
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0A3D2E] transition hover:text-[#059669]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6 border border-neutral-200 border-t-[3px] border-t-[#0A3D2E] bg-white p-6">
                <h2 className="font-display border-b border-neutral-200 pb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0A3D2E]">
                  Tóm tắt đơn hàng
                </h2>

                {/* Promo Code */}
                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <label
                    htmlFor="promo-code-input"
                    className="flex items-center gap-1.5 text-xs font-medium text-neutral-600"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#059669]" />
                    Mã ưu đãi (Thử: <code className="font-bold text-[#0A3D2E]">VELO10</code>)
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
                      className="flex-1 border border-r-0 border-neutral-300 px-3 py-2 text-xs uppercase tracking-wider focus:border-[#059669] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#0A3D2E] px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#A3E635] transition hover:bg-[#059669] hover:text-white"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoCode && (
                    <div className="flex items-center justify-between border border-[#059669]/30 bg-[#F2F7F4] px-3 py-2 text-xs text-[#0A3D2E]">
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
                        className="font-bold underline"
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
                <dl className="space-y-3 border-t border-neutral-200 pt-5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <dt>Tạm tính ({totalQuantity} sản phẩm)</dt>
                    <dd className="font-semibold text-[#111214]">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#059669]">
                      <dt>Giảm giá ({promoCode})</dt>
                      <dd className="font-bold">-{formatCurrency(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <dt>Phí vận chuyển</dt>
                    <dd className="font-semibold text-[#111214]">
                      {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-neutral-200 pt-4">
                    <dt className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#111214]">
                      Tổng cộng
                    </dt>
                    <dd className="font-display text-xl font-bold text-[#0A3D2E]">
                      {formatCurrency(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="flex w-full items-center justify-center gap-2 border-b-[3px] border-[#A3E635] bg-[#0A3D2E] py-4 text-center font-display text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#059669]"
                >
                  <span>Tiến hành thanh toán</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A3E635]" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500">
                  <ShieldCheck className="h-4 w-4 text-[#059669]" />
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
