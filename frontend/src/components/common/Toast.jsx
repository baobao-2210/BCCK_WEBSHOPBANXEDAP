import { CheckCircle2, Info, X } from 'lucide-react'
import { useEffect } from 'react'
import { useMockStore } from '@/store/useMockStore'

export default function Toast() {
  const toast = useMockStore((s) => s.toast)
  const clearToast = useMockStore((s) => s.clearToast)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(clearToast, 3200)
    return () => clearTimeout(timer)
  }, [toast, clearToast])

  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="glass-dark vz-btn-asym fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 px-5 py-3 text-sm text-white"
    >
      {toast.type === 'info' ? (
        <Info className="h-4 w-4 shrink-0 text-[#D9F95F]" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D9F95F]" />
      )}
      <span className="font-medium">{toast.message}</span>
      <button
        type="button"
        onClick={clearToast}
        className="ml-2 p-1 text-neutral-400 transition hover:text-white"
        aria-label="Đóng thông báo"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
