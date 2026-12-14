export default function RevenueChart({ data = [] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-sm font-semibold text-slate-900">Biểu đồ doanh thu</h3>
      <div className="mt-4 flex h-56 items-center justify-center rounded-lg border border-dashed border-slate-300 text-sm text-slate-400">
        {data.length
          ? `Có ${data.length} điểm dữ liệu doanh thu`
          : 'TODO (FE 2): Tích hợp biểu đồ doanh thu từ GET /api/v1/admin/dashboard'}
      </div>
    </div>
  )
}
