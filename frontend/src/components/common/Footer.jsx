import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/components/common/SocialIcons'
import { useMockStore } from '@/store/useMockStore'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const brandName = useMockStore((s) => s.siteConfig.brandName)
  const showToast = useMockStore((s) => s.showToast)
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    showToast(`Đã đăng ký nhận bản tin với ${email.trim()}`)
    setEmail('')
  }

  return (
    <footer className="bg-[#111214] text-neutral-300">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Col 1: Find Us */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Hệ thống cửa hàng
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/products" className="transition hover:text-[#D9F95F]">
                  Showroom Quận 1, TP.HCM
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-[#D9F95F]">
                  Showroom Hoàn Kiếm, Hà Nội
                </Link>
              </li>
              <li>
                <a href="/#about-us" className="transition hover:text-[#D9F95F]">
                  Điều khoản &amp; Bảo hành
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Customer Service */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Chăm sóc khách hàng
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/cart" className="transition hover:text-[#D9F95F]">
                  Giỏ hàng &amp; Giao nhận
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition hover:text-[#D9F95F]">
                  Thanh toán trực tuyến
                </Link>
              </li>
              <li>
                <Link to="/products?category=parts" className="transition hover:text-[#D9F95F]">
                  Bảo dưỡng &amp; Phụ tùng
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-[#D9F95F]">
                  Tài khoản thành viên
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Center Brand + Socials */}
          <div className="flex flex-col items-start lg:items-center lg:text-center">
            <Link to="/" className="inline-flex items-center transition hover:opacity-90" aria-label={brandName}>
              <img
                src="/brand/velozone-logo-light.png"
                alt={brandName}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
              Theo dõi chúng tôi
            </p>
            <div className="mt-3.5 flex items-center gap-2.5">
              {[
                { label: 'Facebook', Icon: FacebookIcon },
                { label: 'Instagram', Icon: InstagramIcon },
                { label: 'YouTube', Icon: YoutubeIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="/#moments"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-neutral-200 transition hover:bg-[#D9F95F] hover:text-[#111214]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 4: About Us */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Về chúng tôi
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-400">
              <li>
                <a href="/#about-us" className="transition hover:text-[#D9F95F]">
                  Câu chuyện thương hiệu
                </a>
              </li>
              <li>
                <a href="/#featured" className="transition hover:text-[#D9F95F]">
                  Bộ sưu tập 2026
                </a>
              </li>
              <li>
                <a href="/#moments" className="transition hover:text-[#D9F95F]">
                  Cộng đồng đạp xe
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Newsletter */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Bản tin
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-neutral-400">
              Đăng ký nhận tin ra mắt mẫu xe mới, ưu đãi độc quyền và lịch đạp xe cuối tuần.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
              <label htmlFor="footer-newsletter-email" className="visually-hidden">
                Email đăng ký nhận bản tin
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                spellCheck="false"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn..."
                className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white placeholder:text-neutral-400 focus:border-[#D9F95F] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#D9F95F] py-2.5 font-display text-xs font-bold text-[#111214] transition hover:bg-white"
              >
                Đăng ký ngay
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {brandName}. All rights reserved.
          </p>
          <p>Clean Modern Cycling UI · White · Black · Green</p>
        </div>
      </div>
    </footer>
  )
}
