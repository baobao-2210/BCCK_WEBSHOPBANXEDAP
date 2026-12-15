import {
  ArrowUpRight,
  ChevronRight,
  Heart,
  MessageCircle,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/components/common/SocialIcons'
import { BRANDS } from '@/data/mockData'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency, getEffectivePrice } from '@/utils/format'

const SLIDE_META = {
  'homesheel-b1-trailblazer': {
    code: 'B1',
    tag: 'Ưu đãi -12%',
    note: 'Lắp ráp sẵn · Giao 24h',
    specs: [
      { label: 'Trọng lượng', value: '13.4 kg' },
      { label: 'Khung xe', value: 'Nhôm 6061' },
      { label: 'Hệ phanh', value: 'Đĩa cơ đôi' },
    ],
  },
  'fascino-328-matte-blue': {
    code: '328',
    tag: 'Bán chạy',
    note: 'Kèm baga & chắn bùn',
    specs: [
      { label: 'Truyền động', value: '21 tốc độ' },
      { label: 'Bánh xe', value: '26" MTB' },
      { label: 'Tải baga', value: 'Tối đa 35 kg' },
    ],
  },
  'fascino-328-slate-touring': {
    code: '26"',
    tag: 'Touring',
    note: 'Tư thế lái đường dài',
    specs: [
      { label: 'Truyền động', value: '21 tốc độ' },
      { label: 'Màu sắc', value: 'Slate Grey' },
      { label: 'Phụ kiện', value: 'Full combo' },
    ],
  },
}

