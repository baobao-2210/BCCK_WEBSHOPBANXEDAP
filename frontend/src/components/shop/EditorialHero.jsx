import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import MountainWireframe from '@/components/common/MountainWireframe'

const HERO_POSTER_WORDS = ['VELOZONE', 'FASCINO', 'TOURING']

const HERO_SWATCHES = [
  {
    label: 'Homesheel B1 — Xanh Ngọc / Vàng',
    swatchClass: 'bg-white border border-black/15',
    accentStyle: { background: 'linear-gradient(135deg, #32B8DA 0%, #D9F95F 100%)' },
  },
  {
    label: 'Fascino 328 — Đen Nhám',
    swatchClass: 'bg-[#18191D] border border-black/20',
  },
  {
    label: 'Fascino 328 — Xám Xi Măng',
    swatchClass: 'bg-[#F4F4F5] border border-black/15',
  },
]

const MONTHLY_STATS = [
  { month: 'T1', height: 48, value: 84 },
  { month: 'T2', height: 22, value: 42 },
  { month: 'T3', height: 36, value: 68 },
  { month: 'T4', height: 34, value: 64 },
  { month: 'T5', height: 34, value: 65 },
  { month: 'T6', height: 56, value: 125, active: true },
]

function FourPointStar({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20 1 L23.2 16.8 L39 20 L23.2 23.2 L20 39 L16.8 23.2 L1 20 L16.8 16.8 Z" />
    </svg>
  )
}

