import { Link } from 'react-router-dom'

export default function CartPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Giỏ hàng của bạn</h1>
      <p className="mt-2 text-sm text-slate-500">
        TODO (FE 2): Kết nối <code>GET /api/v1/cart</code>, cập nhật số lượng, xóa item và chuyển
        sang trang đặt hàng.
      </p>
      <Link
        to="/checkout"
        className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
      >
        Tiến hành thanh toán
      </Link>
    </div>
  )
}
