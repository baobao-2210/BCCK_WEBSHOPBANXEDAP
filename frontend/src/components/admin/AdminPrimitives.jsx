import { Search, X } from 'lucide-react'

export function PageHeader({ eyebrow = 'VELOZONE STUDIO', title, description, action }) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400">{eyebrow}</p>
        <h1 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#111214] sm:text-[30px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-neutral-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Panel({ children, className = '' }) {
  return <section className={`rounded-[20px] border border-black/[0.06] bg-white shadow-[0_8px_28px_-22px_rgba(17,18,20,.3)] ${className}`}>{children}</section>
}

const badgeStyles = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/15',
  confirmed: 'bg-blue-50 text-blue-700 ring-blue-600/15',
  shipping: 'bg-violet-50 text-violet-700 ring-violet-600/15',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  cancelled: 'bg-neutral-100 text-neutral-600 ring-neutral-500/15',
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  inactive: 'bg-neutral-100 text-neutral-500 ring-neutral-500/15',
  paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  review: 'bg-amber-50 text-amber-700 ring-amber-600/15',
}

const statusText = {
  pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', shipping: 'Đang giao', completed: 'Hoàn tất', cancelled: 'Đã hủy',
  active: 'Đang hoạt động', inactive: 'Đã khóa', paid: 'Đã thanh toán', review: 'Chờ duyệt',
}

export function StatusBadge({ status, children }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset ${badgeStyles[status] || badgeStyles.inactive}`}><span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />{children || statusText[status] || status}</span>
}

export function SearchField({ value, onChange, placeholder = 'Tìm kiếm...' }) {
  return <label className="flex h-10 min-w-0 items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white px-3.5 text-neutral-400 focus-within:border-[#111214]/40"><Search className="h-4 w-4 shrink-0" /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full bg-transparent text-sm text-[#111214] outline-none placeholder:text-neutral-400" /></label>
}

export function IconButton({ children, label, onClick, className = '' }) {
  return <button type="button" aria-label={label} title={label} onClick={onClick} className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/[0.07] bg-white text-neutral-500 transition hover:border-black/20 hover:text-[#111214] ${className}`}>{children}</button>
}

export function Modal({ title, onClose, children, footer }) {
  return <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#111214]/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section role="dialog" aria-modal="true" aria-label={title} className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-[24px] bg-[#f8f9fb] shadow-2xl sm:rounded-[24px]">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-black/[0.06] bg-[#f8f9fb]/95 px-5 py-4 backdrop-blur sm:px-7"><h2 className="font-display text-base font-semibold text-[#111214]">{title}</h2><button type="button" onClick={onClose} aria-label="Đóng" className="rounded-lg p-1.5 text-neutral-500 hover:bg-black/5"><X className="h-4 w-4" /></button></header>
      <div className="px-5 py-5 sm:px-7">{children}</div>
      {footer && <footer className="sticky bottom-0 flex justify-end gap-2 border-t border-black/[0.06] bg-white/95 px-5 py-4 backdrop-blur sm:px-7">{footer}</footer>}
    </section>
  </div>
}

export function PrimaryButton({ children, ...props }) {
  return <button type="button" {...props} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#111214] px-4 text-xs font-semibold tracking-wide text-white shadow-[3px_3px_0_#d9f95f] transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#d9f95f] disabled:cursor-not-allowed disabled:opacity-50 ${props.className || ''}`}>{children}</button>
}

export function SecondaryButton({ children, ...props }) {
  return <button type="button" {...props} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-black/[0.08] bg-white px-4 text-xs font-semibold text-[#111214] transition hover:bg-neutral-50 disabled:opacity-50 ${props.className || ''}`}>{children}</button>
}

export function EmptyState({ title, description }) {
  return <div className="px-6 py-16 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef2e3] text-[#111214]"><Search className="h-5 w-5" /></div><h3 className="mt-4 text-sm font-semibold text-[#111214]">{title}</h3><p className="mt-1 text-xs text-neutral-500">{description}</p></div>
}
