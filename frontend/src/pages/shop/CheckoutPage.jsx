import {
  Building2,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Lock,
  Truck,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const FREE_SHIPPING_THRESHOLD = 5000000
const SHIPPING_FEE = 150000

export default function CheckoutPage() {
  const user = useAuthStore((s) => s.user)
  const { items, subtotal, promoCode, discountRate, clearCart } = useCartStore()
  const addOrder = useMockStore((s) => s.addOrder)
  const showToast = useMockStore((s) => s.showToast)

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: 'TP. Hồ Chí Minh',
    note: '',
    paymentMethod: 'stripe',
    cardNumber: '',
    cardExp: '',
    cardCsc: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [completedOrder, setCompletedOrder] = useState(null)

  const discountAmount = Math.round(subtotal * discountRate)
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (items.length === 0) return

    setSubmitting(true)
    setTimeout(() => {
      const orderCode = `VZ-${Date.now().toString().slice(-6)}`
      const order = {
        id: orderCode,
        createdAt: new Date().toISOString(),
        customer: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address: `${form.address}, ${form.city}`,
          note: form.note,
        },
        paymentMethod: form.paymentMethod,
        items: [...items],
        subtotal,
        discountAmount,
        shippingFee,
        total: grandTotal,
        status: form.paymentMethod === 'cod' ? 'Chờ giao hàng' : 'Đã thanh toán (Mock)',
      }
      addOrder(order)
      clearCart()
      setCompletedOrder(order)
      setSubmitting(false)
      showToast(`Đặt hàng thành công · Mã đơn ${orderCode}`)
    }, 550)
  }

  if (completedOrder) {
    return (
      <div className="bg-[#F3F4F5] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-2xl border border-neutral-200 border-t-4 border-t-[#0A3D2E] bg-white p-8 sm:p-12">
          <div className="flex h-14 w-14 items-center justify-center bg-[#0A3D2E] text-[#A3E635]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <p className="font-display mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669]">
            Bước 03 / 03 · Hoàn tất
          </p>
          <h1 className="font-display mt-2 text-2xl font-bold text-[#111214] sm:text-3xl">
            Cảm ơn bạn đã đặt hàng!
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Mã đơn hàng của bạn là{' '}
            <strong className="font-display text-[#0A3D2E]">{completedOrder.id}</strong>. Biên lai
            xác nhận (mock) đã sẵn sàng cho địa chỉ{' '}
            <strong className="text-[#111214]">{completedOrder.customer.email}</strong>.
          </p>

          <div className="mt-8 space-y-3 border-y border-neutral-200 py-6 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Người nhận</span>
              <span className="font-semibold text-[#111214]">{completedOrder.customer.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Địa chỉ giao</span>
              <span className="max-w-xs text-right font-medium text-[#111214]">
                {completedOrder.customer.address}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Trạng thái</span>
              <span className="font-bold text-[#059669]">{completedOrder.status}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-bold text-[#111214]">
              <span>Tổng thanh toán</span>
              <span className="font-display text-[#0A3D2E]">{formatCurrency(completedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="border-b-2 border-[#A3E635] bg-[#0A3D2E] px-7 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#059669]"
            >
              Tiếp tục mua sắm
            </Link>
            <Link
              to="/"
              className="border border-neutral-300 px-7 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#111214] transition hover:border-[#0A3D2E]"
            >
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#F3F4F5] pb-24">
      <section className="hero-studio-bg border-b border-neutral-200">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-14">
          <nav aria-label="Tiến trình thanh toán" className="flex flex-wrap items-center gap-3 text-xs">
            <Link to="/cart" className="text-neutral-500 transition hover:text-[#0A3D2E]">
              01. Giỏ hàng
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span
              aria-current="step"
              className="bg-[#0A3D2E] px-2.5 py-1 font-bold text-[#A3E635]"
            >
              02. Giao hàng &amp; Thanh toán
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-neutral-400">03. Xác nhận</span>
          </nav>

          <div className="relative mt-4 flex items-end justify-between">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#111214]">
              Đặt hàng &amp; Thanh toán
            </h1>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-6xl text-[#0A3D2E]/[0.05] md:block"
            >
              Checkout
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 lg:px-14">
        {items.length === 0 ? (
          <div className="border border-neutral-200 bg-white px-6 py-16 text-center">
            <p className="font-display text-lg font-bold text-[#111214]">
              Chưa có sản phẩm nào để thanh toán
            </p>
            <Link
              to="/products"
              className="mt-6 inline-block bg-[#0A3D2E] px-7 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white"
            >
              Chọn sản phẩm ngay
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
            {/* Left: Shipping & Payment Form */}
            <div className="space-y-8 lg:col-span-7">
              <fieldset className="border border-neutral-200 border-t-[3px] border-t-[#0A3D2E] bg-white p-6 sm:p-8">
                <legend className="font-display px-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0A3D2E]">
                  Thông tin giao hàng
                </legend>

                <div className="mt-4 space-y-5">
                  <div>
                    <label htmlFor="chk-fullname" className="block text-xs font-medium text-neutral-600">
                      Họ và tên người nhận <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="chk-fullname"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      placeholder="Nguyễn Minh Khang"
                      className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-base focus:border-[#059669] sm:text-sm"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="chk-email" className="block text-xs font-medium text-neutral-600">
                        Email nhận biên lai <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="chk-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        spellCheck="false"
                        enterKeyHint="next"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@example.com"
                        className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-base focus:border-[#059669] sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-phone" className="block text-xs font-medium text-neutral-600">
                        Số điện thoại <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="chk-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="0909 888 666"
                        className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-base focus:border-[#059669] sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chk-address" className="block text-xs font-medium text-neutral-600">
                      Địa chỉ chi tiết (Số nhà, đường, phường/xã) <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="chk-address"
                      name="address"
                      rows={2}
                      required
                      autoComplete="street-address"
                      value={form.address}
                      onChange={handleChange('address')}
                      placeholder="128 Nguyễn Huệ, Phường Bến Nghé, Quận 1"
                      className="mt-1.5 w-full border border-neutral-300 px-3.5 py-3 text-base focus:border-[#059669] sm:text-sm"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="chk-city" className="block text-xs font-medium text-neutral-600">
                        Tỉnh / Thành phố <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="chk-city"
                        name="city"
                        type="text"
                        required
                        autoComplete="address-level2"
                        value={form.city}
                        onChange={handleChange('city')}
                        className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-base focus:border-[#059669] sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-note" className="block text-xs font-medium text-neutral-600">
                        Ghi chú giao hàng (Tùy chọn)
                      </label>
                      <input
                        id="chk-note"
                        name="note"
                        type="text"
                        value={form.note}
                        onChange={handleChange('note')}
                        placeholder="Ví dụ: Lắp sẵn xe, giao giờ hành chính..."
                        className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-base focus:border-[#059669] sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Payment Method */}
              <fieldset className="border border-neutral-200 border-t-[3px] border-t-[#0A3D2E] bg-white p-6 sm:p-8">
                <legend className="font-display px-2 text-xs font-bold uppercase tracking-[0.2em] text-[#0A3D2E]">
                  Phương thức thanh toán
                </legend>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      id: 'stripe',
                      title: 'Thẻ tín dụng / Ghi nợ (Stripe)',
                      desc: 'Visa, Mastercard, JCB — xác nhận tức thì (giao diện mock)',
                      Icon: CreditCard,
                    },
                    {
                      id: 'cod',
                      title: 'Thanh toán khi nhận hàng (COD)',
                      desc: 'Kiểm tra xe & phụ kiện trước khi thanh toán tiền mặt',
                      Icon: Truck,
                    },
                    {
                      id: 'bank',
                      title: 'Chuyển khoản ngân hàng QR',
                      desc: 'Chuyển khoản nhanh 24/7 tới tài khoản Velozone Cycling',
                      Icon: Building2,
                    },
                  ].map(({ id, title, desc, Icon }) => {
                    const selected = form.paymentMethod === id
                    return (
                      <label
                        key={id}
                        className={`flex cursor-pointer items-start gap-3.5 border p-4 transition ${
                          selected
                            ? 'border-[#0A3D2E] border-l-4 bg-[#F2F7F4]'
                            : 'border-neutral-200 hover:border-[#059669]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={id}
                          checked={selected}
                          onChange={handleChange('paymentMethod')}
                          className="mt-1 h-4 w-4 accent-[#059669]"
                        />
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                        <div>
                          <div className="text-sm font-bold text-[#111214]">{title}</div>
                          <div className="mt-0.5 text-xs text-neutral-500">{desc}</div>
                        </div>
                      </label>
                    )
                  })}
                </div>

                {form.paymentMethod === 'stripe' && (
                  <div className="mt-5 space-y-4 border-t border-neutral-200 pt-5">
                    <div>
                      <label htmlFor="chk-cc-num" className="block text-xs font-medium text-neutral-600">
                        Số thẻ (Demo — nhập bất kỳ)
                      </label>
                      <input
                        id="chk-cc-num"
                        name="cardNumber"
                        type="text"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        value={form.cardNumber}
                        onChange={handleChange('cardNumber')}
                        placeholder="4242 4242 4242 4242"
                        className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="chk-cc-exp" className="block text-xs font-medium text-neutral-600">
                          Ngày hết hạn (MM/YY)
                        </label>
                        <input
                          id="chk-cc-exp"
                          name="cardExp"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          value={form.cardExp}
                          onChange={handleChange('cardExp')}
                          placeholder="12 / 29"
                          className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="chk-cc-csc" className="block text-xs font-medium text-neutral-600">
                          Mã bảo mật (CVC)
                        </label>
                        <input
                          id="chk-cc-csc"
                          name="cardCsc"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          value={form.cardCsc}
                          onChange={handleChange('cardCsc')}
                          placeholder="424"
                          className="mt-1.5 min-h-[48px] w-full border border-neutral-300 px-3.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {form.paymentMethod === 'bank' && (
                  <div className="mt-5 border-l-4 border-[#A3E635] bg-[#0A3D2E] p-4 text-xs leading-relaxed text-emerald-50">
                    <p className="font-bold text-[#A3E635]">Thông tin chuyển khoản:</p>
                    <p className="mt-1">Ngân hàng: Vietcombank · Chi nhánh TP.HCM</p>
                    <p>
                      Số tài khoản: <strong className="text-white">0071 0088 99668</strong> — VELOZONE CYCLING VN
                    </p>
                    <p>
                      Nội dung: <strong className="text-white">SĐT + Tên người đặt</strong>
                    </p>
                  </div>
                )}
              </fieldset>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 space-y-6 border border-neutral-200 border-t-[3px] border-t-[#0A3D2E] bg-white p-6 sm:p-8">
                <h2 className="font-display border-b border-neutral-200 pb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0A3D2E]">
                  Đơn hàng ({items.length} mục)
                </h2>

                <ul className="max-h-72 divide-y divide-neutral-100 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 py-3.5 first:pt-0">
                      <div className="relative h-16 w-20 shrink-0 bg-[#F5F7F6] p-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center bg-[#0A3D2E] text-[10px] font-extrabold text-[#A3E635]">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#111214]">{item.name}</p>
                        <p className="mt-0.5 text-[11px] text-neutral-500">
                          {item.color} · {item.size}
                        </p>
                      </div>
                      <span className="font-display text-xs font-bold text-[#111214]">
                        {formatCurrency(item.unit_price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="space-y-3 border-t border-neutral-200 pt-5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <dt>Tạm tính</dt>
                    <dd className="font-semibold text-[#111214]">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#059669]">
                      <dt>Mã giảm giá ({promoCode})</dt>
                      <dd className="font-bold">-{formatCurrency(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <dt>Vận chuyển</dt>
                    <dd className="font-semibold text-[#111214]">
                      {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-neutral-200 pt-4">
                    <dt className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#111214]">
                      Tổng thanh toán
                    </dt>
                    <dd className="font-display text-2xl font-bold text-[#0A3D2E]">
                      {formatCurrency(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 border-b-[3px] border-[#A3E635] bg-[#0A3D2E] py-4 font-display text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#059669] disabled:opacity-60"
                >
                  <Lock className="h-3.5 w-3.5 text-[#A3E635]" />
                  {submitting
                    ? 'Đang xử lý đơn hàng...'
                    : `Đặt hàng · ${formatCurrency(grandTotal)}`}
                </button>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  )
}
