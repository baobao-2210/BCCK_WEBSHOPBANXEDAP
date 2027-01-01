import { useMemo, useState } from 'react'
import { ArrowDownUp, Check, CircleCheck, Clock3, Eye, PackageCheck, ShoppingBag, Truck, X } from 'lucide-react'
import { EmptyState, IconButton, Modal, PageHeader, Panel, PrimaryButton, SearchField, SecondaryButton, StatusBadge } from '@/components/admin/AdminPrimitives'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const statuses = [
  { id: 'all', label: 'Tất cả' }, { id: 'pending', label: 'Chờ xác nhận' }, { id: 'confirmed', label: 'Đã xác nhận' },
  { id: 'shipping', label: 'Đang giao' }, { id: 'completed', label: 'Hoàn tất' }, { id: 'cancelled', label: 'Đã hủy' },
]
const allowedNext = { pending: ['confirmed', 'cancelled'], confirmed: ['shipping', 'cancelled'], shipping: ['completed'] }
const stateLabel = { pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', shipping: 'Đang giao', completed: 'Hoàn tất', cancelled: 'Đã hủy' }
const shortDate = (value) => new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))

function OrderDetail({ order, onClose, onUpdate }) {
  const next = allowedNext[order.status] || []
  const displayCode = order.order_code || order.id
  return <Modal title={`Chi tiết đơn · ${displayCode}`} onClose={onClose} footer={<><SecondaryButton onClick={onClose}>Đóng</SecondaryButton>{next.map((status) => <PrimaryButton key={status} onClick={() => { onUpdate(order.id, status, displayCode); onClose() }}>{status === 'cancelled' ? <X className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}{stateLabel[status]}</PrimaryButton>)}</>}>
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4"><div><p className="text-[10px] text-neutral-400">Tạo ngày {shortDate(order.createdAt)}</p><p className="mt-1 text-sm font-semibold">{displayCode}</p></div><StatusBadge status={order.status} /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-black/[0.06] bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Người nhận</p><p className="mt-2 text-xs font-semibold">{order.customer?.fullName || 'Khách hàng'}</p><p className="mt-1 text-[11px] text-neutral-500">{order.customer?.email}</p><p className="mt-1 text-[11px] text-neutral-500">{order.customer?.phone}</p></div><div className="rounded-2xl border border-black/[0.06] bg-white p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Giao hàng & thanh toán</p><p className="mt-2 text-xs">{order.customer?.address || 'Địa chỉ giao hàng đã lưu'}</p><p className="mt-2 text-[11px] text-neutral-500">{order.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng (COD)' : `Stripe · ${order.paymentStatus || 'unpaid'}`}</p></div></div>
      <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white"><div className="border-b border-black/[0.05] px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Sản phẩm trong đơn</div><div className="divide-y divide-black/[0.05]">{(order.items || []).map((item, index) => <div key={item.id || item.variantId || index} className="flex items-center justify-between gap-3 px-4 py-3"><div className="min-w-0"><p className="truncate text-xs font-medium">{item.name}</p><p className="mt-1 text-[10px] text-neutral-400">SL: {item.quantity} {item.color ? `· ${item.color}` : ''} {item.size ? `· ${item.size}` : ''}</p></div><span className="shrink-0 text-xs font-semibold">{formatCurrency((item.unit_price || item.price || 0) * (item.quantity || 1))}</span></div>)}</div><div className="flex justify-between border-t border-black/[0.05] px-4 py-3.5 text-xs font-semibold"><span>Tổng thanh toán</span><span>{formatCurrency(order.total || 0)}</span></div></div>
      {next.length > 0 && <p className="text-[10px] leading-5 text-neutral-400">Cập nhật trạng thái sẽ ghi vào dữ liệu trình duyệt. Quy tắc demo: {stateLabel[order.status]} → {next.map((item) => stateLabel[item]).join(' / ')}.</p>}
    </div>
  </Modal>
}

export default function OrderManagePage() {
  const seededOrders = useAdminMockStore((state) => state.orders)
  const updateStatus = useAdminMockStore((state) => state.updateOrderStatus)
  const customerOrders = useMockStore((state) => state.orders)
  const updateCustomerOrder = useMockStore((state) => state.updateOrderStatus)
  const orders = useMemo(() => {
    const seededIds = new Set(seededOrders.map((order) => order.id))
    const live = customerOrders.filter((order) => !seededIds.has(order.id)).map((order) => ({ ...order, customer: { ...order.customer, fullName: order.customer?.fullName || order.customer?.name }, status: order.status === 'Chờ giao hàng' ? 'pending' : order.status?.startsWith('Đã thanh toán') ? 'completed' : order.status || 'pending' }))
    return [...live, ...seededOrders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [seededOrders, customerOrders])
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState('all')
  const [order, setOrder] = useState(null)
  const [message, setMessage] = useState('')
  const [nowTs] = useState(() => Date.now())
  const now = new Date(nowTs)
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const cutoff = period === 'today' ? dayStart : period === '7d' ? new Date(now.getTime() - 7 * 86400000) : period === '30d' ? new Date(now.getTime() - 30 * 86400000) : null
  const filtered = orders.filter((item) => (tab === 'all' || item.status === tab) && (!cutoff || new Date(item.createdAt) >= cutoff) && `${item.order_code || item.id} ${item.customer?.fullName} ${item.customer?.email}`.toLowerCase().includes(query.toLowerCase()))
  const update = async (id, status, displayCode) => {
    if (seededOrders.some((item) => item.id === id)) {
      const res = await updateStatus(id, status)
      if (res?.ok === false) {
        setMessage(res.message || 'Không thể cập nhật trạng thái đơn hàng.')
        return
      }
    } else {
      updateCustomerOrder(id, ({ pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', shipping: 'Đang giao', completed: 'Hoàn tất', cancelled: 'Đã hủy' })[status])
    }
    setMessage(`Đã cập nhật ${displayCode || id} · ${stateLabel[status]}. Email thông báo đã được gửi theo cấu hình.`)
  }
  const counter = (id) => id === 'all' ? orders.length : orders.filter((item) => item.status === id).length
  return <>
    <PageHeader title="Quản lý đơn hàng" description="Theo dõi đơn mới, xác nhận xử lý và cập nhật trạng thái giao hàng." action={<span className="inline-flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-[11px] text-neutral-500"><ShoppingBag className="h-3.5 w-3.5" /> {orders.length} đơn trong hệ thống</span>} />
    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4"><div className="rounded-2xl border border-black/[0.05] bg-white p-4"><div className="flex items-center gap-2 text-[10px] text-neutral-400"><Clock3 className="h-3.5 w-3.5 text-amber-500" /> Chờ xác nhận</div><p className="font-display mt-2 text-xl font-semibold">{counter('pending')}</p></div><div className="rounded-2xl border border-black/[0.05] bg-white p-4"><div className="flex items-center gap-2 text-[10px] text-neutral-400"><CircleCheck className="h-3.5 w-3.5 text-blue-500" /> Đã xác nhận</div><p className="font-display mt-2 text-xl font-semibold">{counter('confirmed')}</p></div><div className="rounded-2xl border border-black/[0.05] bg-white p-4"><div className="flex items-center gap-2 text-[10px] text-neutral-400"><Truck className="h-3.5 w-3.5 text-violet-500" /> Đang giao</div><p className="font-display mt-2 text-xl font-semibold">{counter('shipping')}</p></div><div className="rounded-2xl border border-black/[0.05] bg-white p-4"><div className="flex items-center gap-2 text-[10px] text-neutral-400"><PackageCheck className="h-3.5 w-3.5 text-emerald-600" /> Hoàn tất</div><p className="font-display mt-2 text-xl font-semibold">{counter('completed')}</p></div></div>
    {message && <div className="mb-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800"><span>{message}</span><button type="button" onClick={() => setMessage('')} aria-label="Đóng"><Check className="h-4 w-4" /></button></div>}
    <Panel className="overflow-hidden">
      <div className="flex flex-col gap-4 p-4 sm:p-5"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div className="flex flex-1 flex-wrap gap-1 overflow-x-auto">{statuses.map((status) => <button key={status.id} type="button" onClick={() => setTab(status.id)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-[10px] font-medium transition ${tab === status.id ? 'bg-[#111214] text-white' : 'text-neutral-500 hover:bg-neutral-100 hover:text-[#111214]'}`}>{status.label}<span className={`ml-1.5 ${tab === status.id ? 'text-white/55' : 'text-neutral-400'}`}>{counter(status.id)}</span></button>)}</div><div className="flex gap-2"><div className="min-w-[200px] flex-1 sm:flex-none"><SearchField value={query} onChange={setQuery} placeholder="Mã đơn, tên khách hàng..." /></div><select aria-label="Lọc theo khoảng thời gian" value={period} onChange={(event) => setPeriod(event.target.value)} className="h-10 rounded-xl border border-black/[0.08] bg-white px-2.5 text-[10px] text-neutral-600"><option value="all">Mọi thời điểm</option><option value="today">Hôm nay</option><option value="7d">7 ngày qua</option><option value="30d">30 ngày qua</option></select><IconButton label="Sắp xếp mới nhất"><ArrowDownUp className="h-3.5 w-3.5" /></IconButton></div></div></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left"><thead className="border-y border-black/[0.045] bg-[#f8f9fa] text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400"><tr><th className="px-5 py-3.5">Mã đơn hàng</th><th className="px-3 py-3.5">Khách hàng</th><th className="px-3 py-3.5">Ngày đặt</th><th className="px-3 py-3.5">Thanh toán</th><th className="px-3 py-3.5">Tổng tiền</th><th className="px-3 py-3.5">Trạng thái</th><th className="px-5 py-3.5 text-right">Xem</th></tr></thead><tbody className="divide-y divide-black/[0.045]">{filtered.map((item) => <tr key={item.id} className="text-[11px] hover:bg-neutral-50/70"><td className="px-5 py-4 font-semibold">{item.order_code || item.id}</td><td className="px-3 py-4"><p className="font-medium">{item.customer?.fullName || 'Khách mua hàng'}</p><p className="mt-1 text-[10px] text-neutral-400">{item.customer?.email}</p></td><td className="px-3 py-4 text-neutral-500">{shortDate(item.createdAt)}</td><td className="px-3 py-4"><span className="rounded-lg bg-[#f4f5f6] px-2 py-1 text-[10px]">{item.paymentMethod === 'cod' ? 'COD' : 'Stripe'}</span></td><td className="px-3 py-4 font-semibold">{formatCurrency(item.total || 0)}</td><td className="px-3 py-4"><StatusBadge status={item.status} /></td><td className="px-5 py-4 text-right"><IconButton label="Xem chi tiết đơn" onClick={() => setOrder(item)}><Eye className="h-3.5 w-3.5" /></IconButton></td></tr>)}</tbody></table>{filtered.length === 0 && <EmptyState title="Không tìm thấy đơn hàng" description="Thay đổi từ khóa hoặc bộ lọc trạng thái để xem kết quả khác." />}</div>
      <div className="flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5 text-[10px] text-neutral-400"><span>Hiển thị {filtered.length} / {orders.length} đơn hàng</span><span>Dữ liệu mock dùng để xem trước luồng quản trị</span></div>
    </Panel>
    {order && <OrderDetail order={order} onClose={() => setOrder(null)} onUpdate={update} />}
  </>
}