export default function EditorialHero({
  brandName = 'Velozone',
  slides = [],
  slideIdx = 0,
  onSelectSlide,
}) {
  const currentSlide = slides[slideIdx] || slides[0]
  if (!currentSlide) return null

  const posterWord = HERO_POSTER_WORDS[slideIdx] || brandName.toUpperCase()
  const activeNumber = String(slideIdx + 1).padStart(2, '0')

  return (
    <section
      aria-label="Giới thiệu sản phẩm nổi bật"
      className="hero-editorial-stage relative -mt-[78px] w-full overflow-hidden pt-[96px] pb-8 sm:pt-[104px] sm:pb-10 lg:pt-[108px] lg:pb-11"
    >
      {/* Sharp Alpine Mountain Wireframe Mesh Accent */}
      <MountainWireframe />

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col justify-between px-5 sm:px-8 lg:min-h-[630px] lg:px-10">
        {/* TOP ROW: Accessories Tiles + Editorial Copy (Left) & Monthly Rider Chart (Right) */}
        <div className="relative z-30 flex flex-col justify-between gap-6 md:flex-row md:items-start">
          {/* Left: Two Color-Blocked Accessory Tiles + Title + 4-Point Star */}
          <div className="flex flex-wrap items-start gap-4 sm:gap-5">
            <div className="flex items-center gap-3">
              <Link
                to="/products/giant-ergo-contact-saddle"
                title="Yên thể thao Giant Ergo Contact"
                className="group flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-[#727CF8] p-2.5 transition-transform duration-200 hover:-translate-y-1 sm:h-[88px] sm:w-[88px]"
              >
                <img
                  src="/clean/yen-giant-ergo.png"
                  alt="Yên thể thao Giant Ergo"
                  width={96}
                  height={96}
                  decoding="async"
                  className="max-h-full max-w-full -rotate-12 object-contain transition-transform duration-200 group-hover:scale-110"
                />
              </Link>

              <Link
                to="/products/shimano-deore-m5100-11s"
                title="Bộ truyền động Shimano Deore 11s"
                className="group flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-[#FBF094] p-2 transition-transform duration-200 hover:-translate-y-1 sm:h-[88px] sm:w-[88px]"
              >
                <img
                  src="/clean/shimano-deore-groupset.png"
                  alt="Bộ truyền động Shimano Deore"
                  width={96}
                  height={96}
                  decoding="async"
                  className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-110"
                />
              </Link>
            </div>

            <div className="pt-0.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2B2D33]">
                {brandName}
              </p>
              <h1 className="font-display mt-1 text-xl font-bold leading-[1.15] tracking-tight text-[#111214] sm:text-2xl">
                Phụ kiện
                <span className="mt-0.5 block text-lg font-normal text-[#1D1E22] sm:text-[22px]">
                  Khám phá trang bị mới
                </span>
              </h1>
              <div className="mt-3 text-[#111214]">
                <FourPointStar className="h-9 w-9 rotate-45" />
              </div>
            </div>
          </div>

          {/* Right: Editorial Telemetry / Rider Growth Mini Bar Chart */}
          <aside
            aria-label="Thống kê cộng đồng Velozone"
            className="hidden w-[224px] shrink-0 border-t border-[#111214]/35 pt-4 md:block lg:w-[244px]"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-[26px] font-normal leading-none tracking-tight text-[#111214] tabular-nums lg:text-[28px]">
                +125 rider
              </p>
              <p className="text-[10px] leading-[1.35] text-[#2B2D33]">
                Tăng thêm
                <br />
                tháng này
              </p>
            </div>

            <div className="mt-4 flex items-center gap-6">
              <div>
                <p className="text-[9px] text-[#4B4D54]">Tổng khách hàng</p>
                <p className="mt-0.5 text-[11px] font-bold text-[#111214] tabular-nums">12,480</p>
              </div>
              <div>
                <p className="text-[9px] text-[#4B4D54]">Đơn mới</p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#111214] tabular-nums">
                  <span>49</span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#68E374]"
                  />
                </p>
              </div>
            </div>

            <div
              className="mt-3.5 grid h-[64px] grid-cols-6 items-end gap-2.5"
              role="img"
              aria-label="Biểu đồ tăng trưởng rider 6 tháng gần nhất, tháng 6 đạt 125 rider mới"
            >
              {MONTHLY_STATS.map((bar) => (
                <div key={bar.month} className="flex flex-col items-center">
                  <div
                    className={`relative w-full max-w-[16px] rounded-[5px] ${
                      bar.active ? 'bg-[#727CF8]' : 'bg-[#141519]/92'
                    }`}
                    style={{ height: `${bar.height}px` }}
                    title={`${bar.month}: +${bar.value} rider`}
                  >
                    {bar.active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full border-[1.8px] border-white bg-[#727CF8]"
                      />
                    )}
                  </div>
                  <span className="mt-1.5 text-[9px] font-medium text-[#373940]">{bar.month}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* CENTERPIECE: Left Vertical Ruler + Giant White Poster Wordmark + Floating Bicycle */}
        <div className="relative my-4 flex flex-1 items-center justify-center sm:my-2 lg:-mt-16 lg:-mb-8">
          {/* Left Minimalist Vertical Scale Indicator (Interactive Slide Switcher) */}
          <div
            role="tablist"
            aria-label="Chọn mẫu xe nổi bật"
            className="absolute left-0 top-[10%] z-30 hidden flex-col items-start gap-2.5 sm:flex lg:top-[16%]"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === slideIdx
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Mẫu ${idx + 1}: ${slide.title} ${slide.subtitle}`}
                  onClick={() => onSelectSlide(idx)}
                  className="group flex items-center gap-3 py-0.5 text-left"
                >
                  <span
                    className={`block h-[1.5px] transition-all duration-150 ${
                      isActive
                        ? 'w-7 bg-[#111214]'
                        : 'w-3.5 bg-[#111214]/45 group-hover:w-5 group-hover:bg-[#111214]/80'
                    }`}
                  />
                  {isActive && (
                    <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-[#111214] tabular-nums">
                      {activeNumber}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Giant White Display Poster Typography Behind Bicycle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-[38%] select-none items-center justify-center overflow-hidden"
          >
            <span className="hero-poster-word whitespace-nowrap uppercase">{posterWord}</span>
          </div>

          {/* Hero Bicycle Cutout Overlapping Giant Typography (zero filter: drop-shadow for 120fps scroll) */}
          <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-10">
            <img
              key={currentSlide.image}
              src={currentSlide.image}
              alt={`${currentSlide.title} ${currentSlide.subtitle}`}
              fetchPriority="high"
              decoding="async"
              width={900}
              height={620}
              className="max-h-[260px] w-auto object-contain sm:max-h-[390px] lg:max-h-[485px]"
            />
            <div
              aria-hidden="true"
              className="hero-bike-shadow -mt-4 h-7 w-[68%] rounded-full sm:-mt-5 sm:h-9"
            />
          </div>
        </div>

        {/* BOTTOM ROW: Swatch Dots + Socials (Left) & Periwinkle Pill CTA (Right) */}
        <div className="relative z-30 mt-2 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Bottom-Left: Color / Bike Switcher Swatches + Active Bike Meta + Socials */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5" role="group" aria-label="Chọn phiên bản xe">
                {slides.map((slide, idx) => {
                  const swatch = HERO_SWATCHES[idx] || HERO_SWATCHES[0]
                  const isActive = idx === slideIdx
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => onSelectSlide(idx)}
                      aria-label={swatch.label}
                      aria-pressed={isActive}
                      title={`${slide.title} — ${slide.subtitle}`}
                      style={swatch.accentStyle}
                      className={`h-5 w-5 rounded-full transition-transform duration-150 ${swatch.swatchClass} ${
                        isActive
                          ? 'scale-110 ring-2 ring-[#111214] ring-offset-2 ring-offset-[#DDD4CC]'
                          : 'opacity-80 hover:scale-105 hover:opacity-100'
                      }`}
                    />
                  )
                })}
              </div>

              <span className="text-xs font-medium text-[#222328]">
                <strong className="font-semibold text-[#111214]">{currentSlide.title}</strong>
                <span className="mx-1.5 text-[#111214]/40">·</span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#373940]">
                  {currentSlide.subtitle}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D1E22]">
              {['FB', 'TW', 'IG', 'YT'].map((network) => (
                <a
                  key={network}
                  href="#moments"
                  className="transition-opacity hover:opacity-60"
                  aria-label={`Theo dõi Velozone trên ${network}`}
                >
                  {network}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom-Right: Signature Wide Periwinkle Pill CTA with Butter-Yellow Arrow Circle */}
          <Link
            to={`/products/${currentSlide.productSlug}`}
            className="group inline-flex w-full items-center justify-between gap-4 rounded-full bg-[#727CF8] py-2 pl-7 pr-2 text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#616CF4] sm:w-auto sm:min-w-[300px] lg:min-w-[340px]"
          >
            <span className="mx-auto text-sm font-medium tracking-tight">
              Khám phá {currentSlide.title}
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FBF094] text-[#111214] transition-transform duration-150 group-hover:scale-105">
              <ArrowUpRight className="h-5 w-5 stroke-[2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
