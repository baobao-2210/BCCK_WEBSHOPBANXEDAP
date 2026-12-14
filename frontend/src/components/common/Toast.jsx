export default function Toast({ message, type = 'info', onClose }) {
  if (!message) return null

  const styles = {
    info: 'bg-slate-900 text-white',
    success: 'bg-emerald-600 text-white',
    error: 'bg-rose-600 text-white',
  }

  return (
    <div className="fixed right-4 top-20 z-50">
      <div className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm shadow-lg ${styles[type] || styles.info}`}>
        <span>{message}</span>
        {onClose && (
          <button type="button" onClick={onClose} className="font-bold opacity-80 hover:opacity-100">
            ×
          </button>
        )}
      </div>
    </div>
  )
}
