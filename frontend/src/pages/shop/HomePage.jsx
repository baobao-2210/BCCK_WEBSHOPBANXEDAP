import { ChevronLeft, ChevronRight, Heart, MessageCircle } from 'lucide-react'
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
      <g stroke="#B8B6B1" strokeWidth="0.7">
        <path d="M-20 330 C 80 280, 140 240, 230 250 C 310 260, 390 310, 520 350" />
        <path d="M-20 300 C 90 245, 160 205, 250 220 C 330 232, 410 288, 560 350" />
        <path d="M-20 270 C 100 210, 175 170, 270 190 C 350 208, 435 270, 600 350" />
        <path d="M-20 240 C 110 175, 190 135, 290 165 C 375 190, 460 258, 630 350" />
        <path d="M-20 210 C 125 145, 210 110, 315 145 C 400 174, 490 250, 650 345" />
        <path d="M-20 180 C 140 120, 225 90, 335 130 C 425 162, 515 245, 650 330" />
        <path d="M40 360 L 120 190 L 245 145 L 365 215 L 490 355" strokeOpacity="0.45" />
        <path d="M120 360 L 185 160 L 295 160 L 420 245 L 545 355" strokeOpacity="0.35" />
        <path d="M0 295 L 185 160 L 365 215 L 580 345" strokeOpacity="0.3" />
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
      {/* 1. STUDIO HERO SECTION */}
      <section className="hero-studio-bg relative overflow-hidden border-b border-neutral-200/70">
        <TopographicWireframe />

        {/* Vertical left social rail (matching reference) */}
        <div className="pointer-events-auto absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex">
          <span
            className="text-[9px] font-medium uppercase tracking-[0.26em] text-neutral-400"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Theo dõi chúng tôi
          </span>
          <span className="h-8 w-px bg-neutral-300" />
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
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3A3A3A] text-white transition hover:bg-[var(--color-bronze)]"
              >
                <Icon className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto grid min-h-[540px] max-w-[1280px] items-center gap-8 px-5 py-14 sm:px-8 lg:min-h-[600px] lg:grid-cols-12 lg:px-14 lg:py-16">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#2B2B2B] sm:text-5xl">
              {currentSlide.title}
            </h1>
            <p className="font-display mt-2 text-lg font-light uppercase tracking-[0.28em] text-[#555555] sm:text-2xl">
              {currentSlide.subtitle}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#7A7A78]">
              {currentSlide.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to={`/products/${currentSlide.productSlug}`}
                className="inline-flex items-center justify-center bg-[var(--color-bronze)] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white shadow-sm transition hover:bg-[var(--color-bronze-dark)]"
              >
                {currentSlide.ctaText}
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#555555] transition hover:text-[#1F1F1F]"
              >
                <span>{currentSlide.secondaryText}</span>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--color-bronze)]" />
              </Link>
            </div>

            {/* Carousel Controls (matching reference bottom-left circles + dashes) */}
            <div className="mt-14 flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white/80 text-[#3A3A3A] transition hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
                aria-label="Mẫu xe trước"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white/80 text-[#3A3A3A] transition hover:border-[var(--color-bronze)] hover:text-[var(--color-bronze)]"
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
                    className={`h-[2px] transition-all ${
                      idx === slideIdx
                        ? 'w-8 bg-[var(--color-bronze)]'
                        : 'w-4 bg-neutral-300 hover:bg-neutral-500'
                    }`}
                  />
                ))}
                <span className="ml-2 font-display text-[10px] font-medium tracking-[0.18em] text-neutral-400">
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
                className="relative z-10 max-h-[420px] w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.12)] transition-all duration-500 sm:max-h-[470px]"
              />
              {/* Soft elliptical studio floor contact shadow */}
              <div
                aria-hidden="true"
                className="bike-floor-shadow absolute -bottom-3 left-1/2 z-0 h-10 w-[76%] -translate-x-1/2 rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNER BRAND STRIP */}
      <section aria-label="Thương hiệu đối tác" className="border-b border-neutral-100 bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-6 px-5 py-9 sm:grid-cols-3 sm:px-8 lg:grid-cols-6 lg:px-14">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.id}`}
              className="group flex flex-col items-center justify-center py-2 text-center opacity-65 transition hover:opacity-100"
            >
              <span className="font-display text-sm font-bold tracking-[0.26em] text-[#2B2B2B] transition group-hover:text-[var(--color-bronze)]">
                {brand.name}
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                {brand.tagline}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS (Asymmetric Bento Grid matching reference) */}
      <section id="featured" className="bg-[#F5F5F3] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          {/* Editorial Section Header with giant faint watermark */}
          <div className="relative mb-10 flex items-end justify-between">
            <h2 className="relative z-10 font-display text-2xl font-medium tracking-tight text-[#2B2B2B] sm:text-[28px]">
              {siteConfig.featuredTitle}
            </h2>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-black/[0.045] md:block lg:text-[78px]"
            >
              {siteConfig.featuredWatermark}
            </span>
          </div>

          {/* 3-Column Bento Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
            {/* Tall Left Card (row-span-2) */}
            <Link
              to={fc.tall.link}
              className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-white p-7 shadow-[0_2px_18px_rgba(0,0,0,0.03)] transition hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)] md:row-span-2"
            >
              <div>
                <p className="font-display text-xl font-light text-[#555555]">{fc.tall.eyebrow}</p>
                <h3 className="mt-1 text-sm font-medium text-[#7A7A78]">{fc.tall.title}</h3>
              </div>
              <div className="my-6 flex flex-1 items-center justify-center">
                <img
                  src={fc.tall.image}
                  alt={fc.tall.title}
                  loading="lazy"
                  className="max-h-[250px] w-auto object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-end">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#555555] transition group-hover:text-[var(--color-bronze)]">
                  {fc.tall.cta} <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </Link>

            {/* Middle Top Card */}
            <Link
              to={fc.topMid.link}
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden bg-white p-6 shadow-[0_2px_18px_rgba(0,0,0,0.03)] transition hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-lg font-medium text-[var(--color-bronze)]">
                    {fc.topMid.eyebrow}
                  </p>
                  <h3 className="mt-1 max-w-[140px] text-xs font-medium leading-relaxed text-[#555555]">
                    {fc.topMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A7A78] transition group-hover:text-[var(--color-bronze)]">
                  {fc.topMid.cta} <ChevronRight className="h-3 w-3" />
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
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden bg-white p-6 shadow-[0_2px_18px_rgba(0,0,0,0.03)] transition hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-sm font-medium text-[#2B2B2B]">
                    {fc.topRight.eyebrow}
                  </p>
                  <h3 className="mt-1 max-w-[130px] text-xs font-medium leading-relaxed text-[#555555]">
                    {fc.topRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A7A78] transition group-hover:text-[var(--color-bronze)]">
                  {fc.topRight.cta} <ChevronRight className="h-3 w-3" />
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
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden bg-white p-6 shadow-[0_2px_18px_rgba(0,0,0,0.03)] transition hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-bronze)]">
                    {fc.bottomMid.eyebrow}
                  </p>
                  <h3 className="mt-1.5 max-w-[140px] text-xs font-medium leading-relaxed text-[#555555]">
                    {fc.bottomMid.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A7A78] transition group-hover:text-[var(--color-bronze)]">
                  {fc.bottomMid.cta} <ChevronRight className="h-3 w-3" />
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
              className="group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden bg-white p-6 shadow-[0_2px_18px_rgba(0,0,0,0.03)] transition hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2B2B]">
                    {fc.bottomRight.eyebrow}
                  </p>
                  <h3 className="mt-1.5 max-w-[140px] text-xs font-medium leading-relaxed text-[#555555]">
                    {fc.bottomRight.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A7A78] transition group-hover:text-[var(--color-bronze)]">
                  {fc.bottomRight.cta} <ChevronRight className="h-3 w-3" />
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

          {/* Full-width Bronze CTA bar (exact reference match) */}
          <Link
            to="/products"
            className="mt-6 block w-full bg-[var(--color-bronze)] py-4 text-center font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-[var(--color-bronze-dark)]"
          >
            {siteConfig.featuredCta}
          </Link>
        </div>
      </section>

      {/* 4. ABOUT US — DARK EDITORIAL SPLIT GRID */}
      <section id="about-us" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          <div className="relative mb-10 flex items-end justify-between">
            <h2 className="relative z-10 font-display text-2xl font-medium tracking-tight text-[#2B2B2B] sm:text-[28px]">
              {siteConfig.aboutTitle}
            </h2>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-black/[0.045] md:block lg:text-[78px]"
            >
              {siteConfig.aboutWatermark}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Large Story Card */}
            <div className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden bg-[#2C2D30] px-8 py-14 text-center text-white lg:col-span-7">
              <img
                src="/editorial/moment-trail.jpg"
                alt="Hành trình Velozone Cycling"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-45 grayscale-[35%] transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1F22]/85 via-[#25262A]/60 to-[#1E1F22]/55" />
              <div className="relative z-10 max-w-md">
                <h3 className="font-display text-2xl font-medium tracking-wide">
                  {siteConfig.storyTitle}
                </h3>
                <p className="mt-4 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {siteConfig.storyText}
                </p>
                <Link
                  to="/products"
                  className="mt-7 inline-block bg-white px-8 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2B2B2B] transition hover:bg-[#EAE7E1]"
                >
                  {siteConfig.storyCta}
                </Link>
              </div>
            </div>

            {/* Right Stacked Cards: Newsletter + Community */}
            <div className="grid gap-5 lg:col-span-5">
              {/* Top: Receive our Newsletter */}
              <div className="relative flex min-h-[172px] flex-col items-center justify-center overflow-hidden bg-[#323438] px-6 py-9 text-center text-white">
                <img
                  src="/clean/shimano-deore-groupset.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute -right-10 -top-8 h-56 w-56 object-contain opacity-15"
                />
                <div className="relative z-10 w-full max-w-sm">
                  <h3 className="font-display text-base font-medium tracking-wide">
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
                      className="flex-1 border border-white/40 bg-black/25 px-3.5 py-2.5 text-[11px] tracking-[0.12em] text-white placeholder:text-neutral-300 focus:border-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-white px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2B2B2B] transition hover:bg-[#EAE7E1]"
                    >
                      {siteConfig.newsletterCta}
                    </button>
                  </form>
                </div>
              </div>

              {/* Bottom: Join our Community */}
              <div className="relative flex min-h-[172px] flex-col items-center justify-center overflow-hidden bg-[#3B3D40] px-6 py-9 text-center text-white">
                <img
                  src="/clean/fascino-328-black.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute -bottom-10 left-1/2 w-80 -translate-x-1/2 object-contain opacity-15"
                />
                <div className="relative z-10">
                  <h3 className="font-display text-base font-medium tracking-wide">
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
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2B2B2B] transition hover:bg-[var(--color-bronze)] hover:text-white"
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
      <section id="moments" className="border-t border-neutral-100 bg-white pb-24 pt-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
          <div className="relative mb-10 flex items-end justify-between">
            <h2 className="relative z-10 font-display text-2xl font-medium tracking-tight text-[#2B2B2B] sm:text-[28px]">
              {siteConfig.momentsTitle}
            </h2>
            <span
              aria-hidden="true"
              className="editorial-watermark pointer-events-none hidden select-none text-5xl text-black/[0.045] md:block lg:text-[78px]"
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
                  className="overflow-hidden border border-neutral-200/80 bg-white shadow-[0_2px_14px_rgba(0,0,0,0.03)] transition hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)]"
                >
                  {/* Dark Social Header Strip */}
                  <div className="flex items-center justify-between bg-[#2B2B2B] px-3.5 py-2.5 text-white">
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-bronze)] text-[10px] font-semibold uppercase">
                        {item.handle.slice(1, 2)}
                      </span>
                      <span className="text-[11px] font-medium tracking-wide text-neutral-200">
                        {item.handle}
                      </span>
                    </div>
                    <InstagramIcon className="h-3.5 w-3.5 text-neutral-400" />
                  </div>

                  {/* Square Media */}
                  <div
                    className={`aspect-square w-full overflow-hidden ${
                      item.studioSurface
                        ? 'flex items-center justify-center bg-[#F3F3F1] p-6'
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
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#666664]">
                      {item.caption}
                    </p>
                    <div className="mt-3 flex items-center gap-4 border-t border-neutral-100 pt-3 text-[11px] text-neutral-400">
                      <button
                        type="button"
                        onClick={() => toggleLike(item.id)}
                        className={`inline-flex items-center gap-1 transition ${
                          liked ? 'text-rose-600' : 'hover:text-[#2B2B2B]'
                        }`}
                        aria-pressed={liked}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-rose-600' : ''}`} />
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
