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
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0A3D2E] via-[#059669] to-[#A3E635]" />

      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Col 1 */}
          <div>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Hệ thống cửa hàng
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/products" className="transition hover:text-[#A3E635]">
                  Showroom Quận 1, TP.HCM
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-[#A3E635]">
                  Showroom Hoàn Kiếm, Hà Nội
                </Link>
              </li>
              <li>
                <a href="/#about-us" className="transition hover:text-[#A3E635]">
                  Điều khoản &amp; Bảo hành
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Chăm sóc khách hàng
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/cart" className="transition hover:text-[#A3E635]">
                  Giỏ hàng &amp; Giao nhận
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition hover:text-[#A3E635]">
                  Thanh toán trực tuyến
                </Link>
              </li>
              <li>
                <Link to="/products?category=parts" className="transition hover:text-[#A3E635]">
                  Bảo dưỡng &amp; Phụ tùng
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-[#A3E635]">
                  Tài khoản thành viên
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col items-start lg:items-center lg:text-center">
            <Link to="/" className="inline-flex items-center transition hover:opacity-90" aria-label={brandName}>
              <img
                src="/brand/velozone-logo-light.png"
                alt={brandName}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#10B981]">
              Theo dõi chúng tôi
            </p>
            <div className="mt-3.5 flex items-center gap-2">
              {[
                { label: 'Facebook', Icon: FacebookIcon },
                { label: 'Instagram', Icon: InstagramIcon },
                { label: 'YouTube', Icon: YoutubeIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="/#moments"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center border border-white/15 bg-white/5 text-neutral-200 transition hover:border-[#A3E635] hover:bg-[#A3E635] hover:text-[#111214]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 4 */}
          <div>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Về chúng tôi
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-neutral-400">
              <li>
                <a href="/#about-us" className="transition hover:text-[#A3E635]">
                  Câu chuyện thương hiệu
                </a>
              </li>
              <li>
                <a href="/#featured" className="transition hover:text-[#A3E635]">
                  Bộ sưu tập 2026
                </a>
              </li>
              <li>
                <a href="/#moments" className="transition hover:text-[#A3E635]">
                  Cộng đồng đạp xe
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5 */}
          <div>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white">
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
                placeholder="EMAIL CỦA BẠN"
                className="w-full border border-neutral-600 bg-transparent px-3.5 py-2.5 text-[11px] tracking-[0.12em] text-white placeholder:text-neutral-500 focus:border-[#A3E635] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full bg-[#A3E635] py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#111214] transition hover:bg-[#10B981] hover:text-white"
              >
                Đăng ký
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-[11px] tracking-[0.12em] text-neutral-500 sm:flex-row">
          <p className="uppercase">
            © {CURRENT_YEAR} {brandName}. All rights reserved.
          </p>
          <p>Velozone Cycling Studio · White · Black · Multi-Green</p>
        </div>
      </div>
    </footer>
  )
}
