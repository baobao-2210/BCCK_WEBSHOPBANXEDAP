import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronRight,
  Crown,
  Download,
  Folder,
  List,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  TrendingUp,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState, Modal, PrimaryButton, SecondaryButton, StatusBadge } from '@/components/admin/AdminPrimitives'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const PERIOD_PRESETS = {
  week: {
    id: 'week',
    label: '10–16 Thg 12, 2026',
    shortLabel: 'Tuần này',
    activityTotal: 148,
    activityUnit: 'đơn',
    activityDays: [
      { day: 'T2', value: 14, label: '14 đơn' },
      { day: 'T3', value: 19, label: '19 đơn' },
      { day: 'T4', value: 17, label: '17 đơn' },
      { day: 'T5', value: 23, label: '23 đơn' },
      { day: 'T6', value: 34, label: '34 đơn' },
      { day: 'T7', value: 22, label: '22 đơn' },
      { day: 'CN', value: 19, label: '19 đơn' },
    ],
    defaultActiveBar: 4,
    trendScale: 1,
    growthText: '+12,8%',
    waveSeries: [
      { day: 'T2', value: 3.1, label: '3,10 tr' },
      { day: 'T3', value: 5.4, label: '5,40 tr' },
      { day: 'T4', value: 4.2, label: '4,20 tr' },
      { day: 'T5', value: 7.1, label: '7,10 tr' },
      { day: 'T6', value: 4.8, label: '4,80 tr' },
      { day: 'T7', value: 6.3, label: '6,30 tr' },
      { day: 'CN', value: 8.6, label: '8,60 tr' },
    ],
    defaultActiveWave: 3,
  },
  month: {
    id: 'month',
    label: 'Tháng 12, 2026',
    shortLabel: 'Tháng này',
    activityTotal: 542,
    activityUnit: 'đơn',
    activityDays: [
      { day: 'T2', value: 58, label: '58 đơn' },
      { day: 'T3', value: 72, label: '72 đơn' },
      { day: 'T4', value: 64, label: '64 đơn' },
      { day: 'T5', value: 88, label: '88 đơn' },
      { day: 'T6', value: 106, label: '106 đơn' },
      { day: 'T7', value: 82, label: '82 đơn' },
      { day: 'CN', value: 72, label: '72 đơn' },
    ],
    defaultActiveBar: 4,
    trendScale: 3.2,
    growthText: '+18,4%',
    waveSeries: [
      { day: 'T2', value: 11.2, label: '11,2 tr' },
      { day: 'T3', value: 14.8, label: '14,8 tr' },
      { day: 'T4', value: 12.6, label: '12,6 tr' },
      { day: 'T5', value: 19.4, label: '19,4 tr' },
      { day: 'T6', value: 16.2, label: '16,2 tr' },
      { day: 'T7', value: 21.5, label: '21,5 tr' },
      { day: 'CN', value: 24.8, label: '24,8 tr' },
    ],
    defaultActiveWave: 3,
  },
  year: {
    id: 'year',
    label: 'Cả năm 2026',
    shortLabel: 'Năm 2026',
    activityTotal: 4280,
    activityUnit: 'đơn',
    activityDays: [
      { day: 'T2', value: 420, label: '420 đơn' },
      { day: 'T3', value: 540, label: '540 đơn' },
      { day: 'T4', value: 610, label: '610 đơn' },
      { day: 'T5', value: 690, label: '690 đơn' },
      { day: 'T6', value: 840, label: '840 đơn' },
      { day: 'T7', value: 630, label: '630 đơn' },
      { day: 'CN', value: 550, label: '550 đơn' },
    ],
    defaultActiveBar: 4,
    trendScale: 18.5,
    growthText: '+31,2%',
    waveSeries: [
      { day: 'T2', value: 62, label: '62 tr' },
      { day: 'T3', value: 78, label: '78 tr' },
      { day: 'T4', value: 71, label: '71 tr' },
      { day: 'T5', value: 98, label: '98 tr' },
      { day: 'T6', value: 86, label: '86 tr' },
      { day: 'T7', value: 112, label: '112 tr' },
      { day: 'CN', value: 128, label: '128 tr' },
    ],
    defaultActiveWave: 3,
  },
}

const SPOTLIGHT_BARS = [
  16, 18, 22, 20, 26, 28, 24, 30, 32, 28, 35, 38, 36, 40, 44, 42, 47, 50, 48, 54, 56, 52, 60, 64,
]

const dateText = (value) =>
  new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit' }).format(new Date(value))

function formatMillionsSplit(amount) {
  const millions = amount / 1_000_000
  const fixed = millions.toFixed(2).replace('.', ',')
  const [whole, decimals] = fixed.split(',')
  return { whole, decimals }
}

function buildSmoothPath(points) {
  if (points.length < 2) return ''
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cpX = (p0.x + p1.x) / 2
    d += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
}

