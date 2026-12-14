export default function Pagination({ page = 1, total = 0, limit = 12, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-2 pt-6">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm disabled:opacity-40"
      >
        Trước
      </button>
      <span className="text-sm text-slate-600">
        Trang {page} / {totalPages}
      </span>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
        className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm disabled:opacity-40"
      >
        Sau
      </button>
    </div>
  )
}
