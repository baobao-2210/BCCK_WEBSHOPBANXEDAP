export default function OrderManagePage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">Quản lý Đơn hàng</h2>
      <p className="mt-2 text-sm text-slate-500">
        TODO (FE 2): Kết nối <code>GET /api/v1/admin/orders</code> và cập nhật trạng thái{' '}
        <code>PATCH /api/v1/admin/orders/:id/status</code>.
      </p>
    </div>
  )
}