export default function HomePage() {
  const siteConfig = useMockStore((s) => s.siteConfig)
  const products = useMockStore((s) => s.products)
  const showToast = useMockStore((s) => s.showToast)

  const [slideIdx, setSlideIdx] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [likedIds, setLikedIds] = useState({})

  const slides = siteConfig.heroSlides || []
  const currentSlide = slides[slideIdx] || slides[0]
  const currentProduct =
    products.find((p) => p.slug === currentSlide.productSlug) || products[0]
  const currentVariant = currentProduct?.variants?.[0]
  const currentPrice = getEffectivePrice(currentVariant)
  const currentOrigPrice = Number(currentVariant?.price || 0)
  const slideMeta = SLIDE_META[currentSlide.productSlug] || SLIDE_META['homesheel-b1-trailblazer']

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    showToast(`Chào mừng ${newsletterEmail.trim()} gia nhập bản tin ${siteConfig.brandName}`)
    setNewsletterEmail('')
  }

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const fc = siteConfig.featuredCards

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. DYNAMIC FRAMELESS HERO WITH FLOATING GLASS SPECS & 3-BIKE SWITCHER */}
      <section className="relative px-5 pb-10 pt-4 sm:px-8 lg:px-10 lg:pb-12 lg:pt-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid items-center gap-10 lg:min-h-[470px] lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="relative z-10 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-[#D9F95F] px-3 py-1 text-xs font-semibold text-[#111214]">
                  Bộ sưu tập 2026
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white/75 px-3 py-1 text-xs font-medium text-[#374151]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Sẵn hàng tại Showroom
                </span>
              </div>

              <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight text-[#111214] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
                {currentSlide.title}
              </h1>
              <p className="font-display mt-2 text-base font-normal tracking-[0.2em] text-[#4B5563] uppercase sm:text-lg">
                {currentSlide.subtitle}
              </p>

              {/* Live Price & Rating Row */}
              <div className="mt-5 flex flex-wrap items-center gap-3.5">
                <span className="font-display text-2xl font-semibold text-[#111214]">
                  {formatCurrency(currentPrice)}
                </span>
                {currentOrigPrice > currentPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    {formatCurrency(currentOrigPrice)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-md bg-white/75 px-2.5 py-1 text-xs font-medium text-[#111214]">
                  <Star className="h-3.5 w-3.5 fill-[#111214] text-[#111214]" />
                  {currentProduct?.rating?.toFixed(1) || '4.9'}
                </span>
              </div>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B7280]">
                {currentSlide.description}
              </p>

              {/* Clean Disciplined Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={`/products/${currentSlide.productSlug}`}
                  className="inline-flex items-center gap-3 rounded-lg bg-[#111214] px-6 py-3.5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(17,18,20,0.14)] transition hover:opacity-90"
                >
                  <span>{currentSlide.ctaText}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
                </Link>
                <Link
                  to="/products"
                  className="glass-panel inline-flex items-center gap-1.5 rounded-lg px-5 py-3.5 text-xs font-medium text-[#111214] transition hover:bg-white"
                >
                  <span>{currentSlide.secondaryText}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-500" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Product Stage */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-7">
              {/* Giant subtle industrial model code behind bike (zero GPU blur cost) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 select-none font-display text-[130px] font-bold leading-none tracking-tighter text-[#111214]/[0.045] sm:text-[180px] lg:text-[210px]"
              >
                {slideMeta.code}
              </span>

              {/* Floating Top-Right Glass Highlight Chip */}
              <div className="glass-chip absolute right-0 top-2 z-20 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 sm:flex">
                <span className="rounded-md bg-[#D9F95F] px-2 py-0.5 text-[11px] font-semibold text-[#111214]">
                  {slideMeta.tag}
                </span>
                <span className="text-xs font-medium text-[#111214]">{slideMeta.note}</span>
              </div>

              {/* Bike Stage */}
              <div className="relative flex w-full max-w-[640px] items-center justify-center py-4">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={`${currentSlide.title} ${currentSlide.subtitle}`}
                  fetchPriority="high"
                  decoding="async"
                  width={900}
                  height={620}
                  className="relative z-10 max-h-[380px] w-auto object-contain sm:max-h-[430px]"
                />
                <div
                  aria-hidden="true"
                  className="bike-floor-shadow absolute bottom-2 left-1/2 z-0 h-9 w-[72%] -translate-x-1/2 rounded-full"
                />
              </div>

              {/* Floating Bottom-Right Live Spec Glass Bar */}
              <div className="glass-chip relative z-20 mt-2 grid w-full max-w-md grid-cols-3 divide-x divide-black/[0.06] rounded-xl px-2 py-3 sm:self-end">
                {slideMeta.specs.map((spec) => (
                  <div key={spec.label} className="px-3 text-center sm:text-left">
                    <p className="text-[10px] text-neutral-500">{spec.label}</p>
                    <p className="font-display mt-0.5 text-xs font-semibold text-[#111214]">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 3-Bike Thumbnail Switcher Dock */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {slides.map((slide, idx) => {
              const active = idx === slideIdx
              const linked = products.find((p) => p.slug === slide.productSlug)
              const price = getEffectivePrice(linked?.variants?.[0])
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`group flex items-center gap-4 rounded-xl p-3 text-left transition-all ${
                    active
                      ? 'glass-panel ring-1 ring-[#111214]/15'
                      : 'bg-white/40 hover:bg-white/75'
                  }`}
                >
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-white/80 p-1.5">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-display text-[10px] font-semibold ${
                          active
                            ? 'bg-[#111214] text-[#D9F95F]'
                            : 'bg-black/[0.06] text-neutral-500'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="truncate font-display text-xs font-semibold text-[#111214]">
                        {slide.title}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-neutral-500">{slide.subtitle}</p>
                    <p className="mt-1 font-display text-xs font-semibold text-[#111214]">
                      {formatCurrency(price)}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. FRAMELESS PARTNER BRAND STRIP */}
      <section aria-label="Thương hiệu đối tác" className="px-5 py-6 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.id}`}
              className="group flex flex-col items-center justify-center rounded-lg py-3 text-center opacity-70 transition hover:bg-white/60 hover:opacity-100"
            >
              <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#111214]">
                {brand.name}
              </span>
              <span className="mt-1 text-[10px] text-neutral-500">{brand.tagline}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS — CLEAN GLASS BENTO (1 subtle asymmetric focal card only) */}
      <section id="featured" className="px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-7 flex items-end justify-between">
            <h2 className="font-display text-2xl font-medium tracking-tight text-[#111214] sm:text-3xl">
              {siteConfig.featuredTitle}
            </h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition hover:text-[#111214]"
            >
              Xem tất cả <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
            {/* Tall Left — Signature Focal Card (the ONLY asymmetric card in the grid) */}
            <Link
              to={fc.tall.link}
              className="glass-ice vz-focal-asym group relative flex min-h-[380px] flex-col justify-between overflow-hidden p-7 transition-transform duration-200 hover:-translate-y-0.5 md:row-span-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block rounded-md bg-[#D9F95F] px-2.5 py-0.5 text-xs font-semibold text-[#111214]">
                    {fc.tall.eyebrow}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-medium text-[#111214]">
                    {fc.tall.title}
                  </h3>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/85 text-[#111214] transition group-hover:bg-[#111214] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="my-6 flex flex-1 items-center justify-center">
                <img
                  src={fc.tall.image}
                  alt={fc.tall.title}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[245px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span>Khung nhôm 6061 · 26&quot;</span>
                <span className="font-medium text-[#111214]">{fc.tall.cta} ›</span>
              </div>
            </Link>

            {/* Middle Top — Mint-Sage Glass */}
            <Link
              to={fc.topMid.link}
              className="glass-sage group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block rounded-md bg-[#D9F95F] px-2.5 py-0.5 text-xs font-semibold text-[#111214]">
                    {fc.topMid.eyebrow}
                  </span>
                  <h3 className="font-display mt-3 max-w-[145px] text-sm font-medium leading-snug text-[#111214]">
                    {fc.topMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#111214]">
                  {fc.topMid.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.topMid.image}
                alt={fc.topMid.title}
                loading="lazy"
                decoding="async"
                className="h-32 w-32 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-36 sm:w-36"
              />
            </Link>

            {/* Right Top — Frosted White Glass */}
            <Link
              to={fc.topRight.link}
              className="glass-panel group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="text-xs font-medium text-neutral-500">{fc.topRight.eyebrow}</span>
                  <h3 className="font-display mt-1.5 max-w-[135px] text-sm font-medium leading-snug text-[#111214]">
                    {fc.topRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-500 transition group-hover:text-[#111214]">
                  {fc.topRight.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.topRight.image}
                alt={fc.topRight.title}
                loading="lazy"
                decoding="async"
                className="h-32 w-40 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* Middle Bottom — Frosted White Glass */}
            <Link
              to={fc.bottomMid.link}
              className="glass-panel group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="text-xs font-medium text-neutral-500">
                    {fc.bottomMid.eyebrow}
                  </span>
                  <h3 className="font-display mt-1.5 max-w-[140px] text-sm font-medium leading-snug text-[#111214]">
                    {fc.bottomMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-500 transition group-hover:text-[#111214]">
                  {fc.bottomMid.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.bottomMid.image}
                alt={fc.bottomMid.title}
                loading="lazy"
                decoding="async"
                className="h-36 w-32 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* Right Bottom — Translucent Aqua Glass */}
            <Link
              to={fc.bottomRight.link}
              className="glass-aqua group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block rounded-md bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-[#111214]">
                    {fc.bottomRight.eyebrow}
                  </span>
                  <h3 className="font-display mt-2.5 max-w-[140px] text-sm font-medium leading-snug text-[#111214]">
                    {fc.bottomRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#111214]">
                  {fc.bottomRight.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.bottomRight.image}
                alt={fc.bottomRight.title}
                loading="lazy"
                decoding="async"
                className="h-32 w-36 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          <Link
            to="/products"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#111214] py-4 font-display text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:opacity-90"
          >
            <span>{siteConfig.featuredCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
          </Link>
        </div>
      </section>

      {/* 4. ABOUT US — CLEAN GLASS SPLIT */}
      <section id="about-us" className="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-display mb-7 text-2xl font-medium tracking-tight text-[#111214] sm:text-3xl">
            {siteConfig.aboutTitle}
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Large Story Card */}
            <div className="group relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#111214] px-8 py-14 text-center text-white lg:col-span-7">
              <img
                src="/editorial/moment-trail.jpg"
                alt="Hành trình Velozone Cycling"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/85 via-[#111214]/45 to-[#111214]/35" />
              <div className="relative z-10 max-w-md">
                <h3 className="font-display text-2xl font-medium">{siteConfig.storyTitle}</h3>
                <p className="mt-3 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {siteConfig.storyText}
                </p>
                <Link
                  to="/products"
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 font-display text-xs font-medium text-[#111214] transition hover:bg-[#D9F95F]"
                >
                  <span>{siteConfig.storyCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Stacked Glass Cards */}
            <div className="grid gap-5 lg:col-span-5">
              <div className="glass-sage flex min-h-[168px] flex-col items-center justify-center rounded-2xl px-6 py-8 text-center text-[#111214]">
                <div className="w-full max-w-sm">
                  <h3 className="font-display text-base font-medium">
                    {siteConfig.newsletterTitle}
                  </h3>
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="mt-4 flex flex-col gap-2 sm:flex-row"
                  >
                    <label htmlFor="about-newsletter-email" className="visually-hidden">
                      Địa chỉ email của bạn
                    </label>
                    <input
                      id="about-newsletter-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      spellCheck="false"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email của bạn"
                      className="flex-1 rounded-lg bg-white/90 px-4 py-2.5 text-xs text-[#111214] placeholder:text-neutral-400 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#111214] px-5 py-2.5 font-display text-xs font-medium text-white transition hover:opacity-90"
                    >
                      {siteConfig.newsletterCta}
                    </button>
                  </form>
                </div>
              </div>

              <div className="glass-ice flex min-h-[168px] flex-col items-center justify-center rounded-2xl px-6 py-8 text-center text-[#111214]">
                <h3 className="font-display text-base font-medium">{siteConfig.communityTitle}</h3>
                <p className="mt-1 text-xs text-neutral-500">
                  Kết nối cùng cộng đồng đạp xe Velozone mỗi tuần
                </p>
                <div className="mt-4 flex items-center justify-center gap-2.5">
                  {[
                    { label: 'Facebook Cộng đồng', Icon: FacebookIcon },
                    { label: 'Instagram Cộng đồng', Icon: InstagramIcon },
                    { label: 'YouTube Cộng đồng', Icon: YoutubeIcon },
                  ].map(({ label, Icon }) => (
                    <a
                      key={label}
                      href="#moments"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-[#111214] transition hover:bg-[#111214] hover:text-[#D9F95F]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHARE YOUR MOMENTS */}
      <section id="moments" className="px-5 pb-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-display mb-7 text-2xl font-medium tracking-tight text-[#111214] sm:text-3xl">
            {siteConfig.momentsTitle}
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.moments.map((item) => {
              const liked = Boolean(likedIds[item.id])
              return (
                <article
                  key={item.id}
                  className="glass-panel overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111214] text-[10px] font-semibold uppercase text-[#D9F95F]">
                        {item.handle.slice(1, 2)}
                      </span>
                      <span className="text-xs font-medium text-[#111214]">{item.handle}</span>
                    </div>
                    <InstagramIcon className="h-3.5 w-3.5 text-neutral-400" />
                  </div>

                  <div className="px-3">
                    <div
                      className={`aspect-square w-full overflow-hidden rounded-xl ${
                        item.studioSurface
                          ? 'flex items-center justify-center bg-white/65 p-6'
                          : 'bg-neutral-100'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.caption}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full transition-transform duration-300 hover:scale-105 ${
                          item.studioSurface ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#6B7280]">
                      {item.caption}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-neutral-500">
                      <button
                        type="button"
                        onClick={() => toggleLike(item.id)}
                        className={`inline-flex items-center gap-1 transition ${
                          liked ? 'font-semibold text-[#111214]' : 'hover:text-[#111214]'
                        }`}
                        aria-pressed={liked}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-[#111214]' : ''}`} />
                        <span>{item.likes + (liked ? 1 : 0)}</span>
                      </button>
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{item.comments}</span>
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
