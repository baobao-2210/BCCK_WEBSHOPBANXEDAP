import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export default function StatCard({ label, value, hint, icon: Icon, tone = 'lime', trend }) {
  const tones = { lime: 'bg-[#eaf5ad] text-[#111214]', ice: 'bg-[#e5ecf7] text-[#334b73]', sage: 'bg-[#d8eadf] text-[#24603d]', peach: 'bg-[#f7e2d9] text-[#9b5036]' }
  return <article className="rounded-[18px] border border-black/[0.055] bg-white p-4 shadow-[0_8px_28px_-24px_rgba(17,18,20,.35)] sm:p-5">
    <div className="flex items-start justify-between gap-2"><p className="text-[11px] font-medium text-neutral-500">{label}</p>{Icon && <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tones[tone]}`}><Icon className="h-[17px] w-[17px]" strokeWidth={1.8} /></span>}</div>
    <div className="mt-3 flex items-end justify-between gap-2"><p className="font-display text-[25px] font-semibold tracking-tight text-[#111214] sm:text-[28px]">{value}</p>{trend && <span className={`mb-1 inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[10px] font-semibold ${trend.startsWith('-') ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-700'}`}>{trend.startsWith('-') ? <ArrowDownRight className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />}{trend}</span>}</div>
    {hint && <p className="mt-1.5 text-[10px] text-neutral-400">{hint}</p>}
  </article>
}
