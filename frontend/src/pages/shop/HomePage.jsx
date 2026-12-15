import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import MountainWireframe from '@/components/common/MountainWireframe'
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
      {/* 1. MINIMALIST HERO — 3D Mountain Wireframe Mesh + Vertical Social Rail (matching reference) */}
      <section className="relative overflow-hidden px-5 pb-12 pt-4 sm:px-8 lg:px-10 lg:pb-16 lg:pt-8">
        <MountainWireframe />

        <div className="relative z-10 mx-auto max-w-[1280px]">
          <div className="grid min-h-[500px] items-center gap-10 lg:min-h-[560px] lg:grid-cols-12">
            {/* Left Column: Vertical Social Rail + Clean Editorial Copy */}
            <div className="flex items-stretch gap-8 lg:col-span-5 lg:gap-10">
              {/* Vertical Text + 3 Circular Social Icons (matching ALL LUXURY BIKES rail) */}
              <div className="hidden flex-col items-center justify-end gap-5 pb-2 sm:flex">
                <span
                  className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#6B7280]"
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                >
                  Velozone All Bikes
                </span>
                <div className="flex flex-col gap-2.5">
                  {[
                    { label: 'Instagram', Icon: InstagramIcon },
                    { label: 'YouTube', Icon: YoutubeIcon },
                    { label: 'Facebook', Icon: FacebookIcon },
                  ].map(({ label, Icon }) => (
                    <a
                      key={label}
                      href="#moments"
                      aria-label={label}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3F4248] text-white transition hover:bg-[#111214]"
                    >
                      <Icon className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Clean Hero Typography, CTAs, and Minimal Carousel Controls */}
              <div className="flex flex-1 flex-col justify-center">
                <h1 className="font-display text-4xl font-semibold tracking-tight text-[#111214] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  {currentSlide.title}
                </h1>
                <p className="font-display mt-2.5 text-lg font-medium uppercase tracking-[0.24em] text-[#4B5563] sm:text-xl">
                  {currentSlide.subtitle}
                </p>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-[#6B7280]">
                  {currentSlide.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    to={`/products/${currentSlide.productSlug}`}
                    className="vz-cta-asym vz-btn-lime-shadow inline-flex items-center gap-3 bg-[#111214] px-7 py-3.5 font-display text-xs font-medium uppercase tracking-[0.14em] text-white"
                  >
                    <span>{currentSlide.ctaText}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D9F95F]" />
                  </Link>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#374151] transition hover:text-[#111214]"
                  >
                    <span>{currentSlide.secondaryText}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-[#111214]" />
                  </Link>
                </div>

                {/* Minimal Circular Prev/Next + Thin Indicator Dashes (matching reference) */}
                <div className="mt-16 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#111214]/25 bg-white/70 text-[#111214] transition hover:border-[#111214] hover:bg-[#111214] hover:text-white"
                    aria-label="Mẫu xe trước"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#111214]/25 bg-white/70 text-[#111214] transition hover:border-[#111214] hover:bg-[#111214] hover:text-white"
                    aria-label="Mẫu xe tiếp theo"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="ml-4 flex items-center gap-2">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Chuyển đến mẫu ${idx + 1}: ${s.title}`}
                        className={`h-[2px] w-6 transition-colors ${
                          idx === slideIdx
                            ? 'bg-[#111214]'
                            : 'bg-[#111214]/20 hover:bg-[#111214]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Pure Clean Floating Bike Cutout */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-7">
              <div className="relative flex w-full max-w-[660px] items-center justify-center py-4">
                <img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt={`${currentSlide.title} ${currentSlide.subtitle}`}
                  fetchPriority="high"
                  decoding="async"
                  width={900}
                  height={620}
                  className="relative z-10 max-h-[420px] w-auto object-contain sm:max-h-[470px]"
                />
                <div
                  aria-hidden="true"
                  className="bike-floor-shadow absolute bottom-1 left-1/2 z-0 h-10 w-[72%] -translate-x-1/2 rounded-full"
                />
              </div>
            </div>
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
            {/* Tall Left — Asymmetric Ice Glass */}
            <Link
              to={fc.tall.link}
              className="glass-ice vz-card-asym vz-depth group relative flex min-h-[380px] flex-col justify-between overflow-hidden p-7 md:row-span-2"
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

            {/* Middle Top — Counter-Asymmetric Mint-Sage Glass */}
            <Link
              to={fc.topMid.link}
              className="glass-sage vz-card-asym-alt vz-depth group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6"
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

            {/* Right Top — Asymmetric White Glass */}
            <Link
              to={fc.topRight.link}
              className="glass-panel vz-card-asym vz-depth group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6"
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

            {/* Middle Bottom — Counter-Asymmetric White Glass */}
            <Link
              to={fc.bottomMid.link}
              className="glass-panel vz-card-asym-alt vz-depth group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6"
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

            {/* Right Bottom — Asymmetric Aqua Glass */}
            <Link
              to={fc.bottomRight.link}
              className="glass-aqua vz-card-asym vz-depth group relative flex min-h-[210px] items-center justify-between gap-4 overflow-hidden p-6"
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
            className="vz-cta-asym vz-btn-depth mt-6 flex w-full items-center justify-center gap-2 bg-[#111214] py-4 font-display text-xs font-medium uppercase tracking-[0.18em] text-white"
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
            <div className="vz-card-asym glass-dark group relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden px-8 py-14 text-center text-white lg:col-span-7">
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
              <div className="glass-sage vz-card-asym-alt flex min-h-[168px] flex-col items-center justify-center px-6 py-8 text-center text-[#111214]">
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

              <div className="glass-ice vz-card-asym flex min-h-[168px] flex-col items-center justify-center px-6 py-8 text-center text-[#111214]">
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
            {siteConfig.moments.map((item, idx) => {
              const liked = Boolean(likedIds[item.id])
              return (
                <article
                  key={item.id}
                  className={`glass-panel vz-depth overflow-hidden ${
                    idx % 2 === 0 ? 'vz-card-asym' : 'vz-card-asym-alt'
                  }`}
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
