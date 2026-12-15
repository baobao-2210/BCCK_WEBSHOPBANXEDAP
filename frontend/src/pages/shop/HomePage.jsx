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
    <div className="w-full overflow-x-clip">
      {/* 1. FROSTED GLASS STUDIO HERO (Clean, airy, zero clutter) */}
      <section className="px-4 pt-6 sm:px-8 lg:px-10">
        <div className="glass-ice relative mx-auto max-w-[1280px] overflow-hidden">
          {/* Subtle ambient translucent teal & sage orbs inside the glass stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#5ECBC6]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#CFE4D5]/45 blur-3xl"
          />

          <div className="relative z-10 grid min-h-[520px] items-center gap-8 px-6 py-12 sm:px-12 lg:min-h-[560px] lg:grid-cols-12 lg:px-14 lg:py-14">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <span className="inline-block bg-[#D9F95F] px-3 py-1 text-xs font-semibold text-[#111214]">
                Bộ sưu tập 2026
              </span>

              <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight text-[#111214] sm:text-5xl">
                {currentSlide.title}
              </h1>
              <p className="font-display mt-2 text-base font-normal tracking-[0.18em] text-[#4B5563] uppercase sm:text-lg">
                {currentSlide.subtitle}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B7280]">
                {currentSlide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={`/products/${currentSlide.productSlug}`}
                  className="inline-flex items-center gap-3 bg-[#111214] px-6 py-3.5 text-xs font-medium text-white transition hover:bg-[#1f2937]"
                >
                  <span>{currentSlide.ctaText}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 border border-white/90 bg-white/80 px-5 py-3.5 text-xs font-medium text-[#111214] backdrop-blur-md transition hover:bg-white"
                >
                  <span>{currentSlide.secondaryText}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-500" />
                </Link>
              </div>

              {/* Minimal Carousel Controls */}
              <div className="mt-12 flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="flex h-9 w-9 items-center justify-center border border-white/90 bg-white/80 text-[#111214] backdrop-blur-md transition hover:bg-[#111214] hover:text-white"
                  aria-label="Mẫu xe trước"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="flex h-9 w-9 items-center justify-center border border-white/90 bg-white/80 text-[#111214] backdrop-blur-md transition hover:bg-[#111214] hover:text-white"
                  aria-label="Mẫu xe tiếp theo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="ml-3 text-xs font-medium text-neutral-500">
                  {currentSlide.badge}
                </span>
              </div>
            </div>

            {/* Right Cutout Bike Column */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-7">
              <div className="relative flex w-full max-w-[640px] items-center justify-center">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={`${currentSlide.title} ${currentSlide.subtitle}`}
                  fetchPriority="high"
                  width={900}
                  height={620}
                  className="relative z-10 max-h-[410px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.12)] transition-all duration-500 sm:max-h-[450px]"
                />
                <div
                  aria-hidden="true"
                  className="bike-floor-shadow absolute -bottom-3 left-1/2 z-0 h-9 w-[72%] -translate-x-1/2 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FROSTED GLASS BRAND STRIP */}
      <section aria-label="Thương hiệu đối tác" className="px-4 pt-5 sm:px-8 lg:px-10">
        <div className="glass-panel mx-auto grid max-w-[1280px] grid-cols-2 items-center gap-4 px-6 py-6 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.id}`}
              className="group flex flex-col items-center justify-center py-2 text-center transition hover:bg-white/70"
            >
              <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#111214]">
                {brand.name}
              </span>
              <span className="mt-1 text-[10px] text-neutral-400">{brand.tagline}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS (Exact 5-card bento in Glass Ice, Sage, White & Aqua) */}
      <section id="featured" className="px-4 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-8 flex items-end justify-between">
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
            {/* Tall Left Card — Ice-Blue Frosted Glass (matching Cloud Sync card) */}
            <Link
              to={fc.tall.link}
              className="glass-ice group relative flex min-h-[380px] flex-col justify-between overflow-hidden p-7 transition duration-300 hover:-translate-y-0.5 md:row-span-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block bg-[#D9F95F] px-2.5 py-0.5 text-xs font-semibold text-[#111214]">
                    {fc.tall.eyebrow}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-medium text-[#111214]">
                    {fc.tall.title}
                  </h3>
                </div>
                <span className="flex h-8 w-8 items-center justify-center bg-white/80 text-[#111214] transition group-hover:bg-[#111214] group-hover:text-white">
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

              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span>Khung nhôm 6061 · 26&quot;</span>
                <span className="font-medium text-[#111214]">{fc.tall.cta} ›</span>
              </div>
            </Link>

            {/* Middle Top Card — Mint-Sage Frosted Glass (matching BACKUP 76.09 GB card) */}
            <Link
              to={fc.topMid.link}
              className="glass-sage group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block bg-[#D9F95F] px-2.5 py-0.5 text-xs font-semibold text-[#111214]">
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
                className="h-32 w-32 shrink-0 object-contain transition duration-500 group-hover:scale-105 sm:h-36 sm:w-36"
              />
            </Link>

            {/* Right Top Card — Pure White Frosted Glass */}
            <Link
              to={fc.topRight.link}
              className="glass-panel group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5"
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
                className="h-32 w-40 shrink-0 object-contain transition duration-500 group-hover:scale-105"
              />
            </Link>

            {/* Middle Bottom Card — Pure White Frosted Glass */}
            <Link
              to={fc.bottomMid.link}
              className="glass-panel group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5"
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
                className="h-36 w-32 shrink-0 object-contain transition duration-500 group-hover:scale-105"
              />
            </Link>

            {/* Right Bottom Card — Translucent Aqua-Teal Frosted Glass (matching Phân tích Dữ liệu) */}
            <Link
              to={fc.bottomRight.link}
              className="glass-aqua group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-block bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#111214]">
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
                className="h-32 w-36 shrink-0 object-contain transition duration-500 group-hover:scale-105"
              />
            </Link>
          </div>

          <Link
            to="/products"
            className="mt-5 flex w-full items-center justify-center gap-2 bg-[#111214] py-4 font-display text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#1f2937]"
          >
            <span>{siteConfig.featuredCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
          </Link>
        </div>
      </section>

      {/* 4. ABOUT US — CLEAN GLASS SPLIT GRID */}
      <section id="about-us" className="px-4 pb-16 sm:px-8 lg:px-10 lg:pb-20">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-display mb-8 text-2xl font-medium tracking-tight text-[#111214] sm:text-3xl">
            {siteConfig.aboutTitle}
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Large Story Card */}
            <div className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden bg-[#111214] px-8 py-14 text-center text-white lg:col-span-7">
              <img
                src="/editorial/moment-trail.jpg"
                alt="Hành trình Velozone Cycling"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/85 via-[#111214]/45 to-[#111214]/35" />
              <div className="relative z-10 max-w-md">
                <h3 className="font-display text-2xl font-medium">{siteConfig.storyTitle}</h3>
                <p className="mt-3 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {siteConfig.storyText}
                </p>
                <Link
                  to="/products"
                  className="mt-7 inline-flex items-center gap-2 bg-white px-7 py-3 font-display text-xs font-medium text-[#111214] transition hover:bg-[#D9F95F]"
                >
                  <span>{siteConfig.storyCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Stacked Glass Cards */}
            <div className="grid gap-5 lg:col-span-5">
              {/* Top: Mint-Sage Frosted Glass Newsletter */}
              <div className="glass-sage flex min-h-[172px] flex-col items-center justify-center px-6 py-9 text-center text-[#111214]">
                <div className="w-full max-w-sm">
                  <h3 className="font-display text-base font-medium">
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
                      placeholder="Email của bạn"
                      className="flex-1 border border-white/90 bg-white/85 px-3.5 py-2.5 text-xs text-[#111214] placeholder:text-neutral-400 focus:border-[#111214] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#111214] px-5 py-2.5 font-display text-xs font-medium text-white transition hover:bg-[#1f2937]"
                    >
                      {siteConfig.newsletterCta}
                    </button>
                  </form>
                </div>
              </div>

              {/* Bottom: Ice-Blue Frosted Glass Community */}
              <div className="glass-ice flex min-h-[172px] flex-col items-center justify-center px-6 py-9 text-center text-[#111214]">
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
                      className="flex h-9 w-9 items-center justify-center border border-white/90 bg-white/85 text-[#111214] transition hover:bg-[#111214] hover:text-[#D9F95F]"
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

      {/* 5. SHARE YOUR MOMENTS — CLEAN FROSTED GLASS CARDS */}
      <section id="moments" className="px-4 pb-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-display mb-8 text-2xl font-medium tracking-tight text-[#111214] sm:text-3xl">
            {siteConfig.momentsTitle}
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.moments.map((item) => {
              const liked = Boolean(likedIds[item.id])
              return (
                <article
                  key={item.id}
                  className="glass-panel overflow-hidden transition duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center bg-[#111214] text-[10px] font-semibold uppercase text-[#D9F95F]">
                        {item.handle.slice(1, 2)}
                      </span>
                      <span className="text-xs font-medium text-[#111214]">{item.handle}</span>
                    </div>
                    <InstagramIcon className="h-3.5 w-3.5 text-neutral-400" />
                  </div>

                  <div
                    className={`aspect-square w-full overflow-hidden ${
                      item.studioSurface
                        ? 'flex items-center justify-center bg-white/60 p-6'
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
