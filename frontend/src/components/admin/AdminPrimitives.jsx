import { Search, X } from 'lucide-react'

export function PageHeader({ eyebrow = 'VELOZONE STUDIO', title, description, action }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-[11px] font-medium tracking-wide text-neutral-400">{eyebrow}</p>
        <h1 className="font-display mt-1.5 text-[28px] font-normal tracking-tight text-[#111214] sm:text-[36px] sm:leading-[1.1]">
          {title}
        </h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-[#6B7280]">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Panel({ children, className = '' }) {
  return (
    <section className={`admin-card rounded-[26px] ${className}`}>
      {children}
    </section>
  )
}

const badgeStyles = {
  pending: 'bg-[#FBF094]/65 text-[#5E4A05] ring-[#E5CE44]/40',
  confirmed: 'bg-[#E7EEF9] text-[#354B8C] ring-[#727CF8]/25',
  shipping: 'bg-[#727CF8]/14 text-[#434EC8] ring-[#727CF8]/25',
  completed: 'bg-[#CFE4D5]/80 text-[#195335] ring-[#195335]/15',
  cancelled: 'bg-neutral-100 text-neutral-600 ring-neutral-400/20',
  active: 'bg-[#CFE4D5]/80 text-[#195335] ring-[#195335]/15',
  inactive: 'bg-neutral-100 text-neutral-500 ring-neutral-400/20',
  paid: 'bg-[#D9F95F]/75 text-[#111214] ring-[#111214]/15',
  review: 'bg-[#FBF094]/65 text-[#5E4A05] ring-[#E5CE44]/40',
}

const statusText = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  completed: 'Hoàn tất',
  cancelled: 'Đã hủy',
  active: 'Đang hoạt động',
  inactive: 'Đã khóa',
  paid: 'Đã thanh toán',
  review: 'Chờ duyệt',
}

export function StatusBadge({ status, children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ring-1 ring-inset ${
        badgeStyles[status] || badgeStyles.inactive
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75" />
      {children || statusText[status] || status}
    </span>
  )
}

export function SearchField({ value, onChange, placeholder = 'Tìm kiếm...' }) {
  return (
    <label className="flex h-10 min-w-0 items-center gap-2.5 rounded-full border border-black/[0.07] bg-white/95 px-4 text-neutral-400 focus-within:border-[#727CF8]/60 focus-within:bg-white">
      <Search className="h-4 w-4 shrink-0" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-xs text-[#111214] outline-none placeholder:text-neutral-400 sm:text-sm"
      />
    </label>
  )
}

export function IconButton({ children, label, onClick, className = '' }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.06] bg-white/90 text-[#4B5563] transition hover:border-black/15 hover:bg-white hover:text-[#111214] ${className}`}
    >
      {children}
    </button>
  )
}

export function Modal({ title, onClose, children, footer }) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#111214]/35 p-0 backdrop-blur-[3px] sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-[28px] bg-[#F5F6FA] shadow-2xl sm:rounded-[28px]"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-black/[0.06] bg-[#F5F6FA]/95 px-5 py-4 backdrop-blur sm:px-7">
          <h2 className="font-display text-base font-semibold text-[#111214]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-500 transition hover:bg-[#111214] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="px-5 py-5 sm:px-7">{children}</div>
        {footer && (
          <footer className="sticky bottom-0 flex justify-end gap-2 border-t border-black/[0.06] bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
            {footer}
          </footer>
        )}
      </section>
    </div>
  )
}

export function PrimaryButton({ children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#111214] px-5 text-xs font-semibold tracking-wide text-white shadow-[0_8px_20px_-10px_rgba(17,18,20,0.45)] transition hover:-translate-y-0.5 hover:bg-[#22242A] disabled:cursor-not-allowed disabled:opacity-50 ${
        props.className || ''
      }`}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-black/[0.07] bg-white/90 px-5 text-xs font-semibold text-[#111214] transition hover:bg-white disabled:opacity-50 ${
        props.className || ''
      }`}
    >
      {children}
    </button>
  )
}

export function EmptyState({ title, description }) {
  return (
    <div className="px-6 py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E7EEF9] text-[#111214]">
        <Search className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-[#111214]">{title}</h3>
      <p className="mt-1 text-xs text-[#6B7280]">{description}</p>
    </div>
  )
}
