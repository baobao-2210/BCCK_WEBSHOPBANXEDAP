import { useState } from 'react'
import { Panel } from '@/components/admin/AdminPrimitives'

const periods = ['7 ngày', '30 ngày', '12 tháng']
const chartSets = {
  '7 ngày': { labels: ['10/12', '11/12', '12/12', '13/12', '14/12', '15/12', '16/12'], values: [18, 25, 21, 44, 38, 57, 72] },
  '30 ngày': { labels: ['17/11', '22/11', '27/11', '02/12', '07/12', '12/12', '16/12'], values: [20, 32, 29, 55, 46, 67, 82] },
  '12 tháng': { labels: ['T1', 'T3', 'T5', 'T7', 'T9', 'T11', 'T12'], values: [15, 22, 36, 32, 53, 64, 84] },
}

export default function RevenueChart() {
  const [period, setPeriod] = useState('7 ngày')
  const data = chartSets[period]
  const points = data.values.map((value, index) => `${42 + index * 100},${185 - value * 1.72}`).join(' ')
  const area = `42,190 ${points} 642,190`
  return <Panel className="overflow-hidden">
    <div className="flex flex-col justify-between gap-4 px-5 pt-5 sm:flex-row sm:items-start sm:px-6 sm:pt-6">
      <div><p className="text-[11px] font-medium text-neutral-500">Hiệu suất cửa hàng</p><h2 className="font-display mt-1 text-lg font-semibold tracking-tight">Doanh thu theo thời gian</h2><div className="mt-2 flex items-center gap-2"><span className="font-display text-[23px] font-semibold">86.450.000 ₫</span><span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">↑ 12,8%</span></div></div>
      <div className="flex w-fit rounded-xl bg-[#f3f4f5] p-1">{periods.map((item) => <button key={item} type="button" onClick={() => setPeriod(item)} className={`rounded-lg px-3 py-1.5 text-[10px] font-medium transition ${period === item ? 'bg-white text-[#111214] shadow-sm' : 'text-neutral-500 hover:text-[#111214]'}`}>{item}</button>)}</div>
    </div>
    <div className="px-3 pb-4 pt-3 sm:px-5"><div className="relative h-[220px] w-full overflow-hidden sm:h-[255px]">
      <div className="absolute inset-0 flex flex-col justify-between pb-7 pt-1 text-[9px] text-neutral-400"><span>15 tr</span><span>10 tr</span><span>5 tr</span><span>0 ₫</span></div>
      <svg viewBox="0 0 684 210" preserveAspectRatio="none" className="ml-8 h-[calc(100%-26px)] w-[calc(100%-34px)] overflow-visible" role="img" aria-label={`Biểu đồ doanh thu ${period}`}>
        <defs><linearGradient id="revenue-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#d9f95f" stopOpacity=".55" /><stop offset="100%" stopColor="#d9f95f" stopOpacity=".03" /></linearGradient></defs>
        {[18, 70, 122, 174].map((y) => <line key={y} x1="0" y1={y} x2="684" y2={y} stroke="#111214" strokeOpacity=".07" strokeDasharray="3 5" />)}
        <polygon points={area} fill="url(#revenue-fill)" />
        <polyline points={points} fill="none" stroke="#111214" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {data.values.map((value, index) => <circle key={`${value}-${index}`} cx={42 + index * 100} cy={185 - value * 1.72} r="3.5" fill="#d9f95f" stroke="#111214" strokeWidth="1.7" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="absolute bottom-0 left-8 right-0 flex justify-between text-[9px] text-neutral-400">{data.labels.map((label) => <span key={label}>{label}</span>)}</div>
    </div><div className="mt-1 flex items-center gap-2 px-2 text-[10px] text-neutral-400"><span className="h-2 w-2 rounded-full bg-[#d9f95f] ring-1 ring-[#111214]" /> Doanh thu đã thanh toán <span className="ml-auto">* Số liệu minh họa</span></div></div>
  </Panel>
}
