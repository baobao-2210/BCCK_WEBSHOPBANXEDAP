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
    <footer className="rounded-tl-[44px] bg-[#111214] text-neutral-300">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h2 className="font-display text-xs font-semibold text-white">Hệ thống cửa hàng</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/products" className="transition hover:text-white">
                  Showroom Quận 1, TP.HCM
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-white">
                  Showroom Hoàn Kiếm, Hà Nội
                </Link>
              </li>
              <li>
                <a href="/#about-us" className="transition hover:text-white">
                  Điều khoản &amp; Bảo hành
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold text-white">Chăm sóc khách hàng</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Giỏ hàng &amp; Giao nhận
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition hover:text-white">
                  Thanh toán trực tuyến
                </Link>
              </li>
              <li>
                <Link to="/products?category=parts" className="transition hover:text-white">
                  Bảo dưỡng &amp; Phụ tùng
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-white">
                  Tài khoản thành viên
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start lg:items-center lg:text-center">
            <Link to="/" className="inline-flex items-center transition hover:opacity-90" aria-label={brandName}>
              <img
                src="/brand/velozone-logo-light.png"
                alt={brandName}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <div className="mt-5 flex items-center gap-2">
              {[
                { label: 'Facebook', Icon: FacebookIcon },
                { label: 'Instagram', Icon: InstagramIcon },
                { label: 'YouTube', Icon: YoutubeIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="/#moments"
                  aria-label={label}
                  className="vz-btn-asym flex h-8 w-8 items-center justify-center bg-white/10 text-neutral-200 transition hover:bg-[#D9F95F] hover:text-[#111214]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold text-white">Về chúng tôi</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
              <li>
                <a href="/#about-us" className="transition hover:text-white">
                  Câu chuyện thương hiệu
                </a>
              </li>
              <li>
                <a href="/#featured" className="transition hover:text-white">
                  Bộ sưu tập 2026
                </a>
              </li>
              <li>
                <a href="/#moments" className="transition hover:text-white">
                  Cộng đồng đạp xe
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold text-white">Bản tin</h2>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              Nhận tin ra mắt mẫu xe mới và ưu đãi thành viên.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 space-y-2">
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
                placeholder="Email của bạn"
                className="vz-btn-asym w-full bg-white/10 px-4 py-2.5 text-xs text-white placeholder:text-neutral-400 focus:bg-white/15 focus:outline-none"
              />
              <button
                type="submit"
                className="vz-btn-asym w-full bg-[#D9F95F] py-2.5 font-display text-xs font-semibold text-[#111214] transition hover:bg-white"
              >
                Đăng ký
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {brandName}. All rights reserved.
          </p>
          <p>Velozone Cycling Studio</p>
        </div>
      </div>
    </footer>
  )
}
