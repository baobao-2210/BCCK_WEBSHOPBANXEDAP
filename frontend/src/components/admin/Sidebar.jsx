import { Bike, HelpCircle, LayoutDashboard, Package, ShoppingBag, Users } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Sản phẩm', icon: Package },
  { to: '/admin/orders', label: 'Đơn hàng', icon: ShoppingBag },
  { to: '/admin/users', label: 'Người dùng', icon: Users },
  { to: '/admin/faqs', label: 'Chatbot / FAQ', icon: HelpCircle },
]

export default function Sidebar() {
  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 bg-slate-900 text-slate-200">
      <div className="flex h-16 items-center gap-2 border-b border-slate-800 px-5">
        <Bike className="h-6 w-6 text-emerald-400" />
        <Link to="/admin" className="text-base font-bold text-white">
          Velozone Admin
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
      <div className="border-t border-slate-800 p-4 text-xs">
        <Link to="/" className="text-emerald-400 hover:underline">
          ← Về trang khách hàng
        </Link>
      </div>
    </aside>
  )
}
