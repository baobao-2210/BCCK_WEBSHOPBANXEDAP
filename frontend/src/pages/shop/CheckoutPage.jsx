import {
  Building2,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Lock,
  Truck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { orderApi } from '@/api/orderApi'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const FREE_SHIPPING_THRESHOLD = 5000000
const SHIPPING_FEE = 50000

export default function CheckoutPage() {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  const { items, subtotal, promoCode, discountRate, clearCart, syncFromApi } = useCartStore()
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
  const [retryingStripe, setRetryingStripe] = useState(false)
  const [completedOrder, setCompletedOrder] = useState(null)

  const isStripeSuccess = location.pathname.includes('/checkout/success')
  const isStripeCancel = location.pathname.includes('/checkout/cancel')
  const callbackOrderCode = searchParams.get('order_code')

  useEffect(() => {
    if (token && !token.startsWith('mock-jwt-') && !isStripeSuccess) {
      syncFromApi()
    }
  }, [token, isStripeSuccess, syncFromApi])

  const handleRetryStripe = async () => {
    if (!callbackOrderCode) return
    setRetryingStripe(true)
    try {
      const res = await orderApi.createStripeCheckout({ order_code: callbackOrderCode })
      if (res?.data?.checkout_url) {
        window.location.href = res.data.checkout_url
        return
      }
      showToast('Không thể tạo lại phiên Stripe.', 'error')
    } catch (err) {
      showToast(err?.message || 'Không thể khởi tạo thanh toán Stripe.', 'error')
    } finally {
      setRetryingStripe(false)
    }
  }

  useEffect(() => {
    if (isStripeSuccess && callbackOrderCode) {
      clearCart()
      orderApi
        .getOrderDetail(callbackOrderCode)
        .then((res) => {
          const o = res?.data
          if (o) {
            setCompletedOrder({
              id: o.order_code,
              createdAt: o.created_at,
              customer: {
                fullName: o.receiver_name,
                phone: o.receiver_phone,
                address: o.shipping_address,
              },
              paymentMethod: o.payment_method,
              items: o.items || [],
              subtotal: Number(o.subtotal || 0),
              shippingFee: Number(o.shipping_fee || 0),
              total: Number(o.total_amount || 0),
              status: o.status,
            })
          }
        })
        .catch(() => {
          setCompletedOrder({
            id: callbackOrderCode,
            customer: { fullName: user?.name || 'Khách hàng', address: user?.address || '' },
            paymentMethod: 'stripe',
            items: [],
            total: 0,
            status: 'confirmed',
          })
        })
    } else if (isStripeCancel && callbackOrderCode) {
      showToast(`Bạn đã hủy thanh toán Stripe cho đơn ${callbackOrderCode}.`)
    }
  }, [isStripeSuccess, isStripeCancel, callbackOrderCode, clearCart, showToast, user])

  const discountAmount = Math.round(subtotal * discountRate)
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (items.length === 0) return

    setSubmitting(true)

    if (token && !token.startsWith('mock-jwt-')) {
      try {
        const orderRes = await orderApi.createOrder({
          receiver_name: form.fullName,
          receiver_phone: form.phone,
          shipping_address: `${form.address}, ${form.city}`,
          note: form.note || null,
          payment_method: form.paymentMethod === 'cod' ? 'cod' : 'stripe',
        })
        const created = orderRes?.data

        if (form.paymentMethod === 'stripe' && created?.order_code) {
          const stripeRes = await orderApi.createStripeCheckout({
            order_code: created.order_code,
          })
          if (stripeRes?.data?.checkout_url) {
            window.location.href = stripeRes.data.checkout_url
            return
          }
        }

        clearCart()
        setCompletedOrder({
          id: created?.order_code || `VZ-${Date.now().toString().slice(-6)}`,
          createdAt: created?.created_at || new Date().toISOString(),
          customer: {
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            address: `${form.address}, ${form.city}`,
            note: form.note,
          },
          paymentMethod: form.paymentMethod,
          items: [...items],
          subtotal: Number(created?.subtotal ?? subtotal),
          discountAmount,
          shippingFee: Number(created?.shipping_fee ?? shippingFee),
          total: Number(created?.total_amount ?? grandTotal),
          status: created?.status || 'pending',
        })
        setSubmitting(false)
        showToast(`Đặt hàng thành công · Mã đơn ${created?.order_code}`)
        return
      } catch (err) {
        setSubmitting(false)
        showToast(err?.message || 'Đặt hàng thất bại. Vui lòng thử lại.')
        return
      }
    }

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
      <div className="px-5 py-20 sm:px-8">
        <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center bg-[#D9F95F] text-[#111214]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="font-display mt-6 text-2xl font-semibold text-[#111214] sm:text-3xl">
            Cảm ơn bạn đã đặt hàng!
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Mã đơn hàng của bạn là{' '}
            <strong className="font-display text-[#111214]">{completedOrder.id}</strong>. Biên lai
            xác nhận (mock) đã sẵn sàng cho địa chỉ{' '}
            <strong className="text-[#111214]">{completedOrder.customer.email}</strong>.
          </p>

          <div className="mt-8 space-y-3 border-y border-black/[0.06] py-6 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Người nhận</span>
              <span className="font-medium text-[#111214]">{completedOrder.customer.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Địa chỉ giao</span>
              <span className="max-w-xs text-right font-medium text-[#111214]">
                {completedOrder.customer.address}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Trạng thái</span>
              <span className="font-medium text-emerald-700">{completedOrder.status}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-semibold text-[#111214]">
              <span>Tổng thanh toán</span>
              <span className="font-display">{formatCurrency(completedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="bg-[#111214] px-7 py-3.5 text-xs font-medium text-white transition hover:bg-[#1f2937]"
            >
              Tiếp tục mua sắm
            </Link>
            <Link
              to="/"
              className="border border-black/10 bg-white px-7 py-3.5 text-xs font-medium text-[#111214]"
            >
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-24">
      <section className="px-5 pt-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px] py-6">
          <nav aria-label="Tiến trình thanh toán" className="flex flex-wrap items-center gap-3 text-xs">
            <Link to="/cart" className="text-neutral-500 transition hover:text-[#111214]">
              01. Giỏ hàng
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span aria-current="step" className="rounded-md bg-[#D9F95F] px-3 py-1 font-semibold text-[#111214]">
              02. Giao hàng &amp; Thanh toán
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-neutral-400">03. Xác nhận</span>
          </nav>

          <h1 className="font-display mt-4 text-3xl font-medium tracking-tight text-[#111214]">
            Đặt hàng &amp; Thanh toán
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-8 lg:px-10">
        {isStripeCancel && callbackOrderCode && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-4 text-xs text-amber-900">
            <div>
              <p className="font-semibold">
                Thanh toán Stripe cho đơn #{callbackOrderCode} đã bị hủy.
              </p>
              <p className="mt-0.5 text-amber-800/80">
                Đơn hàng vẫn đang được giữ ở trạng thái chờ thanh toán. Bạn có thể thanh toán lại ngay hoặc xem trong Lịch sử đơn hàng.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={retryingStripe}
                onClick={handleRetryStripe}
                className="bg-[#111214] px-4 py-2 font-medium text-white disabled:opacity-60"
              >
                {retryingStripe ? 'Đang chuyển Stripe...' : 'Thanh toán lại Stripe'}
              </button>
              <Link
                to="/orders"
                className="border border-amber-300 bg-white px-4 py-2 font-medium text-[#111214]"
              >
                Xem đơn hàng
              </Link>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="glass-panel px-6 py-16 text-center">
            <p className="font-display text-lg font-medium text-[#111214]">
              Chưa có sản phẩm nào để thanh toán
            </p>
            <Link
              to="/products"
              className="mt-6 inline-block bg-[#111214] px-7 py-3.5 text-xs font-medium text-white"
            >
              Chọn sản phẩm ngay
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-12">
            {/* Left: Shipping & Payment Form */}
            <div className="space-y-6 lg:col-span-7">
              <fieldset className="glass-panel vz-card-asym p-6 sm:p-8">
                <legend className="font-display text-sm font-medium text-[#111214]">
                  Thông tin giao hàng
                </legend>

                <div className="mt-5 space-y-5">
                  <div>
                    <label htmlFor="chk-fullname" className="block text-xs text-neutral-600">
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
                      className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white/90 px-3.5 text-base focus:border-[#111214] focus:bg-white sm:text-sm"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="chk-email" className="block text-xs text-neutral-600">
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
                        className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white/90 px-3.5 text-base focus:border-[#111214] focus:bg-white sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-phone" className="block text-xs text-neutral-600">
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
                        className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white/90 px-3.5 text-base focus:border-[#111214] focus:bg-white sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chk-address" className="block text-xs text-neutral-600">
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
                      className="mt-1.5 w-full border border-black/10 bg-white/90 px-3.5 py-3 text-base focus:border-[#111214] focus:bg-white sm:text-sm"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="chk-city" className="block text-xs text-neutral-600">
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
                        className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white/90 px-3.5 text-base focus:border-[#111214] focus:bg-white sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-note" className="block text-xs text-neutral-600">
                        Ghi chú giao hàng (Tùy chọn)
                      </label>
                      <input
                        id="chk-note"
                        name="note"
                        type="text"
                        value={form.note}
                        onChange={handleChange('note')}
                        placeholder="Ví dụ: Lắp sẵn xe, giao giờ hành chính..."
                        className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white/90 px-3.5 text-base focus:border-[#111214] focus:bg-white sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
              </fieldset>

              <fieldset className="glass-panel vz-card-asym-alt p-6 sm:p-8">
                <legend className="font-display text-sm font-medium text-[#111214]">
                  Phương thức thanh toán
                </legend>

                <div className="mt-5 space-y-3">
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
                            ? 'border-[#111214] bg-[#CFE4D5]/55'
                            : 'border-black/[0.08] bg-white/80 hover:border-[#111214]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={id}
                          checked={selected}
                          onChange={handleChange('paymentMethod')}
                          className="mt-1 h-4 w-4 accent-[#111214]"
                        />
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#111214]" />
                        <div>
                          <div className="text-sm font-medium text-[#111214]">{title}</div>
                          <div className="mt-0.5 text-xs text-neutral-500">{desc}</div>
                        </div>
                      </label>
                    )
                  })}
                </div>

                {form.paymentMethod === 'stripe' && (
                  <div className="mt-5 space-y-4 border-t border-black/[0.06] pt-5">
                    <div>
                      <label htmlFor="chk-cc-num" className="block text-xs text-neutral-600">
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
                        className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="chk-cc-exp" className="block text-xs text-neutral-600">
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
                          className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="chk-cc-csc" className="block text-xs text-neutral-600">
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
                          className="mt-1.5 min-h-[48px] w-full border border-black/10 bg-white px-3.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {form.paymentMethod === 'bank' && (
                  <div className="glass-sage mt-5 p-4 text-xs leading-relaxed text-[#111214]">
                    <p className="font-semibold">Thông tin chuyển khoản:</p>
                    <p className="mt-1">Ngân hàng: Vietcombank · Chi nhánh TP.HCM</p>
                    <p>
                      Số tài khoản: <strong>0071 0088 99668</strong> — VELOZONE CYCLING VN
                    </p>
                    <p>
                      Nội dung: <strong>SĐT + Tên người đặt</strong>
                    </p>
                  </div>
                )}
              </fieldset>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="glass-panel vz-card-asym sticky top-24 space-y-6 p-6 sm:p-8">
                <h2 className="font-display text-sm font-medium text-[#111214]">
                  Đơn hàng ({items.length} mục)
                </h2>

                <ul className="max-h-72 divide-y divide-black/[0.05] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 py-3.5 first:pt-0">
                      <div className="relative h-16 w-20 shrink-0 bg-white/80 p-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                        <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center bg-[#111214] text-[10px] font-semibold text-[#D9F95F]">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-[#111214]">{item.name}</p>
                        <p className="mt-0.5 text-[11px] text-neutral-500">
                          {item.color} · {item.size}
                        </p>
                      </div>
                      <span className="font-display text-xs font-semibold text-[#111214]">
                        {formatCurrency(item.unit_price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="space-y-3 border-t border-black/[0.06] pt-5 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <dt>Tạm tính</dt>
                    <dd className="font-medium text-[#111214]">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <dt>Mã giảm giá ({promoCode})</dt>
                      <dd className="font-medium">-{formatCurrency(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <dt>Vận chuyển</dt>
                    <dd className="font-medium text-[#111214]">
                      {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-black/[0.06] pt-4">
                    <dt className="text-xs font-medium text-neutral-500">Tổng thanh toán</dt>
                    <dd className="font-display text-2xl font-semibold text-[#111214]">
                      {formatCurrency(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={submitting}
                  className="vz-cta-asym vz-btn-lime-shadow flex w-full items-center justify-center gap-2 bg-[#111214] py-4 font-display text-xs font-medium text-white disabled:opacity-60"
                >
                  <Lock className="h-3.5 w-3.5 text-[#D9F95F]" />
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
