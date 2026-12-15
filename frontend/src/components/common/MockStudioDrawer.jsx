import { Check, Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { useMockStore } from '@/store/useMockStore'

const ACCENT_PRESETS = [
  { name: 'Bronze (Mẫu gốc)', hex: '#A08264' },
  { name: 'Warm Sand', hex: '#B08D57' },
  { name: 'Forest Olive', hex: '#4F6354' },
  { name: 'Deep Slate', hex: '#3B4D61' },
  { name: 'Charcoal Black', hex: '#2B2B2B' },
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
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-studio-title"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-[var(--color-bronze)]" />
            <div>
              <h2 id="mock-studio-title" className="font-display text-sm font-semibold text-[#2B2B2B]">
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
            className="p-1.5 text-neutral-400 transition hover:text-[#2B2B2B]"
            aria-label="Đóng bảng chỉnh sửa"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-neutral-200 bg-[#FAF9F7] text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('landing')}
            className={`py-3 uppercase tracking-[0.14em] transition ${
              activeTab === 'landing'
                ? 'border-b-2 border-[var(--color-bronze)] bg-white text-[#2B2B2B]'
                : 'text-neutral-500 hover:text-[#2B2B2B]'
            }`}
          >
            Landing Page
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`py-3 uppercase tracking-[0.14em] transition ${
              activeTab === 'products'
                ? 'border-b-2 border-[var(--color-bronze)] bg-white text-[#2B2B2B]'
                : 'text-neutral-500 hover:text-[#2B2B2B]'
            }`}
          >
            Sản phẩm ({products.length})
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 text-sm">
          {activeTab === 'landing' ? (
            <>
              <div>
                <label htmlFor="edit-brand" className="block text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
                  Tên thương hiệu
                </label>
                <input
                  id="edit-brand"
                  type="text"
                  value={siteConfig.brandName}
                  onChange={(e) => updateSiteConfig({ brandName: e.target.value })}
                  className="mt-1.5 w-full border border-neutral-300 px-3 py-2 text-sm focus:border-[var(--color-bronze)] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
                  Màu nhấn chủ đạo (Accent)
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ACCENT_PRESETS.map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() => updateSiteConfig({ accentColor: preset.hex })}
                      className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition ${
                        siteConfig.accentColor === preset.hex
                          ? 'border-[#2B2B2B] bg-[#FAF9F7] font-semibold'
                          : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-neutral-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2B2B]">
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
                    className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="edit-hero-sub" className="block text-xs text-neutral-500">
                    Tiêu đề phụ (Chữ in giãn cách)
                  </label>
                  <input
                    id="edit-hero-sub"
                    type="text"
                    value={hero0.subtitle}
                    onChange={(e) => updateHeroSlide(0, { subtitle: e.target.value })}
                    className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm"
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
                    className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm"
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
                    className="mt-1 w-full border border-neutral-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-neutral-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2B2B]">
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
                      className="mt-1 w-full border border-neutral-300 px-2.5 py-1.5 text-xs"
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
                      className="mt-1 w-full border border-neutral-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-neutral-500">
                Chỉnh nhanh tên sản phẩm, nhãn nổi bật hoặc giá bán (VND) để xem thay đổi trực tiếp
                trên trang Danh mục và Chi tiết:
              </p>
              {products.map((product) => {
                const v0 = product.variants[0]
                return (
                  <div
                    key={product.id}
                    className="space-y-2.5 border border-neutral-200 bg-[#FAF9F7] p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]?.image_url}
                        alt={product.name}
                        className="h-11 w-14 bg-white object-contain p-1"
                      />
                      <input
                        type="text"
                        aria-label={`Tên sản phẩm ${product.id}`}
                        value={product.name}
                        onChange={(e) => updateProduct(product.id, { name: e.target.value })}
                        className="flex-1 border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-neutral-500">
                          Giá gốc (VND)
                        </label>
                        <input
                          type="number"
                          step="50000"
                          value={v0?.price || 0}
                          onChange={(e) =>
                            updateProductPrice(product.id, e.target.value, v0?.sale_price || 0)
                          }
                          className="mt-1 w-full border border-neutral-300 bg-white px-2.5 py-1 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-neutral-500">
                          Giá khuyến mãi (0 = không)
                        </label>
                        <input
                          type="number"
                          step="50000"
                          value={v0?.sale_price || 0}
                          onChange={(e) =>
                            updateProductPrice(product.id, v0?.price || 0, e.target.value)
                          }
                          className="mt-1 w-full border border-neutral-300 bg-white px-2.5 py-1 text-xs"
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
        <div className="flex items-center justify-between gap-2 border-t border-neutral-200 bg-[#FAF9F7] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              resetAllMockData()
              showToast('Đã khôi phục dữ liệu mock mặc định', 'info')
            }}
            className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition hover:border-[#2B2B2B]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Mặc định
          </button>
          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1.5 bg-[#2B2B2B] px-4 py-2 text-xs font-medium text-white transition hover:bg-black"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Đã sao chép' : 'Xuất JSON'}
          </button>
        </div>
      </div>
    </div>
  )
}
