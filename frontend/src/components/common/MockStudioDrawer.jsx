import { Check, Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { useMockStore } from '@/store/useMockStore'

const ACCENT_PRESETS = [
  { name: 'Jet Black (Mặc định)', hex: '#111214' },
  { name: 'Aqua Teal', hex: '#2EB3AE' },
  { name: 'Emerald Green', hex: '#16A34A' },
  { name: 'Forest Pine', hex: '#0A3D2E' },
  { name: 'Slate Indigo', hex: '#3B5998' },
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
      className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-studio-title"
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-white/80 bg-white/90 shadow-2xl backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-[#111214]" />
            <div>
              <h2 id="mock-studio-title" className="font-display text-sm font-semibold text-[#111214]">
                Chỉnh sửa giao diện Mock
              </h2>
              <p className="text-[11px] text-neutral-500">Lưu tức thì trên trình duyệt</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setEditorOpen(false)}
            className="p-1.5 text-neutral-500 transition hover:text-[#111214]"
            aria-label="Đóng bảng chỉnh sửa"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 border-b border-black/[0.06] bg-white/50 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('landing')}
            className={`py-3 transition ${
              activeTab === 'landing'
                ? 'bg-[#111214] text-white'
                : 'text-neutral-500 hover:text-[#111214]'
            }`}
          >
            Landing Page
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`py-3 transition ${
              activeTab === 'products'
                ? 'bg-[#111214] text-white'
                : 'text-neutral-500 hover:text-[#111214]'
            }`}
          >
            Sản phẩm ({products.length})
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6 text-sm">
          {activeTab === 'landing' ? (
            <>
              <div>
                <label htmlFor="edit-brand" className="block text-xs font-medium text-neutral-500">
                  Tên thương hiệu
                </label>
                <input
                  id="edit-brand"
                  type="text"
                  value={siteConfig.brandName}
                  onChange={(e) => updateSiteConfig({ brandName: e.target.value })}
                  className="mt-1.5 w-full border border-black/10 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-neutral-500">Màu nhấn</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ACCENT_PRESETS.map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() => updateSiteConfig({ accentColor: preset.hex })}
                      className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition ${
                        siteConfig.accentColor === preset.hex
                          ? 'border-[#111214] bg-[#111214] text-white'
                          : 'border-black/10 bg-white hover:border-[#111214]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 border border-white/40"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-black/[0.06] pt-5">
                <p className="text-xs font-semibold text-[#111214]">Banner chính (Slide 01)</p>
                <div>
                  <label htmlFor="edit-hero-title" className="block text-xs text-neutral-500">
                    Tiêu đề lớn
                  </label>
                  <input
                    id="edit-hero-title"
                    type="text"
                    value={hero0.title}
                    onChange={(e) => updateHeroSlide(0, { title: e.target.value })}
                    className="mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm"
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
                    className="mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm"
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
                    className="mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm"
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
                    className="mt-1 w-full border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3.5">
              {products.map((product) => {
                const v0 = product.variants[0]
                return (
                  <div
                    key={product.id}
                    className="space-y-2.5 border border-black/[0.06] bg-white/80 p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]?.image_url}
                        alt={product.name}
                        className="h-11 w-14 bg-[#F4F6F9] object-contain p-1"
                      />
                      <input
                        type="text"
                        aria-label={`Tên sản phẩm ${product.id}`}
                        value={product.name}
                        onChange={(e) => updateProduct(product.id, { name: e.target.value })}
                        className="flex-1 border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-neutral-500">Giá gốc (VND)</label>
                        <input
                          type="number"
                          step="50000"
                          value={v0?.price || 0}
                          onChange={(e) =>
                            updateProductPrice(product.id, e.target.value, v0?.sale_price || 0)
                          }
                          className="mt-1 w-full border border-black/10 bg-white px-2.5 py-1 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-neutral-500">Giá ưu đãi</label>
                        <input
                          type="number"
                          step="50000"
                          value={v0?.sale_price || 0}
                          onChange={(e) =>
                            updateProductPrice(product.id, v0?.price || 0, e.target.value)
                          }
                          className="mt-1 w-full border border-black/10 bg-white px-2.5 py-1 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-black/[0.06] bg-white/80 px-6 py-4">
          <button
            type="button"
            onClick={() => {
              resetAllMockData()
              showToast('Đã khôi phục dữ liệu mock mặc định', 'info')
            }}
            className="inline-flex items-center gap-1.5 border border-black/10 bg-white px-3.5 py-2 text-xs font-medium text-[#111214]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Mặc định
          </button>
          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-1.5 bg-[#111214] px-4 py-2 text-xs font-medium text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#D9F95F]" /> : <Copy className="h-3.5 w-3.5 text-[#D9F95F]" />}
            {copied ? 'Đã sao chép' : 'Xuất JSON'}
          </button>
        </div>
      </div>
    </div>
  )
}
