import { Check, Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { useMockStore } from '@/store/useMockStore'

const ACCENT_PRESETS = [
  { name: 'Fresh Green (Mặc định)', hex: '#16A34A' },
  { name: 'Forest Emerald', hex: '#15803D' },
  { name: 'Mint Teal', hex: '#0D9488' },
  { name: 'Jet Black', hex: '#111214' },
  { name: 'Leaf Lime', hex: '#65A30D' },
]

export default function MockStudioDrawer() {
  const {
    editorOpen,
    setEditorOpen,
    siteConfig,
    products,
    updateSiteConfig,
    updateHeroSlide,
    updateProduct,
    updateProductPrice,
    resetAllMockData,
    showToast,
  } = useMockStore()

  const [activeTab, setActiveTab] = useState('landing')
  const [copied, setCopied] = useState(false)

  if (!editorOpen) return null

  const hero0 = siteConfig.heroSlides[0]

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify({ siteConfig, products }, null, 2))
      setCopied(true)
      showToast('Đã sao chép cấu hình JSON vào bộ nhớ tạm')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('Không thể sao chép tự động, vui lòng kiểm tra quyền trình duyệt', 'info')
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-studio-title"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF7F1] text-[#16A34A]">
              <SlidersHorizontal className="h-4 w-4" />
            </span>
            <div>
              <h2 id="mock-studio-title" className="font-display text-sm font-semibold text-[#111214]">
                Chỉnh sửa giao diện Mock
              </h2>
              <p className="text-[11px] text-neutral-500">
                Mọi thay đổi được lưu tức thì trên trình duyệt
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditorOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500 transition hover:bg-[#111214] hover:text-white"
            aria-label="Đóng bảng chỉnh sửa"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Pill Tabs */}
        <div className="p-4 pb-2">
          <div className="grid grid-cols-2 gap-1.5 rounded-full bg-[#F3F4F6] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('landing')}
              className={`rounded-full py-2 transition ${
                activeTab === 'landing'
                  ? 'bg-[#111214] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-[#111214]'
              }`}
            >
              Landing Page
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`rounded-full py-2 transition ${
                activeTab === 'products'
                  ? 'bg-[#111214] text-white shadow-xs'
                  : 'text-neutral-600 hover:text-[#111214]'
              }`}
            >
              Sản phẩm ({products.length})
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 pt-4 text-sm">
          {activeTab === 'landing' ? (
            <>
              <div>
                <label htmlFor="edit-brand" className="block text-xs font-semibold text-neutral-600">
                  Tên thương hiệu
                </label>
                <input
                  id="edit-brand"
                  type="text"
                  value={siteConfig.brandName}
                  onChange={(e) => updateSiteConfig({ brandName: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-neutral-600">
                  Màu nhấn chủ đạo (Accent)
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ACCENT_PRESETS.map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() => updateSiteConfig({ accentColor: preset.hex })}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                        siteConfig.accentColor === preset.hex
                          ? 'border-[#111214] bg-[#111214] font-semibold text-white'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/40"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-neutral-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111214]">
                  Banner chính (Slide 01)
                </p>
                <div>
                  <label htmlFor="edit-hero-title" className="block text-xs text-neutral-500">
                    Tiêu đề lớn
                  </label>
                  <input
                    id="edit-hero-title"
                    type="text"
                    value={hero0.title}
                    onChange={(e) => updateHeroSlide(0, { title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3.5 py-2 text-sm focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="edit-hero-sub" className="block text-xs text-neutral-500">
                    Tiêu đề phụ
                  </label>
                  <input
                    id="edit-hero-sub"
                    type="text"
                    value={hero0.subtitle}
                    onChange={(e) => updateHeroSlide(0, { subtitle: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3.5 py-2 text-sm focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="edit-hero-desc" className="block text-xs text-neutral-500">
                    Mô tả ngắn
                  </label>
                  <textarea
                    id="edit-hero-desc"
                    rows={3}
                    value={hero0.description}
                    onChange={(e) => updateHeroSlide(0, { description: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3.5 py-2 text-sm focus:bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="edit-hero-cta" className="block text-xs text-neutral-500">
                    Nhãn nút CTA
                  </label>
                  <input
                    id="edit-hero-cta"
                    type="text"
                    value={hero0.ctaText}
                    onChange={(e) => updateHeroSlide(0, { ctaText: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3.5 py-2 text-sm focus:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-neutral-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111214]">
                  Chữ chìm trang trí (Watermark)
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="edit-wm-featured" className="block text-xs text-neutral-500">
                      Featured
                    </label>
                    <input
                      id="edit-wm-featured"
                      type="text"
                      value={siteConfig.featuredWatermark}
                      onChange={(e) => updateSiteConfig({ featuredWatermark: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-wm-about" className="block text-xs text-neutral-500">
                      About Us
                    </label>
                    <input
                      id="edit-wm-about"
                      type="text"
                      value={siteConfig.aboutWatermark}
                      onChange={(e) => updateSiteConfig({ aboutWatermark: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-neutral-200 bg-[#F8F9FA] px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3.5">
              <p className="text-xs text-neutral-500">
                Chỉnh nhanh tên sản phẩm hoặc giá bán (VND) để xem thay đổi trực tiếp trên Danh mục và
                Chi tiết:
              </p>
              {products.map((product) => {
                const v0 = product.variants[0]
                return (
                  <div
                    key={product.id}
                    className="space-y-2.5 rounded-2xl border border-black/[0.06] bg-[#F8F9FA] p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]?.image_url}
                        alt={product.name}
                        className="h-11 w-14 rounded-xl bg-white object-contain p-1"
                      />
                      <input
                        type="text"
                        aria-label={`Tên sản phẩm ${product.id}`}
                        value={product.name}
                        onChange={(e) => updateProduct(product.id, { name: e.target.value })}
                        className="flex-1 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-medium text-neutral-500">
                          Giá gốc (VND)
                        </label>
                        <input
                          type="number"
                          step="50000"
                          value={v0?.price || 0}
                          onChange={(e) =>
                            updateProductPrice(product.id, e.target.value, v0?.sale_price || 0)
                          }
                          className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-neutral-500">
                          Giá khuyến mãi (0 = không)
                        </label>
                        <input
                          type="number"
                          step="50000"
                          value={v0?.sale_price || 0}
                          onChange={(e) =>
                            updateProductPrice(product.id, v0?.price || 0, e.target.value)
                          }
                          className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-2 border-t border-black/[0.06] bg-[#F8F9FA] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              resetAllMockData()
              showToast('Đã khôi phục dữ liệu mock mặc định', 'info')
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition hover:border-[#111214]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Mặc định
          </button>
          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111214] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--color-accent)]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Đã sao chép' : 'Xuất JSON'}
          </button>
        </div>
      </div>
    </div>
  )
}
