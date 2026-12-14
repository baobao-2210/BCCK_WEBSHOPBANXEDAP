export default function ProductFilter({ filters = {}, onChange }) {
  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-semibold text-slate-900">Bộ lọc sản phẩm</h2>
      <div className="mt-4 space-y-3 text-sm">
        <div>
          <label className="block text-slate-600">Từ khóa</label>
          <input
            type="text"
            value={filters.search || ''}
            onChange={(e) => onChange?.({ ...filters, search: e.target.value })}
            placeholder="Tìm xe địa hình, xe đua..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <p className="text-xs text-slate-400">
          TODO (FE 1): Bổ sung lọc theo danh mục, thương hiệu, khoảng giá, size, sắp xếp.
        </p>
      </div>
    </aside>
  )
}
