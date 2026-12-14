export default function CheckoutPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Đặt hàng &amp; Thanh toán</h1>
      <p className="mt-2 text-sm text-slate-500">
        TODO (FE 2): Form địa chỉ giao hàng, chọn Stripe / COD, gọi{' '}
        <code>POST /api/v1/orders</code> và <code>POST /api/v1/payments/stripe/checkout</code>.
      </p>
    </div>
  )
}
