import { ArrowRight, ArrowUpRight, Bike, CircleDollarSign, Clock3, Package, ShoppingBag, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import RevenueChart from '@/components/admin/RevenueChart'
import StatCard from '@/components/admin/StatCard'
import { EmptyState, PageHeader, Panel, StatusBadge } from '@/components/admin/AdminPrimitives'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const dateText = (value) => new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit' }).format(new Date(value))

export default function DashboardPage() {
  const orders = useAdminMockStore((state) => state.orders)
  const users = useAdminMockStore((state) => state.users)
  const products = useMockStore((state) => state.products)
  const paidOrders = orders.filter((order) => ['completed', 'shipping', 'confirmed'].includes(order.status))
  const revenue = paidOrders.reduce((sum, order) => sum + (order.total || 0), 0)
  const pending = orders.filter((order) => order.status === 'pending').length
  const lowStock = products.flatMap((product) => (product.variants || []).map((variant) => ({ ...variant, product }))).filter((variant) => variant.stock <= 6)
  const sellCounts = orders.flatMap((order) => order.items || []).reduce((acc, item) => {
    const key = item.productId || item.name
    const existing = acc.find((row) => row.key === key)
    if (existing) existing.count += item.quantity || 1
    else acc.push({ key, name: item.name, count: item.quantity || 1 })
    return acc
  }, []).sort((a, b) => b.count - a.count).slice(0, 4)

  return <>
    <PageHeader title="Chào buổi sáng, VeloZone 👋" description="Đây là những gì đang diễn ra tại cửa hàng của bạn hôm nay." action={<span className="inline-flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-[11px] text-neutral-500"><Clock3 className="h-3.5 w-3.5" /> Thứ Ba, 16/12/2026</span>} />
    <div className="grid grid-cols-2 gap-3.5 xl:grid-cols-4">
      <StatCard label="Doanh thu đã ghi nhận" value={formatCurrency(revenue)} hint="Từ đơn đã xác nhận trở đi" icon={CircleDollarSign} tone="lime" trend="12,8%" />
      <StatCard label="Đơn hàng mới" value={orders.length.toString().padStart(2, '0')} hint={`${pending} đơn chờ xác nhận`} icon={ShoppingBag} tone="ice" trend="8,2%" />
      <StatCard label="Khách hàng" value={users.length.toString().padStart(2, '0')} hint="Tài khoản trong hệ thống" icon={Users} tone="sage" trend="5,4%" />
      <StatCard label="Cần bổ sung hàng" value={lowStock.length.toString().padStart(2, '0')} hint="Biến thể còn tối đa 6 sản phẩm" icon={Package} tone="peach" trend="-2" />
    </div>

    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,.9fr)]">
      <RevenueChart />
      <Panel className="overflow-hidden">
        <div className="flex items-start justify-between px-5 pt-5 sm:px-6 sm:pt-6"><div><p className="text-[11px] font-medium text-neutral-500">Cần bạn chú ý</p><h2 className="font-display mt-1 text-base font-semibold">Tồn kho thấp</h2></div><Link to="/admin/products" className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-50 hover:text-[#111214]" aria-label="Quản lý tồn kho"><ArrowUpRight className="h-4 w-4" /></Link></div>
        {lowStock.length ? <div className="mt-3 divide-y divide-black/[0.05]">{lowStock.slice(0, 5).map((variant) => <div key={variant.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-6"><div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f3f4f5] p-1.5"><img src={variant.product.images?.[0]?.image_url} alt="" className="h-full w-full object-contain" /></div><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{variant.product.name}</p><p className="mt-1 truncate text-[10px] text-neutral-400">SKU {variant.sku}</p></div><span className={`shrink-0 text-xs font-semibold ${variant.stock <= 3 ? 'text-rose-600' : 'text-amber-600'}`}>{variant.stock} còn</span></div>)}</div> : <EmptyState title="Kho đang ổn định" description="Tất cả biến thể đều đủ số lượng." />}
        <Link to="/admin/products" className="flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5 text-[11px] font-semibold text-[#111214] hover:bg-neutral-50 sm:px-6">Xem quản lý sản phẩm <ArrowRight className="h-3.5 w-3.5" /></Link>
      </Panel>
    </div>

    <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(280px,.8fr)]">
      <Panel className="overflow-hidden">
        <div className="flex items-center justify-between px-5 py-5 sm:px-6"><div><p className="text-[11px] font-medium text-neutral-500">Hoạt động gần đây</p><h2 className="font-display mt-1 text-base font-semibold">Đơn hàng mới nhất</h2></div><Link to="/admin/orders" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500 transition hover:text-[#111214]">Tất cả đơn hàng <ArrowRight className="h-3.5 w-3.5" /></Link></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[610px] text-left"><thead className="bg-[#f8f9fa] text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400"><tr><th className="px-5 py-3 sm:px-6">Mã đơn hàng</th><th className="px-3 py-3">Khách hàng</th><th className="px-3 py-3">Ngày đặt</th><th className="px-3 py-3">Tổng tiền</th><th className="px-5 py-3 text-right sm:px-6">Trạng thái</th></tr></thead><tbody className="divide-y divide-black/[0.04]">{orders.slice(0, 5).map((order) => <tr key={order.id} className="text-[11px] hover:bg-[#fcfcfc]"><td className="px-5 py-3.5 font-semibold text-[#111214] sm:px-6">{order.id}</td><td className="px-3 py-3.5"><span className="block font-medium">{order.customer?.fullName || 'Khách hàng'}</span><span className="mt-0.5 block text-[10px] text-neutral-400">{order.customer?.email}</span></td><td className="px-3 py-3.5 text-neutral-500">{dateText(order.createdAt)}</td><td className="px-3 py-3.5 font-medium">{formatCurrency(order.total)}</td><td className="px-5 py-3.5 text-right sm:px-6"><StatusBadge status={order.status} /></td></tr>)}</tbody></table></div>
      </Panel>
      <Panel className="overflow-hidden">
        <div className="flex items-center justify-between px-5 py-5 sm:px-6"><div><p className="text-[11px] font-medium text-neutral-500">Sản phẩm được quan tâm</p><h2 className="font-display mt-1 text-base font-semibold">Bán chạy tuần này</h2></div><Bike className="h-4 w-4 text-neutral-400" /></div>
        {sellCounts.length ? <div className="divide-y divide-black/[0.05]">{sellCounts.map((row, index) => <div key={row.key} className="flex items-center gap-3 px-5 py-3.5 sm:px-6"><span className={`font-display flex h-8 w-8 items-center justify-center rounded-xl text-xs font-semibold ${index === 0 ? 'bg-[#d9f95f]' : 'bg-[#f3f4f5] text-neutral-500'}`}>{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1 truncate text-xs font-medium">{row.name}</span><span className="text-[10px] text-neutral-400">{row.count} đã bán</span></div>)}</div> : <EmptyState title="Chưa có dữ liệu bán hàng" description="Sản phẩm bán ra sẽ hiển thị ở đây." />}
        <Link to="/admin/products" className="flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5 text-[11px] font-semibold text-[#111214] hover:bg-neutral-50 sm:px-6">Khám phá danh mục <ArrowRight className="h-3.5 w-3.5" /></Link>
      </Panel>
    </div>
    <div className="mt-5 flex flex-col gap-3 rounded-[18px] border border-[#111214]/[0.06] bg-[#eaf5ad]/55 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold">Tất cả đang trên đà tốt</p><p className="mt-1 text-[11px] text-neutral-600">Có {pending} đơn mới cần xác nhận và {lowStock.length} biến thể sắp hết hàng.</p></div><Link to="/admin/orders" className="inline-flex items-center gap-2 self-start rounded-lg bg-[#111214] px-3.5 py-2.5 text-[10px] font-semibold text-white transition hover:bg-black sm:self-auto">Xử lý công việc <ArrowRight className="h-3.5 w-3.5" /></Link></div>
  </>
}
