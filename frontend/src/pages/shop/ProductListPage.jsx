import { useState } from 'react'
import Pagination from '@/components/common/Pagination'
import ProductFilter from '@/components/product/ProductFilter'

export default function ProductListPage() {
  const [filters, setFilters] = useState({ search: '', page: 1 })

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      <div className="lg:col-span-1">
        <ProductFilter filters={filters} onChange={setFilters} />
      </div>
      <div className="lg:col-span-3">
        <h1 className="text-xl font-bold text-slate-900">Danh sách xe đạp</h1>
        <p className="mt-2 text-sm text-slate-500">
          TODO (FE 1): Gọi <code>GET /api/v1/products</code> và render <code>ProductCard</code>.
        </p>
        <Pagination page={filters.page} total={0} onPageChange={(p) => setFilters({ ...filters, page: p })} />
      </div>
    </div>
  )
}
