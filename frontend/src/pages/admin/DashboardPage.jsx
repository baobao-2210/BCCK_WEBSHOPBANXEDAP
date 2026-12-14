import RevenueChart from '@/components/admin/RevenueChart'
import StatCard from '@/components/admin/StatCard'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Tổng doanh thu" value="0 ₫" hint="TODO: GET /api/v1/admin/dashboard" />
        <StatCard label="Tổng đơn hàng" value="0" />
        <StatCard label="Khách hàng mới" value="0" />
        <StatCard label="Cảnh báo hết hàng" value="0" />
      </div>
      <RevenueChart />
    </div>
  )
}
