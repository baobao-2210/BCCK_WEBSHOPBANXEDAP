const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <p>© {CURRENT_YEAR} BikeShop — Cửa hàng Xe Đạp Trực Tuyến.</p>
        <p>Laravel REST API · ReactJS · MySQL 8</p>
      </div>
    </footer>
  )
}
