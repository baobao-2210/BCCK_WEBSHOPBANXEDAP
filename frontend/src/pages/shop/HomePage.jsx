import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/components/common/SocialIcons'
import { BRANDS } from '@/data/mockData'
import { useMockStore } from '@/store/useMockStore'

function TopographicWireframe() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 360"
      fill="none"
      className="pointer-events-none absolute bottom-0 left-0 h-[70%] w-[62%] opacity-40"
    >
      <g stroke="#BBD6C5" strokeWidth="0.85">
        <path d="M-20 330 C 80 280, 140 240, 230 250 C 310 260, 390 310, 520 350" />
        <path d="M-20 300 C 90 245, 160 205, 250 220 C 330 232, 410 288, 560 350" />
        <path d="M-20 270 C 100 210, 175 170, 270 190 C 350 208, 435 270, 600 350" />
        <path d="M-20 240 C 110 175, 190 135, 290 165 C 375 190, 460 258, 630 350" />
        <path d="M-20 210 C 125 145, 210 110, 315 145 C 400 174, 490 250, 650 345" />
        <path d="M-20 180 C 140 120, 225 90, 335 130 C 425 162, 515 245, 650 330" />
      </g>
    </svg>
  )
}

export default function HomePage() {
  const siteConfig = useMockStore((s) => s.siteConfig)
  const showToast = useMockStore((s) => s.showToast)

  const [slideIdx, setSlideIdx] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [likedIds, setLikedIds] = useState({})

  const slides = siteConfig.heroSlides || []
  const currentSlide = slides[slideIdx] || slides[0]

  const prevSlide = () => setSlideIdx((i) => (i - 1 + slides.length) % slides.length)
  const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length)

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
    <div className="w-full overflow-x-clip bg-[#F5F6F8]">
      {/* 1. CLEAN STUDIO HERO SECTION (Same layout, modern White / Black / Green finish) */}
      <section className="px-4 pt-5 sm:px-6 lg:px-8">
        <div className="hero-studio-bg relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] border border-black/[0.06] shadow-[0_10px_40px_rgba(17,18,20,0.04)]">
          <TopographicWireframe />

          {/* Vertical left social rail */}
          <div className="pointer-events-auto absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
            <span
              className="text-[9px] font-semibold uppercase tracking-[0.24em] text-neutral-400"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              Theo dõi chúng tôi
            </span>
            <span className="h-8 w-px bg-neutral-200" />
            <div className="flex flex-col gap-2">
              {[
                { label: 'Facebook', Icon: FacebookIcon },
                { label: 'Instagram', Icon: InstagramIcon },
                { label: 'YouTube', Icon: YoutubeIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#moments"
                  aria-label={label}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111214] shadow-xs transition hover:bg-[#111214] hover:text-[#D9F95F]"
                >
                  <Icon className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative z-10 grid min-h-[530px] items-center gap-8 px-6 py-12 sm:px-10 lg:min-h-[580px] lg:grid-cols-12 lg:px-16 lg:py-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D9F95F] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#111214]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                Bộ sưu tập 2026
              </span>

              <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#111214] sm:text-5xl">
                {currentSlide.title}
              </h1>
              <p className="font-display mt-2 text-lg font-normal uppercase tracking-[0.22em] text-[#15803D] sm:text-xl">
                {currentSlide.subtitle}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B7280]">
                {currentSlide.description}
              </p>

              {/* Signature Reference-Style Pill CTA with Circular Lime Arrow */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/products/${currentSlide.productSlug}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#111214] py-2 pl-6 pr-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-[var(--color-accent)]"
                >
                  <span>{currentSlide.ctaText}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D9F95F] text-[#111214] transition group-hover:bg-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-3 text-xs font-medium text-[#111214] shadow-2xs ring-1 ring-black/[0.06] transition hover:bg-[#EEF7F1] hover:text-[#15803D]"
                >
                  <span>{currentSlide.secondaryText}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                </Link>
              </div>

              {/* Carousel Controls */}
              <div className="mt-12 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111214] shadow-xs ring-1 ring-black/[0.06] transition hover:bg-[#111214] hover:text-white"
                  aria-label="Mẫu xe trước"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111214] shadow-xs ring-1 ring-black/[0.06] transition hover:bg-[#111214] hover:text-white"
                  aria-label="Mẫu xe tiếp theo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="ml-3 flex items-center gap-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Chuyển đến slide ${idx + 1}: ${s.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === slideIdx
                          ? 'w-8 bg-[#111214]'
                          : 'w-2.5 bg-neutral-300 hover:bg-[#16A34A]'
                      }`}
                    />
                  ))}
                  <span className="ml-2 rounded-full bg-white px-2.5 py-0.5 font-display text-[10px] font-semibold tracking-wider text-neutral-500 ring-1 ring-black/[0.05]">
                    {currentSlide.badge}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Cutout Studio Bike Column */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-7">
              <div className="relative flex w-full max-w-[650px] items-center justify-center">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={`${currentSlide.title} ${currentSlide.subtitle}`}
                  fetchPriority="high"
                  width={900}
                  height={620}
                  className="relative z-10 max-h-[410px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(17,18,20,0.12)] transition-all duration-500 sm:max-h-[460px]"
                />
                <div
                  aria-hidden="true"
                  className="bike-floor-shadow absolute -bottom-3 left-1/2 z-0 h-10 w-[74%] -translate-x-1/2 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNER BRAND STRIP */}
      <section aria-label="Thương hiệu đối tác" className="px-4 pt-6 sm:px-6 lg:px-8">
        <div className="vz-card mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-4 px-6 py-6 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.id}`}
              className="group flex flex-col items-center justify-center rounded-2xl py-2.5 text-center transition hover:bg-[#EEF7F1]"
            >
              <span className="font-display text-sm font-bold tracking-[0.2em] text-[#111214] transition group-hover:text-[var(--color-accent)]">
                {brand.name}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-neutral-400 group-hover:text-[#15803D]">
                {brand.tagline}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS (Exact 5-Card Asymmetric Bento Grid in Modern Rounded White / Sage / Black) */}
      <section id="featured" className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="relative mb-8 flex items-end justify-between px-1">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Curated Selection
              </span>
              <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
                {siteConfig.featuredTitle}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-black/[0.04] md:block lg:text-[74px]"
            >
              {siteConfig.featuredWatermark}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
            {/* Tall Left Card (row-span-2) */}
            <Link
              to={fc.tall.link}
              className="vz-card group relative flex min-h-[380px] flex-col justify-between overflow-hidden p-7 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(17,18,20,0.07)] md:row-span-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#EEF7F1] px-3 py-1 font-display text-xs font-semibold text-[#15803D]">
                    {fc.tall.eyebrow}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-semibold text-[#111214]">
                    {fc.tall.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111214] transition group-hover:bg-[#111214] group-hover:text-[#D9F95F]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="my-6 flex flex-1 items-center justify-center">
                <img
                  src={fc.tall.image}
                  alt={fc.tall.title}
                  loading="lazy"
                  className="max-h-[250px] w-auto object-contain transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between border-t border-black/[0.05] pt-4">
                <span className="text-xs text-neutral-500">Khung nhôm 6061 · Phanh đĩa đôi</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111214] transition group-hover:text-[var(--color-accent)]">
                  {fc.tall.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            {/* Middle Top Card — Signature Soft Sage Mint Highlight Card (matching VISA card in reference!) */}
            <Link
              to={fc.topMid.link}
              className="group relative flex min-h-[215px] items-center justify-between gap-4 overflow-hidden rounded-[24px] border border-[#C6DFCF] bg-[#DCECE2] p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(22,163,74,0.12)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#D9F95F] px-3 py-0.5 font-display text-xs font-bold text-[#111214]">
                    {fc.topMid.eyebrow}
                  </span>
                  <h3 className="font-display mt-2.5 max-w-[150px] text-sm font-semibold leading-snug text-[#111214]">
                    {fc.topMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111214]">
                  {fc.topMid.cta}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111214] text-[#D9F95F]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </span>
              </div>
              <img
                src={fc.topMid.image}
                alt={fc.topMid.title}
                loading="lazy"
                className="h-32 w-32 shrink-0 object-contain transition duration-500 group-hover:scale-105 sm:h-36 sm:w-36"
              />
            </Link>

            {/* Right Top Card */}
            <Link
              to={fc.topRight.link}
              className="vz-card group relative flex min-h-[215px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(17,18,20,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#F3F4F6] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#111214]">
                    {fc.topRight.eyebrow}
                  </span>
                  <h3 className="font-display mt-2.5 max-w-[140px] text-sm font-semibold leading-snug text-[#111214]">
                    {fc.topRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition group-hover:text-[var(--color-accent)]">
                  {fc.topRight.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.topRight.image}
                alt={fc.topRight.title}
                loading="lazy"
                className="h-32 w-40 shrink-0 object-contain transition duration-500 group-hover:scale-105"
              />
            </Link>

            {/* Middle Bottom Card */}
            <Link
              to={fc.bottomMid.link}
              className="vz-card group relative flex min-h-[215px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(17,18,20,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#EEF7F1] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#15803D]">
                    {fc.bottomMid.eyebrow}
                  </span>
                  <h3 className="font-display mt-2.5 max-w-[145px] text-sm font-semibold leading-snug text-[#111214]">
                    {fc.bottomMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition group-hover:text-[var(--color-accent)]">
                  {fc.bottomMid.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.bottomMid.image}
                alt={fc.bottomMid.title}
                loading="lazy"
                className="h-36 w-32 shrink-0 object-contain transition duration-500 group-hover:scale-105"
              />
            </Link>

            {/* Right Bottom Card */}
            <Link
              to={fc.bottomRight.link}
              className="vz-card group relative flex min-h-[215px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(17,18,20,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#F3F4F6] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#111214]">
                    {fc.bottomRight.eyebrow}
                  </span>
                  <h3 className="font-display mt-2.5 max-w-[145px] text-sm font-semibold leading-snug text-[#111214]">
                    {fc.bottomRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition group-hover:text-[var(--color-accent)]">
                  {fc.bottomRight.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.bottomRight.image}
                alt={fc.bottomRight.title}
                loading="lazy"
                className="h-32 w-36 shrink-0 object-contain transition duration-500 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Full-width Modern Pill CTA Bar */}
          <Link
            to="/products"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#111214] py-4 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--color-accent)]"
          >
            <span>{siteConfig.featuredCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
          </Link>
        </div>
      </section>

      {/* 4. ABOUT US — CLEAN MODERN SPLIT GRID (Same 1+2 layout) */}
      <section id="about-us" className="pb-16 pt-4 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="relative mb-8 flex items-end justify-between px-1">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Velozone Studio
              </span>
              <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
                {siteConfig.aboutTitle}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-black/[0.04] md:block lg:text-[74px]"
            >
              {siteConfig.aboutWatermark}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Large Story Card */}
            <div className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#111214] px-8 py-14 text-center text-white lg:col-span-7">
              <img
                src="/editorial/moment-trail.jpg"
                alt="Hành trình Velozone Cycling"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/90 via-[#111214]/60 to-[#111214]/45" />
              <div className="relative z-10 max-w-md">
                <span className="inline-block rounded-full bg-[#D9F95F] px-3.5 py-1 text-[11px] font-bold text-[#111214]">
                  Từ năm {siteConfig.sinceYear}
                </span>
                <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight">
                  {siteConfig.storyTitle}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {siteConfig.storyText}
                </p>
                <Link
                  to="/products"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#111214] transition hover:bg-[#D9F95F]"
                >
                  <span>{siteConfig.storyCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Stacked Cards: Sage Newsletter + Obsidian Community */}
            <div className="grid gap-5 lg:col-span-5">
              {/* Top: Receive our Newsletter (Clean Soft Sage Card) */}
              <div className="relative flex min-h-[175px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#C6DFCF] bg-[#DCECE2] px-7 py-9 text-center text-[#111214]">
                <img
                  src="/clean/shimano-deore-groupset.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute -right-10 -top-8 h-48 w-48 object-contain opacity-15"
                />
                <div className="relative z-10 w-full max-w-sm">
                  <h3 className="font-display text-lg font-semibold tracking-tight">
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
                      placeholder="Nhập email của bạn..."
                      className="flex-1 rounded-full border border-black/10 bg-white px-4 py-2.5 text-xs text-[#111214] placeholder:text-neutral-400 focus:border-[#111214] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-[#111214] px-5 py-2.5 font-display text-xs font-semibold text-white transition hover:bg-[var(--color-accent)]"
                    >
                      {siteConfig.newsletterCta}
                    </button>
                  </form>
                </div>
              </div>

              {/* Bottom: Join our Community (Jet Black Card with Lime hover) */}
              <div className="relative flex min-h-[175px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#111214] px-7 py-9 text-center text-white">
                <img
                  src="/clean/fascino-328-black.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute -bottom-10 left-1/2 w-72 -translate-x-1/2 object-contain opacity-15"
                />
                <div className="relative z-10">
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {siteConfig.communityTitle}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-400">
                    Kết nối cùng hàng nghìn tay lái Velozone mỗi tuần
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    {[
                      { label: 'Facebook Cộng đồng', Icon: FacebookIcon },
                      { label: 'Instagram Cộng đồng', Icon: InstagramIcon },
                      { label: 'YouTube Cộng đồng', Icon: YoutubeIcon },
                    ].map(({ label, Icon }) => (
                      <a
                        key={label}
                        href="#moments"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111214] transition hover:bg-[#D9F95F]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHARE YOUR MOMENTS WITH US (#velozone) */}
      <section id="moments" className="pb-20 pt-2">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="relative mb-8 flex items-end justify-between px-1">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Community Feed
              </span>
              <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
                {siteConfig.momentsTitle}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-black/[0.04] md:block lg:text-[74px]"
            >
              {siteConfig.momentsWatermark}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.moments.map((item) => {
              const liked = Boolean(likedIds[item.id])
              return (
                <article
                  key={item.id}
                  className="vz-card overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(17,18,20,0.07)]"
                >
                  {/* Clean Header Pill Strip */}
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111214] text-[10px] font-bold uppercase text-[#D9F95F]">
                        {item.handle.slice(1, 2)}
                      </span>
                      <span className="text-xs font-semibold text-[#111214]">{item.handle}</span>
                    </div>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500">
                      <InstagramIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Square Media */}
                  <div className="px-3">
                    <div
                      className={`aspect-square w-full overflow-hidden rounded-2xl ${
                        item.studioSurface
                          ? 'flex items-center justify-center bg-[#F5F7F6] p-6'
                          : 'bg-neutral-100'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.caption}
                        loading="lazy"
                        className={`h-full w-full transition duration-500 hover:scale-105 ${
                          item.studioSurface ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Caption + Likes */}
                  <div className="p-4">
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#6B7280]">
                      {item.caption}
                    </p>
                    <div className="mt-3.5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleLike(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                          liked
                            ? 'bg-[#EEF7F1] text-[#15803D]'
                            : 'bg-[#F3F4F6] text-neutral-600 hover:bg-[#111214] hover:text-white'
                        }`}
                        aria-pressed={liked}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-[#16A34A] text-[#16A34A]' : ''}`} />
                        <span>{item.likes + (liked ? 1 : 0)}</span>
                      </button>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-3 py-1 text-xs text-neutral-500">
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
