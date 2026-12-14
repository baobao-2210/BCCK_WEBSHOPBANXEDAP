import { ArrowRight, Bike, MessageSquare, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-8 text-white sm:p-12">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            <Bike className="h-4 w-4" /> BikeShop — E-commerce Xe Đạp
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Khám phá chiếc xe đạp phù hợp nhất với hành trình của bạn
          </h1>
          <p className="mt-3 text-sm text-emerald-50 sm:text-base">
            Xe đạp địa hình, xe đạp đua, xe đi phố và xe trẻ em chính hãng. Tích hợp thanh toán
            Stripe và Chatbot AI tư vấn theo chiều cao &amp; ngân sách.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              Xem tất cả xe đạp <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <Truck className="h-6 w-6 text-emerald-600" />
          <h2 className="mt-3 font-semibold text-slate-900">Giao hàng toàn quốc</h2>
          <p className="mt-1 text-sm text-slate-500">Miễn phí vận chuyển cho đơn hàng từ 5.000.000đ.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <ShieldCheck className="h-6 w-6 text-emerald-600" />
          <h2 className="mt-3 font-semibold text-slate-900">Thanh toán an toàn Stripe</h2>
          <p className="mt-1 text-sm text-slate-500">Xác nhận tự động qua Webhook &amp; biên lai Mailtrap.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <MessageSquare className="h-6 w-6 text-emerald-600" />
          <h2 className="mt-3 font-semibold text-slate-900">Chatbot AI tư vấn 24/7</h2>
          <p className="mt-1 text-sm text-slate-500">Gợi ý size khung, dòng xe đúng nhu cầu và ngân sách.</p>
        </div>
      </section>
    </div>
  )
}
