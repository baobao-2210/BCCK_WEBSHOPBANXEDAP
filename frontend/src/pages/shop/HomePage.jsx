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
      className="pointer-events-none absolute bottom-0 left-0 h-[72%] w-[64%] opacity-45"
    >
      <g stroke="#059669" strokeOpacity="0.24" strokeWidth="0.9">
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
    <div className="w-full overflow-x-clip bg-white">
      {/* 1. SHARP STUDIO HERO SECTION — White · Jet Black · Forest / Emerald / Volt Green */}
      <section className="hero-studio-bg relative overflow-hidden border-b border-neutral-200">
        <TopographicWireframe />

        {/* Subtle right architectural green accent block behind bike */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[16%] bg-gradient-to-b from-[#0A3D2E]/[0.07] via-[#059669]/[0.05] to-transparent lg:block"
        />

        {/* Vertical left social rail */}
        <div className="pointer-events-auto absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
          <span
            className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#0A3D2E]/60"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Theo dõi chúng tôi
          </span>
          <span className="h-8 w-[2px] bg-[#059669]" />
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
                className="flex h-6 w-6 items-center justify-center bg-[#0A3D2E] text-white transition hover:bg-[#A3E635] hover:text-[#111214]"
              >
                <Icon className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto grid min-h-[540px] max-w-[1280px] items-center gap-8 px-5 py-14 sm:px-8 lg:min-h-[600px] lg:grid-cols-12 lg:px-14 lg:py-16">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 bg-[#0A3D2E] px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#A3E635]">
              <span className="h-1.5 w-1.5 bg-[#A3E635]" />
              Velozone Series 2026
            </span>

            <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-[#111214] sm:text-5xl">
              {currentSlide.title}
            </h1>
            <p className="font-display mt-2 text-lg font-medium uppercase tracking-[0.26em] text-[var(--color-accent)] sm:text-2xl">
              {currentSlide.subtitle}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4B5563]">
              {currentSlide.description}
            </p>

            {/* Sharp Rectangular High-Contrast CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={`/products/${currentSlide.productSlug}`}
                className="group inline-flex items-center gap-3 border-b-2 border-[#A3E635] bg-[#0A3D2E] px-7 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-sm transition hover:bg-[var(--color-accent)]"
              >
                <span>{currentSlide.ctaText}</span>
                <ArrowUpRight className="h-4 w-4 text-[#A3E635] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-1 border border-neutral-300 bg-white px-5 py-3.5 text-xs font-semibold text-[#111214] transition hover:border-[#0A3D2E] hover:text-[#0A3D2E]"
              >
                <span>{currentSlide.secondaryText}</span>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              </Link>
            </div>

            {/* Sharp Square Carousel Controls */}
            <div className="mt-14 flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevSlide}
                className="flex h-9 w-9 items-center justify-center border border-neutral-300 bg-white text-[#111214] transition hover:border-[#0A3D2E] hover:bg-[#0A3D2E] hover:text-[#A3E635]"
                aria-label="Mẫu xe trước"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="flex h-9 w-9 items-center justify-center border border-neutral-300 bg-white text-[#111214] transition hover:border-[#0A3D2E] hover:bg-[#0A3D2E] hover:text-[#A3E635]"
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
                    className={`h-[3px] transition-all ${
                      idx === slideIdx
                        ? 'w-9 bg-[#059669]'
                        : 'w-4 bg-neutral-300 hover:bg-[#0A3D2E]'
                    }`}
                  />
                ))}
                <span className="ml-2 font-display text-[11px] font-bold tracking-[0.18em] text-[#0A3D2E]">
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
                className="relative z-10 max-h-[420px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(10,61,46,0.16)] transition-all duration-500 sm:max-h-[470px]"
              />
              <div
                aria-hidden="true"
                className="bike-floor-shadow absolute -bottom-3 left-1/2 z-0 h-10 w-[76%] -translate-x-1/2 rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNER BRAND STRIP */}
      <section aria-label="Thương hiệu đối tác" className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-4 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:grid-cols-6 lg:px-14">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.id}`}
              className="group flex flex-col items-center justify-center border border-transparent py-2.5 text-center transition hover:border-[#059669]/30 hover:bg-[#F2F7F4]"
            >
              <span className="font-display text-sm font-bold tracking-[0.24em] text-[#111214] transition group-hover:text-[#059669]">
                {brand.name}
              </span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400 group-hover:text-[#0A3D2E]">
                {brand.tagline}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS (Sharp 5-Card Asymmetric Bento with Rich Multi-Tone Green Depth) */}
      <section id="featured" className="bg-[#F3F4F5] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          <div className="relative mb-10 flex items-end justify-between">
            <div className="relative z-10">
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#059669]" />
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669]">
                  Curated Lineup
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111214] sm:text-[28px]">
                {siteConfig.featuredTitle}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-[#0A3D2E]/[0.05] md:block lg:text-[78px]"
            >
              {siteConfig.featuredWatermark}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
            {/* Tall Left Card (row-span-2) — Crisp White with Deep Forest + Emerald Top Bar */}
            <Link
              to={fc.tall.link}
              className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-neutral-200 border-t-[3px] border-t-[#059669] bg-white p-7 transition duration-300 hover:border-[#0A3D2E] hover:shadow-[0_14px_30px_rgba(10,61,46,0.09)] md:row-span-2"
            >
              <div>
                <span className="inline-block bg-[#0A3D2E] px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#A3E635]">
                  {fc.tall.eyebrow}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-[#111214]">
                  {fc.tall.title}
                </h3>
              </div>
              <div className="my-6 flex flex-1 items-center justify-center">
                <img
                  src={fc.tall.image}
                  alt={fc.tall.title}
                  loading="lazy"
                  className="max-h-[250px] w-auto object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
                <span className="text-[11px] font-medium text-neutral-500">Khung nhôm 6061 · 26&quot;</span>
                <span className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669] transition group-hover:text-[#0A3D2E]">
                  {fc.tall.cta} <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            {/* Middle Top Card — MAGNETIC DEEP RACING FOREST GREEN (#0A3D2E) + VOLT LIME (#A3E635) */}
            <Link
              to={fc.topMid.link}
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden border border-[#0A3D2E] bg-[#0A3D2E] p-6 text-white transition duration-300 hover:bg-[#072C21] hover:shadow-[0_14px_30px_rgba(10,61,46,0.25)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block bg-[#A3E635] px-2.5 py-0.5 font-display text-xs font-extrabold tracking-wide text-[#111214]">
                    {fc.topMid.eyebrow}
                  </span>
                  <h3 className="font-display mt-3 max-w-[145px] text-sm font-bold leading-snug text-white">
                    {fc.topMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#A3E635]">
                  {fc.topMid.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <img
                src={fc.topMid.image}
                alt={fc.topMid.title}
                loading="lazy"
                className="h-32 w-32 shrink-0 object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)] transition duration-500 group-hover:scale-105 sm:h-36 sm:w-36"
              />
            </Link>

            {/* Right Top Card — Crisp White with Emerald Accent */}
            <Link
              to={fc.topRight.link}
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden border border-neutral-200 bg-white p-6 transition duration-300 hover:border-[#059669] hover:shadow-[0_14px_30px_rgba(10,61,46,0.08)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#059669]">
                    {fc.topRight.eyebrow}
                  </p>
                  <h3 className="font-display mt-1.5 max-w-[135px] text-sm font-bold leading-snug text-[#111214]">
                    {fc.topRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 transition group-hover:text-[#059669]">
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

            {/* Middle Bottom Card — Crisp White with Emerald Accent */}
            <Link
              to={fc.bottomMid.link}
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden border border-neutral-200 bg-white p-6 transition duration-300 hover:border-[#059669] hover:shadow-[0_14px_30px_rgba(10,61,46,0.08)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block border border-[#059669] px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#059669]">
                    {fc.bottomMid.eyebrow}
                  </span>
                  <h3 className="font-display mt-2.5 max-w-[140px] text-sm font-bold leading-snug text-[#111214]">
                    {fc.bottomMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 transition group-hover:text-[#059669]">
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

            {/* Right Bottom Card — Jet Obsidian Black (#111214) with Emerald & Volt Contrast! */}
            <Link
              to={fc.bottomRight.link}
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden border border-[#111214] bg-[#111214] p-6 text-white transition duration-300 hover:border-[#059669] hover:shadow-[0_14px_30px_rgba(17,18,20,0.22)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#10B981]">
                    {fc.bottomRight.eyebrow}
                  </p>
                  <h3 className="font-display mt-1.5 max-w-[140px] text-sm font-bold leading-snug text-white">
                    {fc.bottomRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#A3E635]">
                  {fc.bottomRight.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="flex h-32 w-36 shrink-0 items-center justify-center bg-white/95 p-3">
                <img
                  src={fc.bottomRight.image}
                  alt={fc.bottomRight.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          </div>

          {/* Full-width Sharp High-Impact CTA Bar */}
          <Link
            to="/products"
            className="mt-6 flex w-full items-center justify-center gap-2 border-b-[3px] border-[#A3E635] bg-[#0A3D2E] py-4 text-center font-display text-xs font-bold uppercase tracking-[0.24em] text-white transition hover:bg-[var(--color-accent)]"
          >
            <span>{siteConfig.featuredCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#A3E635]" />
          </Link>
        </div>
      </section>

      {/* 4. ABOUT US — SHARP DARK FOREST & OBSIDIAN SPLIT GRID */}
      <section id="about-us" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          <div className="relative mb-10 flex items-end justify-between">
            <div className="relative z-10">
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#059669]" />
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669]">
                  Velozone Heritage
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111214] sm:text-[28px]">
                {siteConfig.aboutTitle}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-[#0A3D2E]/[0.05] md:block lg:text-[78px]"
            >
              {siteConfig.aboutWatermark}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Large Story Card */}
            <div className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden bg-[#072C21] px-8 py-14 text-center text-white lg:col-span-7">
              <img
                src="/editorial/moment-trail.jpg"
                alt="Hành trình Velozone Cycling"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#072C21]/92 via-[#0A3D2E]/65 to-[#111214]/55" />
              <div className="relative z-10 max-w-md">
                <span className="inline-block bg-[#A3E635] px-3 py-1 font-display text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#111214]">
                  Since {siteConfig.sinceYear}
                </span>
                <h3 className="font-display mt-4 text-2xl font-bold tracking-wide">
                  {siteConfig.storyTitle}
                </h3>
                <p className="mt-4 text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
                  {siteConfig.storyText}
                </p>
                <Link
                  to="/products"
                  className="mt-7 inline-flex items-center gap-2 bg-white px-8 py-3 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A3D2E] transition hover:bg-[#A3E635] hover:text-[#111214]"
                >
                  <span>{siteConfig.storyCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Stacked Cards: Deep Forest Newsletter + Jet Black Community */}
            <div className="grid gap-5 lg:col-span-5">
              {/* Top: Deep Racing Forest Newsletter */}
              <div className="relative flex min-h-[172px] flex-col items-center justify-center overflow-hidden border-l-4 border-[#A3E635] bg-[#0A3D2E] px-6 py-9 text-center text-white">
                <img
                  src="/clean/shimano-deore-groupset.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute -right-10 -top-8 h-52 w-52 object-contain opacity-12"
                />
                <div className="relative z-10 w-full max-w-sm">
                  <h3 className="font-display text-base font-bold tracking-wide">
                    {siteConfig.newsletterTitle}
                  </h3>
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-0"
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
                      placeholder="EMAIL CỦA BẠN"
                      className="flex-1 border border-emerald-200/35 bg-black/25 px-3.5 py-2.5 text-[11px] tracking-[0.12em] text-white placeholder:text-emerald-100/60 focus:border-[#A3E635] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#A3E635] px-5 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#111214] transition hover:bg-white"
                    >
                      {siteConfig.newsletterCta}
                    </button>
                  </form>
                </div>
              </div>

              {/* Bottom: Jet Obsidian Community with Vibrant Emerald Stripe */}
              <div className="relative flex min-h-[172px] flex-col items-center justify-center overflow-hidden border-l-4 border-[#059669] bg-[#111214] px-6 py-9 text-center text-white">
                <img
                  src="/clean/fascino-328-black.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute -bottom-10 left-1/2 w-80 -translate-x-1/2 object-contain opacity-15"
                />
                <div className="relative z-10">
                  <h3 className="font-display text-base font-bold tracking-wide">
                    {siteConfig.communityTitle}
                  </h3>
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
                        className="flex h-9 w-9 items-center justify-center bg-white text-[#111214] transition hover:bg-[#A3E635]"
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
      <section id="moments" className="border-t border-neutral-200 bg-[#F3F4F5] pb-24 pt-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          <div className="relative mb-10 flex items-end justify-between">
            <div className="relative z-10">
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-6 bg-[#059669]" />
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#059669]">
                  Community Feed
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111214] sm:text-[28px]">
                {siteConfig.momentsTitle}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-[#0A3D2E]/[0.05] md:block lg:text-[78px]"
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
                  className="overflow-hidden border border-neutral-200 bg-white transition hover:border-[#059669] hover:shadow-[0_12px_28px_rgba(10,61,46,0.09)]"
                >
                  {/* Deep Forest Header Strip */}
                  <div className="flex items-center justify-between bg-[#0A3D2E] px-3.5 py-2.5 text-white">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center bg-[#A3E635] text-[10px] font-extrabold uppercase text-[#111214]">
                        {item.handle.slice(1, 2)}
                      </span>
                      <span className="text-[11px] font-semibold tracking-wide text-emerald-50">
                        {item.handle}
                      </span>
                    </div>
                    <InstagramIcon className="h-3.5 w-3.5 text-[#A3E635]" />
                  </div>

                  {/* Square Media */}
                  <div
                    className={`aspect-square w-full overflow-hidden ${
                      item.studioSurface
                        ? 'flex items-center justify-center bg-[#F6F8F7] p-6'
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

                  {/* Caption + Likes */}
                  <div className="p-4">
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                      {item.caption}
                    </p>
                    <div className="mt-3 flex items-center gap-4 border-t border-neutral-100 pt-3 text-[11px] text-neutral-500">
                      <button
                        type="button"
                        onClick={() => toggleLike(item.id)}
                        className={`inline-flex items-center gap-1 font-semibold transition ${
                          liked ? 'text-[#059669]' : 'hover:text-[#0A3D2E]'
                        }`}
                        aria-pressed={liked}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-[#059669] text-[#059669]' : ''}`} />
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