export default function DashboardPage() {
  const orders = useAdminMockStore((state) => state.orders)
  const users = useAdminMockStore((state) => state.users)
  const dashboard = useAdminMockStore((state) => state.dashboard)
  const adminProducts = useAdminMockStore((state) => state.adminProducts)
  const storeProducts = useMockStore((state) => state.products)
  const products = adminProducts.length > 0 ? adminProducts : storeProducts
  const siteConfig = useMockStore((state) => state.siteConfig)
  const showToast = useMockStore((state) => state.showToast)

  const [periodKey, setPeriodKey] = useState('week')
  const [todayPrefix] = useState(() => new Date().toISOString().slice(0, 10))
  const [periodMenuOpen, setPeriodMenuOpen] = useState(false)
  const [spotlightIdx, setSpotlightIdx] = useState(0)
  const [activeBarIdx, setActiveBarIdx] = useState(4)
  const [activeWaveIdx, setActiveWaveIdx] = useState(3)
  const [searchOpen, setSearchOpen] = useState(false)
  const [quickQuery, setQuickQuery] = useState('')
  const [reportOpen, setReportOpen] = useState(false)

  const period = PERIOD_PRESETS[periodKey]
  const slides = siteConfig.heroSlides?.length
    ? siteConfig.heroSlides
    : [
        {
          id: 'fallback-1',
          title: 'Homesheel',
          subtitle: 'TRAILBLAZER B1',
          image: '/clean/homesheel-b1.png',
          productSlug: 'homesheel-b1-trailblazer',
        },
      ]
  const currentSlide = slides[spotlightIdx % slides.length]

  const metrics = useMemo(() => {
    const paidOrders = orders.filter((order) =>
      ['completed', 'shipping', 'confirmed'].includes(order.status)
    )
    const fallbackRevenue = paidOrders.reduce((sum, order) => sum + (order.total || 0), 0)
    const rawRevenue =
      dashboard && dashboard.total_revenue !== undefined
        ? Number(dashboard.total_revenue)
        : fallbackRevenue
    const scaledRevenue = Math.round(rawRevenue * period.trendScale)
    const todayOrders = orders.filter((order) => String(order.createdAt).startsWith(todayPrefix))
    const todayRevenue =
      todayOrders.reduce((sum, order) => sum + (order.total || 0), 0) || rawRevenue / 3

    const onlineCount = orders.filter((order) => order.paymentMethod !== 'cod').length
    const onlinePct = orders.length ? Math.round((onlineCount / orders.length) * 100) : 72
    const codPct = Math.max(0, 100 - onlinePct)

    // Group products dynamically by real category (supports both API & mock categories)
    const catMap = new Map()
    for (const item of products) {
      const id = item.category || 'other'
      const label = item.categoryName || id
      const v = item.variants?.[0]
      const price = v?.sale_price > 0 ? v.sale_price : v?.price || 0
      const prev = catMap.get(id) || { id, label, count: 0, value: 0 }
      catMap.set(id, {
        id,
        label,
        count: prev.count + 1,
        value: prev.value + (price || 1),
      })
    }

    const sortedCats = [...catMap.values()].sort((a, b) => b.value - a.value)
    while (sortedCats.length < 3) {
      sortedCats.push({ id: `empty-${sortedCats.length}`, label: 'Khác', count: 0, value: 0 })
    }
    const rawShares = sortedCats.slice(0, 3)

    const totalShareVal = Math.max(
      1,
      rawShares.reduce((sum, item) => sum + item.value, 0)
    )
    const primaryPct = Math.round((rawShares[0].value / totalShareVal) * 100)
    const secondaryPct = Math.round((rawShares[1].value / totalShareVal) * 100)
    const tertiaryPct = Math.max(0, 100 - primaryPct - secondaryPct)
    const categoryMix = [
      { ...rawShares[0], pct: primaryPct },
      { ...rawShares[1], pct: secondaryPct },
      { ...rawShares[2], pct: tertiaryPct },
    ]

    const lowStock = products
      .flatMap((product) => (product.variants || []).map((variant) => ({ ...variant, product })))
      .filter((variant) => variant.stock <= 5)

    const pendingCount =
      dashboard?.orders_by_status?.pending !== undefined
        ? Number(dashboard.orders_by_status.pending)
        : orders.filter((order) => order.status === 'pending').length
    const netCompletedRevenue = Math.round(scaledRevenue * 0.84)

    return {
      rawRevenue,
      scaledRevenue,
      netCompletedRevenue,
      todayRevenue,
      onlinePct,
      codPct,
      categoryMix,
      lowStock,
      pendingCount,
    }
  }, [orders, products, period.trendScale, dashboard, todayPrefix])

  const filteredOrders = useMemo(() => {
    const q = quickQuery.trim().toLowerCase()
    if (!q) return orders.slice(0, 5)
    return orders
      .filter((order) =>
        `${order.order_code || order.id} ${order.customer?.fullName || ''} ${order.customer?.email || ''}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 5)
  }, [orders, quickQuery])

  const maxActivity = Math.max(...period.activityDays.map((item) => item.value), 1)

  const waveGeometry = useMemo(() => {
    const width = 340
    const height = 112
    const padX = 16
    const padTop = 26
    const padBottom = 10
    const values = period.waveSeries.map((item) => item.value)
    const maxV = Math.max(...values, 1)
    const minV = Math.min(...values, 0)
    const range = Math.max(maxV - minV, 1)

    const points = period.waveSeries.map((item, idx) => {
      const x = padX + (idx * (width - padX * 2)) / (period.waveSeries.length - 1)
      const normalized = (item.value - minV) / range
      const y = height - padBottom - normalized * (height - padTop - padBottom)
      return { x, y, ...item }
    })

    const linePath = buildSmoothPath(points)
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`
    return { width, height, points, linePath, areaPath }
  }, [period.waveSeries])

  const safeWaveIdx = Math.min(activeWaveIdx, waveGeometry.points.length - 1)
  const activeWavePoint = waveGeometry.points[safeWaveIdx]
  const totalSplit = formatMillionsSplit(metrics.scaledRevenue)
  const paidSplit = formatMillionsSplit(metrics.netCompletedRevenue)
  const todaySplit = formatMillionsSplit(metrics.todayRevenue)

  const handleSelectPeriod = (nextKey) => {
    setPeriodKey(nextKey)
    setActiveBarIdx(PERIOD_PRESETS[nextKey].defaultActiveBar)
    setActiveWaveIdx(PERIOD_PRESETS[nextKey].defaultActiveWave)
    setPeriodMenuOpen(false)
  }

  const handleDownloadReport = () => {
    const summary = {
      brand: siteConfig.brandName,
      period: period.label,
      generatedAt: new Date().toISOString(),
      revenueVND: metrics.scaledRevenue,
      totalOrders: orders.length,
      pendingOrders: metrics.pendingCount,
      totalProducts: products.length,
      totalUsers: users.length,
      lowStockVariants: metrics.lowStock.length,
    }
    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `velozone-report-${periodKey}.json`
    link.click()
    URL.revokeObjectURL(url)
    setReportOpen(false)
    showToast(`Đã xuất báo cáo Velozone (${period.shortLabel})`)
  }

  return (
    <div className="space-y-5">
      {/* HEADER BAR — Reference Breadcrumb + Airy Display Title + Pill Action Controls */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
            <Link to="/" className="inline-flex items-center gap-1.5 transition hover:text-[#111214]">
              <Folder className="h-3.5 w-3.5 text-neutral-400" />
              <span>Trang chủ</span>
            </Link>
            <span aria-hidden="true">→</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#111214]">
              <Folder className="h-3.5 w-3.5 text-[#727CF8]" />
              <span>Bảng điều khiển</span>
            </span>
          </div>

          <h1 className="font-display mt-2 text-[32px] font-normal leading-[1.08] tracking-[-0.03em] text-[#111214] sm:text-[42px]">
            Velozone Dashboard
          </h1>
        </div>

        {/* Right Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {searchOpen ? (
            <div className="flex h-10 items-center gap-2 rounded-full border border-black/[0.07] bg-white px-3.5 shadow-sm">
              <Search className="h-3.5 w-3.5 text-neutral-400" />
              <input
                type="search"
                autoFocus
                value={quickQuery}
                onChange={(event) => setQuickQuery(event.target.value)}
                placeholder="Lọc mã đơn, khách hàng..."
                className="w-40 bg-transparent text-xs text-[#111214] outline-none placeholder:text-neutral-400"
              />
              <button
                type="button"
                onClick={() => {
                  setQuickQuery('')
                  setSearchOpen(false)
                }}
                aria-label="Đóng tìm kiếm nhanh"
                className="text-neutral-400 hover:text-[#111214]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm nhanh trên bảng điều khiển"
              title="Tìm nhanh"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.05] bg-white/85 text-[#4B5563] transition hover:bg-white hover:text-[#111214]"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setSpotlightIdx((idx) => (idx + 1) % slides.length)}
            aria-label="Chuyển mẫu xe nổi bật"
            title="Chuyển mẫu xe nổi bật"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.05] bg-white/85 text-[#4B5563] transition hover:bg-white hover:text-[#111214]"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          {/* Date Range Picker Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPeriodMenuOpen((v) => !v)}
              aria-expanded={periodMenuOpen}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-black/[0.05] bg-white/90 px-4 text-xs font-medium text-[#111214] transition hover:bg-white"
            >
              <Calendar className="h-3.5 w-3.5 text-[#727CF8]" />
              <span>{period.label}</span>
              <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
            </button>

            {periodMenuOpen && (
              <div className="absolute right-0 top-12 z-40 w-52 rounded-[20px] border border-black/[0.06] bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(17,18,20,0.22)]">
                {Object.values(PERIOD_PRESETS).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPeriod(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                      item.id === periodKey
                        ? 'bg-[#111214] font-semibold text-white'
                        : 'text-[#374151] hover:bg-[#F3F5F9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.id === periodKey && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D9F95F]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/admin/products"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.05] bg-white/90 px-4 text-xs font-medium text-[#111214] transition hover:bg-[#FBF094]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Thêm sản phẩm</span>
          </Link>

          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.05] bg-white/90 px-4 text-xs font-medium text-[#111214] transition hover:bg-[#111214] hover:text-white"
          >
            <span>Tạo báo cáo</span>
          </button>
        </div>
      </div>

      {/* MAIN REFERENCE BENTO GRID — 5 Harmonized Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* CARD 1: LEFT TALL VELOZONE SPOTLIGHT (Replaces "Pro Version" + 3D Crystal) */}
        <article className="admin-spotlight relative flex flex-col justify-between overflow-hidden rounded-[30px] p-5 sm:p-6 lg:col-span-4">
          {/* Ambient Editorial Glow echoing Velozone Hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-16 h-48 w-48 rounded-full bg-[#727CF8]/22 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 bottom-36 h-40 w-40 rounded-full bg-[#EE8964]/20 blur-3xl"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-[17px] font-medium tracking-tight text-[#111214]">
                Velozone Spotlight
              </h2>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6070]">
                {currentSlide.subtitle || 'TRAILBLAZER B1'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSpotlightIdx((idx) => (idx + 1) % slides.length)}
              aria-label="Xem mẫu xe tiếp theo"
              title="Đổi mẫu xe nổi bật"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#111214] shadow-sm transition hover:rotate-90 hover:bg-[#111214] hover:text-[#D9F95F]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center Flagship Bicycle Cutout on Studio Pedestal */}
          <div className="relative z-10 my-5 flex flex-1 flex-col items-center justify-center">
            <div className="relative flex w-full items-center justify-center px-2">
              <img
                key={currentSlide.image}
                src={currentSlide.image}
                alt={`${currentSlide.title} ${currentSlide.subtitle || ''}`}
                width={420}
                height={290}
                className="max-h-[210px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(24,28,48,0.16)] transition-transform duration-300 hover:scale-[1.03] sm:max-h-[235px]"
              />
            </div>

            {/* Studio Pedestal Shadow */}
            <div
              aria-hidden="true"
              className="hero-bike-shadow -mt-2 h-5 w-[72%] rounded-full"
            />

            {/* Slide Switcher Dots */}
            <div className="mt-3 flex items-center gap-1.5" role="tablist" aria-label="Chọn mẫu xe">
              {slides.map((slide, idx) => {
                const active = idx === spotlightIdx % slides.length
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${slide.title} — ${slide.subtitle || idx + 1}`}
                    onClick={() => setSpotlightIdx(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      active ? 'w-6 bg-[#111214]' : 'w-2 bg-[#111214]/25 hover:bg-[#111214]/50'
                    }`}
                  />
                )
              })}
            </div>
          </div>

          {/* Bottom Frosted Sub-Card (Matches "Advantages" Card) */}
          <div className="relative z-10 rounded-[24px] border border-white/80 bg-white/65 p-4 backdrop-blur-md">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-display truncate text-[17px] font-medium text-[#111214]">
                  {currentSlide.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#5F6472]">
                  Hiệu suất bán hàng trên trang chủ
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#D9F95F] px-2.5 py-1 text-[10px] font-semibold text-[#111214]">
                <Crown className="h-3 w-3" />
                Top #1
              </span>
            </div>

            {/* Mini Sparkline + Rising Micro-Bars (Exact Reference Signature) */}
            <div className="relative mt-4 h-[74px] w-full">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 flex h-[54px] items-end justify-between gap-[3px]"
              >
                {SPOTLIGHT_BARS.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-t-full bg-gradient-to-t from-[#111214]/[0.03] to-[#727CF8]/22"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <svg
                viewBox="0 0 280 72"
                preserveAspectRatio="none"
                className="relative z-10 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 4 56 C 46 52, 68 38, 108 42 C 150 46, 178 24, 218 26 C 242 27, 258 14, 274 10"
                  fill="none"
                  stroke="#111214"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="4" cy="56" r="2.8" fill="#111214" />
                <circle cx="274" cy="10" r="3.4" fill="#111214" />
                <circle cx="274" cy="10" r="7.5" fill="#727CF8" fillOpacity="0.22" />
              </svg>

              {/* Centered Pill CTA overlapping sparkline bottom */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center">
                <Link
                  to="/admin/products"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-medium text-[#111214] shadow-[0_10px_24px_-10px_rgba(17,18,20,0.3)] transition hover:-translate-y-0.5"
                >
                  <span>Quản lý sản phẩm</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111214] text-[#FBF094] transition group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <p className="relative z-10 mt-3.5 text-center text-[11px] text-[#5B6070]">
            Hiển thị đồng bộ cùng <strong className="font-semibold text-[#111214]">Velozone Hero</strong>
          </p>
        </article>

        {/* RIGHT 8 COLUMNS — Two Balanced Rows of Bento Cards */}
        <div className="flex flex-col gap-4 lg:col-span-8 lg:gap-5">
          {/* TOP RIGHT ROW: Activity Bar Card + Revenue & Sage Summary Split Card */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
            {/* CARD 2: HOẠT ĐỘNG ĐƠN HÀNG (Matches "Activity" Bar Chart Card) */}
            <article className="admin-card flex flex-col justify-between rounded-[30px] p-5 sm:p-6 md:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[17px] font-medium tracking-tight text-[#111214]">
                  Hoạt động
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setPeriodKey((curr) =>
                        curr === 'week' ? 'month' : curr === 'month' ? 'year' : 'week'
                      )
                    }
                    aria-label="Đổi kỳ thống kê"
                    title="Đổi kỳ thống kê"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563] transition hover:bg-[#111214] hover:text-white"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    to="/admin/orders"
                    aria-label="Xem tất cả đơn hàng"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563] transition hover:bg-[#111214] hover:text-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-[11px] text-[#6B7280]">Đơn xử lý {period.shortLabel.toLowerCase()}</p>
                <p className="font-display mt-1 text-[34px] font-normal leading-none tracking-[-0.03em] text-[#111214] tabular-nums">
                  {period.activityTotal}
                  <span className="ml-1 text-[17px] font-normal text-[#8A909B]">
                    {period.activityUnit}
                  </span>
                </p>
              </div>

              {/* 7 Vertical Rounded Pill Bars */}
              <div className="mt-6 grid h-[138px] grid-cols-7 items-end gap-2">
                {period.activityDays.map((bar, idx) => {
                  const isActive = idx === activeBarIdx
                  const pct = Math.max(22, Math.round((bar.value / maxActivity) * 100))
                  return (
                    <button
                      key={bar.day}
                      type="button"
                      onClick={() => setActiveBarIdx(idx)}
                      onMouseEnter={() => setActiveBarIdx(idx)}
                      aria-label={`${bar.day}: ${bar.label}`}
                      className="group relative flex h-full flex-col items-center justify-end focus:outline-none"
                    >
                      {isActive && (
                        <span className="mb-1.5 whitespace-nowrap rounded-full bg-[#D9F95F] px-2 py-0.5 text-[10px] font-semibold text-[#111214] shadow-sm">
                          {bar.label}
                        </span>
                      )}
                      <span
                        className={`w-full max-w-[34px] rounded-[12px] transition-all duration-200 ${
                          isActive
                            ? 'bg-[#D9F95F] shadow-[0_8px_18px_-8px_rgba(164,196,24,0.85)]'
                            : 'bg-[#F1F3F6] group-hover:bg-[#E7EEF9]'
                        }`}
                        style={{ height: `${Math.round(pct * 0.72)}%` }}
                      />
                      <span
                        className={`mt-2 text-[10px] font-medium ${
                          isActive ? 'font-semibold text-[#111214]' : 'text-[#8A909B]'
                        }`}
                      >
                        {bar.day}
                      </span>
                    </button>
                  )
                })}
              </div>
            </article>

            {/* CARD 3: DOANH THU & KÊNH THANH TOÁN + MINT-SAGE CARD (Matches Virtual Cards + VISA Card) */}
            <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-[1.24fr_0.92fr] md:col-span-7">
              {/* Left White Revenue Card */}
              <article className="admin-card flex flex-col justify-between rounded-[30px] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[17px] font-medium tracking-tight text-[#111214]">
                    Kênh doanh thu
                  </h2>
                  <Link
                    to="/admin/orders"
                    aria-label="Danh sách giao dịch"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563] transition hover:bg-[#111214] hover:text-white"
                  >
                    <List className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-3">
                  <p className="text-[11px] text-[#6B7280]">Tổng doanh thu ghi nhận</p>
                  <p className="font-display mt-1 text-[32px] font-normal leading-none tracking-[-0.03em] text-[#111214] tabular-nums">
                    {totalSplit.whole}
                    <span className="text-[#8A909B]">,{totalSplit.decimals}</span>
                    <span className="ml-1 text-base font-normal text-[#8A909B]">tr ₫</span>
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#4B5563]">
                    <TrendingUp className="h-3.5 w-3.5 text-[#5ECBC6]" />
                    <span>{period.growthText} so với kỳ trước</span>
                  </p>
                </div>

                {/* Payment Split Bars (Matches Dollar 72% / Tether 28%) */}
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-3">
                    <span className="w-[74px] shrink-0 text-[11px] text-[#6B7280]">Thẻ / Online</span>
                    <div className="flex h-9 flex-1 items-center rounded-2xl bg-[#F4F5F8] p-1">
                      <div
                        className="flex h-full items-center rounded-xl bg-[#E7EEF9] px-3 text-xs font-semibold text-[#111214] transition-all duration-300"
                        style={{ width: `${Math.max(30, metrics.onlinePct)}%` }}
                      >
                        {metrics.onlinePct}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-[74px] shrink-0 text-[11px] text-[#6B7280]">Thu hộ COD</span>
                    <div className="flex h-9 flex-1 items-center rounded-2xl bg-[#F4F5F8] p-1">
                      <div
                        className="flex h-full items-center rounded-xl bg-[#EFECE8] px-3 text-xs font-semibold text-[#111214] transition-all duration-300"
                        style={{ width: `${Math.max(28, metrics.codPct)}%` }}
                      >
                        {metrics.codPct}%
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Floating Circular Connector Button (Matches Reference Center ↗ Bridge) */}
              <Link
                to="/admin/orders"
                aria-label="Mở chi tiết doanh thu & đơn hàng"
                title="Xem chi tiết đơn hàng"
                className="absolute left-[57.4%] top-1/2 z-20 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-[#F4F5F9] bg-white text-[#111214] shadow-[0_8px_20px_-8px_rgba(17,18,20,0.3)] transition hover:scale-110 hover:bg-[#111214] hover:text-[#D9F95F] sm:flex"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              {/* Right Mint-Sage Card (Exact Velozone Landing .glass-sage Tone!) */}
              <article className="admin-sage-card flex min-h-[210px] flex-col justify-between rounded-[30px] p-5 text-[#111214] sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#111214]" />
                  <span className="font-display text-xs font-extrabold tracking-[0.06em] text-[#111214]">
                    VELOZONE
                  </span>
                </div>

                <div className="my-4 text-center sm:text-left">
                  <p className="text-[11px] font-medium text-[#2A5940]">Doanh thu hôm nay</p>
                  <p className="font-display mt-1 text-[30px] font-normal leading-none tracking-[-0.03em] text-[#111214] tabular-nums">
                    {todaySplit.whole}
                    <span className="text-[#2A5940]/70">,{todaySplit.decimals}</span>
                    <span className="ml-1 text-sm font-normal text-[#2A5940]/80">tr ₫</span>
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-semibold text-[#111214]/80 tabular-nums">
                  <span>••• 1068</span>
                  <span>12 / 26</span>
                </div>
              </article>
            </div>
          </div>

          {/* BOTTOM RIGHT ROW: Wave Revenue Trend Card + Category Bubble Cluster Card */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-5">
            {/* CARD 4: XU HƯỚNG DOANH THU (Matches "Total Spent" Wave Area Chart Card) */}
            <article className="admin-card flex flex-col justify-between rounded-[30px] p-5 sm:p-6 md:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[17px] font-medium tracking-tight text-[#111214]">
                  Xu hướng doanh thu
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveWaveIdx((idx) => (idx + 1) % waveGeometry.points.length)
                    }
                    aria-label="Chuyển điểm dữ liệu"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563] transition hover:bg-[#111214] hover:text-white"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    to="/admin/orders"
                    aria-label="Mở quản lý đơn hàng"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563] transition hover:bg-[#111214] hover:text-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 items-end gap-4 sm:grid-cols-[152px_1fr]">
                {/* Left KPI & Mini Pill Metrics */}
                <div>
                  <p className="text-[11px] text-[#6B7280]">Đã xác nhận &amp; hoàn tất</p>
                  <p className="font-display mt-1 text-[30px] font-normal leading-none tracking-[-0.03em] text-[#111214] tabular-nums">
                    {paidSplit.whole}
                    <span className="text-[#8A909B]">,{paidSplit.decimals}</span>
                    <span className="ml-1 text-sm font-normal text-[#8A909B]">tr ₫</span>
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-[#525660]">
                    <span className="text-[#EE8964]">↗</span> {metrics.pendingCount} đơn chờ xử lý
                  </p>

                  <div className="mt-4 space-y-2">
                    <Link
                      to="/admin/products"
                      className="flex items-center justify-between rounded-2xl bg-[#F4F5F8] px-3.5 py-2 text-xs transition hover:bg-[#E7EEF9]"
                    >
                      <strong className="font-display text-sm font-semibold text-[#111214] tabular-nums">
                        {String(products.length).padStart(2, '0')}
                      </strong>
                      <span className="text-[11px] text-[#6B7280]">Sản phẩm</span>
                    </Link>
                    <Link
                      to="/admin/users"
                      className="flex items-center justify-between rounded-2xl bg-[#F4F5F8] px-3.5 py-2 text-xs transition hover:bg-[#FBF094]/60"
                    >
                      <strong className="font-display text-sm font-semibold text-[#111214] tabular-nums">
                        {String(users.length).padStart(2, '0')}
                      </strong>
                      <span className="text-[11px] text-[#6B7280]">Khách hàng</span>
                    </Link>
                  </div>
                </div>

                {/* Right Interactive Smooth Wave Chart */}
                <div className="min-w-0">
                  <div className="relative h-[138px] w-full">
                    {/* Floating Lime Highlight Pill */}
                    {activeWavePoint && (
                      <div
                        className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-full bg-[#D9F95F] px-2.5 py-1 text-[10px] font-semibold text-[#111214] shadow-sm transition-all duration-200"
                        style={{
                          left: `${(activeWavePoint.x / waveGeometry.width) * 100}%`,
                        }}
                      >
                        {activeWavePoint.label}
                      </div>
                    )}

                    <svg
                      viewBox={`0 0 ${waveGeometry.width} ${waveGeometry.height}`}
                      preserveAspectRatio="none"
                      className="h-[112px] w-full overflow-visible pt-4"
                      role="img"
                      aria-label={`Biểu đồ xu hướng doanh thu ${period.shortLabel}`}
                    >
                      <defs>
                        <linearGradient id="vz-wave-fill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#727CF8" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#727CF8" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>

                      <path d={waveGeometry.areaPath} fill="url(#vz-wave-fill)" />

                      {activeWavePoint && (
                        <line
                          x1={activeWavePoint.x}
                          y1={activeWavePoint.y}
                          x2={activeWavePoint.x}
                          y2={waveGeometry.height}
                          stroke="#727CF8"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          strokeDasharray="3 4"
                        />
                      )}

                      <path
                        d={waveGeometry.linePath}
                        fill="none"
                        stroke="#111214"
                        strokeOpacity="0.32"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      {waveGeometry.points.map((point, idx) => {
                        const isActive = idx === safeWaveIdx
                        return (
                          <g
                            key={point.day}
                            className="cursor-pointer"
                            onClick={() => setActiveWaveIdx(idx)}
                            onMouseEnter={() => setActiveWaveIdx(idx)}
                          >
                            <circle cx={point.x} cy={point.y} r="12" fill="transparent" />
                            {isActive && (
                              <circle
                                cx={point.x}
                                cy={point.y}
                                r="7"
                                fill="#D9F95F"
                                fillOpacity="0.7"
                              />
                            )}
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r={isActive ? '3.8' : '2.8'}
                              fill={isActive ? '#111214' : '#111214'}
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          </g>
                        )
                      })}
                    </svg>

                    <div className="mt-1 grid grid-cols-7 text-center">
                      {waveGeometry.points.map((point, idx) => (
                        <button
                          key={point.day}
                          type="button"
                          onClick={() => setActiveWaveIdx(idx)}
                          className={`text-[10px] font-medium transition ${
                            idx === safeWaveIdx
                              ? 'font-semibold text-[#111214]'
                              : 'text-[#8A909B] hover:text-[#111214]'
                          }`}
                        >
                          {point.day}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 5: CƠ CẤU DANH MỤC (Matches "Contract Type" Aqua Overlapping Bubble Cluster) */}
            <article className="admin-card flex flex-col justify-between rounded-[30px] p-5 sm:p-6 md:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[17px] font-medium tracking-tight text-[#111214]">
                  Cơ cấu danh mục
                </h2>
                <Link
                  to="/admin/products"
                  aria-label="Quản lý danh mục sản phẩm"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F8] text-[#4B5563] transition hover:bg-[#111214] hover:text-white"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Overlapping Translucent Bubbles in Velozone Aqua / Periwinkle / Warm Sand */}
              <div className="relative mx-auto my-3 flex h-[156px] w-full max-w-[268px] items-center justify-center">
                {/* Main Large Velozone Aqua Bubble */}
                <div
                  title={`${metrics.categoryMix[0].label}: ${metrics.categoryMix[0].pct}% giá trị danh mục`}
                  className="relative z-10 flex h-[116px] w-[116px] flex-col items-center justify-center rounded-full bg-[#5ECBC6]/74 text-[#111214] shadow-[0_14px_28px_-14px_rgba(94,203,198,0.85)] backdrop-blur-sm"
                >
                  <span className="font-display text-[28px] font-normal leading-none tracking-tight tabular-nums">
                    {metrics.categoryMix[0].pct}
                    <span className="text-base">%</span>
                  </span>
                  <span className="mt-1 text-[10px] font-medium text-[#111214]/75">
                    {metrics.categoryMix[0].label}
                  </span>
                </div>

                {/* Top-Right Secondary Periwinkle-Aqua Bubble */}
                <div
                  title={`${metrics.categoryMix[1].label}: ${metrics.categoryMix[1].pct}%`}
                  className="absolute right-[14px] top-[6px] z-20 flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#727CF8]/26 text-sm font-medium text-[#111214] ring-2 ring-white/80 backdrop-blur-sm tabular-nums"
                >
                  {metrics.categoryMix[1].pct}%
                </div>

                {/* Bottom-Left Warm Sand Bubble */}
                <div
                  title={`${metrics.categoryMix[2].label}: ${metrics.categoryMix[2].pct}%`}
                  className="absolute bottom-[8px] left-[28px] z-20 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#DCD4CC]/85 text-xs font-medium text-[#111214] ring-2 ring-white/85 backdrop-blur-sm tabular-nums"
                >
                  {metrics.categoryMix[2].pct}%
                </div>

                {/* Floating Learn More Pill positioned cleanly at top-left */}
                <Link
                  to="/admin/products"
                  className="absolute left-0 top-[26px] z-30 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#111214] shadow-[0_8px_18px_-8px_rgba(17,18,20,0.28)] transition hover:bg-[#FBF094]"
                >
                  <span>Chi tiết</span>
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Bottom 3 Metrics Row */}
              <div className="grid grid-cols-3 gap-2 border-t border-black/[0.045] pt-3.5">
                {metrics.categoryMix.map((cat) => (
                  <div key={cat.id}>
                    <p className="font-display text-lg font-medium leading-none text-[#111214] tabular-nums">
                      {String(cat.count).padStart(2, '0')}
                    </p>
                    <p className="mt-1 text-[10px] text-[#6B7280]">{cat.label}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* OPERATIONAL ROW — Recent Orders + Low Stock Alerts in Matching Frosted Bento Style */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 xl:gap-5">
        {/* Recent Orders Table */}
        <section className="admin-card overflow-hidden rounded-[30px] xl:col-span-7">
          <div className="flex items-center justify-between px-5 py-5 sm:px-6">
            <div>
              <p className="text-[11px] font-medium text-[#6B7280]">Vận hành gần đây</p>
              <h2 className="font-display mt-0.5 text-[17px] font-medium text-[#111214]">
                Đơn hàng mới nhất
              </h2>
            </div>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F8] px-3.5 py-2 text-[11px] font-semibold text-[#111214] transition hover:bg-[#111214] hover:text-white"
            >
              <span>Tất cả đơn</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left">
              <thead className="border-y border-black/[0.045] bg-[#F8F9FB] text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
                <tr>
                  <th className="px-5 py-3 sm:px-6">Mã đơn</th>
                  <th className="px-3 py-3">Khách hàng</th>
                  <th className="px-3 py-3">Ngày đặt</th>
                  <th className="px-3 py-3">Tổng tiền</th>
                  <th className="px-5 py-3 text-right sm:px-6">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="text-xs transition hover:bg-[#F8F9FC]">
                    <td className="px-5 py-3.5 font-semibold text-[#111214] sm:px-6">
                      {order.order_code || order.id}
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="block font-medium text-[#111214]">
                        {order.customer?.fullName || 'Khách hàng'}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-neutral-400">
                        {order.customer?.email}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-[#6B7280] tabular-nums">
                      {dateText(order.createdAt)}
                    </td>
                    <td className="px-3 py-3.5 font-semibold text-[#111214] tabular-nums">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-5 py-3.5 text-right sm:px-6">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredOrders.length === 0 && (
              <EmptyState
                title="Không có đơn phù hợp"
                description="Thử xóa từ khóa lọc nhanh để xem toàn bộ đơn hàng mới."
              />
            )}
          </div>
        </section>

        {/* Low Stock Alert Card */}
        <section className="admin-card flex flex-col justify-between overflow-hidden rounded-[30px] xl:col-span-5">
          <div>
            <div className="flex items-center justify-between px-5 pt-5 sm:px-6 sm:pt-6">
              <div>
                <p className="text-[11px] font-medium text-[#6B7280]">Cần chú ý kho</p>
                <h2 className="font-display mt-0.5 text-[17px] font-medium text-[#111214]">
                  Biến thể sắp hết hàng
                </h2>
              </div>
              <span className="inline-flex items-center rounded-full bg-[#FBF094] px-3 py-1 text-[11px] font-semibold text-[#111214]">
                {metrics.lowStock.length} mã SKU
              </span>
            </div>

            {metrics.lowStock.length ? (
              <div className="mt-3 divide-y divide-black/[0.045]">
                {metrics.lowStock.slice(0, 4).map((variant) => (
                  <div
                    key={variant.id}
                    className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-[#F8F9FC] sm:px-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#F3F5F9] p-1.5">
                      <img
                        src={variant.product.images?.[0]?.image_url}
                        alt={variant.product.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#111214]">
                        {variant.product.name}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-[#6B7280]">
                        SKU {variant.sku} · {variant.color}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums ${
                        variant.stock <= 3
                          ? 'bg-[#EE8964]/20 text-[#9B3B1B]'
                          : 'bg-[#FBF094]/80 text-[#5E4A05]'
                      }`}
                    >
                      Còn {variant.stock}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="Kho đang ổn định" description="Tất cả biến thể đều đủ số lượng." />
            )}
          </div>

          <Link
            to="/admin/products"
            className="flex items-center justify-between border-t border-black/[0.045] px-5 py-4 text-xs font-semibold text-[#111214] transition hover:bg-[#F4F5F8] sm:px-6"
          >
            <span>Đi tới quản lý kho sản phẩm</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>

      {/* Quick Report Modal */}
      {reportOpen && (
        <Modal
          title="Xuất báo cáo vận hành Velozone"
          onClose={() => setReportOpen(false)}
          footer={
            <>
              <SecondaryButton onClick={() => setReportOpen(false)}>Đóng</SecondaryButton>
              <PrimaryButton onClick={handleDownloadReport}>
                <Download className="h-3.5 w-3.5" />
                Tải báo cáo (.json)
              </PrimaryButton>
            </>
          }
        >
          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[11px] text-[#6B7280]">Kỳ báo cáo đang chọn</p>
              <p className="font-display mt-1 text-base font-semibold text-[#111214]">
                {period.label}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#E7EEF9]/70 p-4">
                <p className="text-[11px] text-[#4B5563]">Tổng doanh thu</p>
                <p className="font-display mt-1 text-lg font-semibold text-[#111214] tabular-nums">
                  {formatCurrency(metrics.scaledRevenue)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#CFE4D5]/75 p-4">
                <p className="text-[11px] text-[#24523A]">Đơn xử lý trong kỳ</p>
                <p className="font-display mt-1 text-lg font-semibold text-[#111214] tabular-nums">
                  {period.activityTotal} đơn
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-[11px] text-[#6B7280]">Tổng sản phẩm</p>
                <p className="font-display mt-1 text-lg font-semibold text-[#111214] tabular-nums">
                  {products.length} mẫu
                </p>
              </div>
              <div className="rounded-2xl bg-[#FBF094]/60 p-4">
                <p className="text-[11px] text-[#5E4A05]">SKU tồn kho thấp</p>
                <p className="font-display mt-1 text-lg font-semibold text-[#111214] tabular-nums">
                  {metrics.lowStock.length} mã
                </p>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
