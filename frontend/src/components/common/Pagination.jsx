import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page = 1, total = 0, limit = 6, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / limit))
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label="Phân trang sản phẩm" className="flex items-center justify-center gap-2 pt-10">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white text-[#111214] transition hover:border-[#0A3D2E] hover:bg-[#0A3D2E] hover:text-[#A3E635] disabled:cursor-not-allowed disabled:opacity-35"
        aria-label="Trang trước"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange?.(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`flex h-10 w-10 items-center justify-center border font-display text-xs font-bold transition ${
            p === page
              ? 'border-[#0A3D2E] bg-[#0A3D2E] text-[#A3E635]'
              : 'border-neutral-300 bg-white text-[#4B5563] hover:border-[#059669] hover:text-[#059669]'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
        className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white text-[#111214] transition hover:border-[#0A3D2E] hover:bg-[#0A3D2E] hover:text-[#A3E635] disabled:cursor-not-allowed disabled:opacity-35"
        aria-label="Trang tiếp theo"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}
