import {
  Check,
  ChevronRight,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductCard from '@/components/product/ProductCard'
import VariantSelector from '@/components/product/VariantSelector'
import { useCartStore } from '@/store/useCartStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency, getEffectivePrice } from '@/utils/format'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const products = useMockStore((s) => s.products)
  const addReview = useMockStore((s) => s.addReview)
  const showToast = useMockStore((s) => s.showToast)
  const addItem = useCartStore((s) => s.addItem)

  const product = products.find((p) => p.slug === slug) || products[0]
  const [prevProductId, setPrevProductId] = useState(product.id)
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0])
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  if (prevProductId !== product.id) {
    setPrevProductId(product.id)
    setSelectedVariant(product.variants[0])
    setActiveImageIdx(0)
    setQuantity(1)
  }

  const [reviewAuthor, setReviewAuthor] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  const effectivePrice = getEffectivePrice(selectedVariant)
  const originalPrice = Number(selectedVariant?.price || 0)
  const hasDiscount = originalPrice > 0 && effectivePrice < originalPrice
  const savePercent = hasDiscount
    ? Math.round(((originalPrice - effectivePrice) / originalPrice) * 100)
    : 0

  const currentImg = product.images[activeImageIdx] || product.images[0]
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 4)

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity)
    showToast(`Đã thêm ${quantity} × "${product.name}" vào giỏ hàng`)
  }

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity)
    navigate('/checkout')
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!reviewAuthor.trim() || !reviewComment.trim()) return
    addReview(product.id, {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: new Date().toISOString().slice(0, 10),
      comment: reviewComment.trim(),
    })
    setReviewAuthor('')
    setReviewComment('')
    setReviewRating(5)
    showToast('Cảm ơn bạn đã gửi đánh giá sản phẩm!')
  }

  return (
    <div className="bg-white pb-24">
      <div className="border-b border-neutral-200 bg-[#F3F4F5]">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2 px-5 py-4 text-xs text-neutral-500 sm:px-8 lg:px-14"
        >
          <Link to="/" className="transition hover:text-[#0A3D2E]">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/products" className="transition hover:text-[#0A3D2E]">
            Danh mục
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/products?category=${product.category}`}
            className="transition hover:text-[#0A3D2E]"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#111214]">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Studio Image Gallery */}
          <div className="lg:col-span-7">
            <div className="hero-studio-bg relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-neutral-200 p-8 sm:p-12">
              {product.badge && (
                <span className="absolute left-5 top-5 z-10 bg-[#0A3D2E] px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#A3E635]">
                  {product.badge}
                </span>
              )}

              <img
                src={currentImg?.image_url}
                alt={currentImg?.alt || product.name}
                fetchPriority="high"
                className={`relative z-10 max-h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(10,61,46,0.14)] transition duration-500 ${
                  currentImg?.blendMultiply ? 'mix-blend-multiply' : ''
                }`}
              />
              <div
                aria-hidden="true"
                className="bike-floor-shadow absolute bottom-6 left-1/2 z-0 h-8 w-[64%] -translate-x-1/2 rounded-full"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-[4/3] border bg-[#F5F7F6] p-3 transition ${
                      idx === activeImageIdx
                        ? 'border-[#059669] ring-1 ring-[#059669]'
                        : 'border-neutral-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.image_url}
                      alt={img.alt || product.name}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase Panel */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex items-center justify-between">
              <Link
                to={`/products?brand=${product.brand?.id}`}
                className="bg-[#0A3D2E] px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#A3E635] transition hover:bg-[#059669] hover:text-white"
              >
                {product.brand?.name}
              </Link>
              <span className="font-display text-[11px] font-medium tracking-[0.12em] text-neutral-400">
                SKU: {selectedVariant?.sku}
              </span>
            </div>

            <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#111214] sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm text-neutral-500">{product.subtitle}</p>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-3 text-xs">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-3.5 w-3.5 ${
                      s <= Math.round(product.rating || 5)
                        ? 'fill-[#059669] text-[#059669]'
                        : 'text-neutral-300'
                    }`}
                  />
                ))}
              </div>
              <span className="font-bold text-[#111214]">{product.rating?.toFixed(1)}</span>
              <span className="text-neutral-400">({product.reviewCount || 0} đánh giá)</span>
            </div>

            {/* Price */}
            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-neutral-200 py-5">
              <span className="font-display text-3xl font-bold text-[#111214]">
                {formatCurrency(effectivePrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-neutral-400 line-through">
                    {formatCurrency(originalPrice)}
                  </span>
                  <span className="bg-[#A3E635] px-2.5 py-0.5 font-display text-xs font-extrabold text-[#111214]">
                    Tiết kiệm {savePercent}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#4B5563]">
              {product.shortDescription}
            </p>

            <div className="mt-6">
              <VariantSelector
                variants={product.variants}
                selectedId={selectedVariant?.id}
                onSelect={setSelectedVariant}
              />
            </div>

            {/* Quantity + Sharp CTAs */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 items-center border border-neutral-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full w-11 items-center justify-center text-[#111214] transition hover:bg-neutral-100"
                    aria-label="Giảm số lượng"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center font-display text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(selectedVariant?.stock || 99, q + 1))
                    }
                    className="flex h-full w-11 items-center justify-center text-[#111214] transition hover:bg-neutral-100"
                    aria-label="Tăng số lượng"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex h-12 flex-1 items-center justify-center gap-2 border-b-2 border-[#A3E635] bg-[#0A3D2E] px-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#059669]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#A3E635]" />
                  Thêm vào giỏ hàng
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-12 w-full items-center justify-center bg-[#111214] font-display text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#A3E635] hover:text-[#111214]"
              >
                Mua ngay · Thanh toán
              </button>
            </div>

            {/* Trust Guarantees */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-neutral-200 pt-6 text-xs text-[#374151] sm:grid-cols-3">
              <div className="flex items-start gap-2.5 border border-neutral-200 bg-[#F8FAF9] p-3">
                <Truck className="h-4 w-4 shrink-0 text-[#059669]" />
                <span>Miễn phí giao hàng từ 5 triệu</span>
              </div>
              <div className="flex items-start gap-2.5 border border-neutral-200 bg-[#F8FAF9] p-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#059669]" />
                <span>Bảo hành khung 5 năm</span>
              </div>
              <div className="flex items-start gap-2.5 border border-neutral-200 bg-[#F8FAF9] p-3">
                <RefreshCw className="h-4 w-4 shrink-0 text-[#059669]" />
                <span>Đổi trả trong 14 ngày</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details / Specs / Reviews Tabs */}
        <div className="mt-20 border-t border-neutral-200 pt-10">
          <div className="flex flex-wrap gap-8 border-b border-neutral-200">
            {[
              { id: 'description', label: 'Mô tả chi tiết' },
              { id: 'specs', label: 'Thông số kỹ thuật' },
              { id: 'reviews', label: `Đánh giá (${product.reviews?.length || 0})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 font-display text-xs font-bold uppercase tracking-[0.18em] transition ${
                  activeTab === tab.id
                    ? 'border-b-2 border-[#059669] text-[#0A3D2E]'
                    : 'text-neutral-400 hover:text-[#111214]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="pt-8">
            {activeTab === 'description' && (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 text-sm leading-relaxed text-[#4B5563] lg:col-span-7">
                  <p>{product.description}</p>
                  <p>
                    Mỗi sản phẩm tại Velozone đều được kỹ thuật viên kiểm định, căn chỉnh phanh và bộ
                    truyền động trước khi bàn giao để đảm bảo trải nghiệm mượt mà ngay từ vòng đạp
                    đầu tiên.
                  </p>
                </div>
                <div className="border-l-4 border-[#A3E635] bg-[#0A3D2E] p-6 text-white lg:col-span-5">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#A3E635]">
                    Điểm nổi bật
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-xs text-emerald-50">
                    {[
                      'Kiểm định chất lượng & lắp ráp chuẩn atelier',
                      'Hỗ trợ bảo dưỡng định kỳ miễn phí 12 tháng đầu',
                      'Tư vấn chọn size & nâng cấp phụ kiện 1-1',
                      'Thanh toán linh hoạt COD hoặc thẻ quốc tế Stripe',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A3E635]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-3xl border border-neutral-200">
                <dl className="divide-y divide-neutral-200 text-sm">
                  {(product.specs || []).map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4 odd:bg-[#F3F4F5]"
                    >
                      <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#0A3D2E]">
                        {spec.label}
                      </dt>
                      <dd className="text-[#111214] sm:col-span-2">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  {product.reviews?.length ? (
                    product.reviews.map((rev) => (
                      <article
                        key={rev.id}
                        className="border border-neutral-200 bg-[#F8FAF9] p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-[#111214]">
                            {rev.author}
                          </span>
                          <span className="text-xs text-neutral-400">{rev.date}</span>
                        </div>
                        <div className="mt-1.5 flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`h-3.5 w-3.5 ${
                                s <= rev.rating
                                  ? 'fill-[#059669] text-[#059669]'
                                  : 'text-neutral-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{rev.comment}</p>
                      </article>
                    ))
                  ) : (
                    <p className="text-sm text-neutral-500">
                      Chưa có đánh giá nào. Hãy là người đầu tiên chia sẻ trải nghiệm về sản phẩm này.
                    </p>
                  )}
                </div>

                <form
                  onSubmit={handleReviewSubmit}
                  className="space-y-4 border border-neutral-200 border-t-[3px] border-t-[#0A3D2E] bg-white p-6 lg:col-span-5"
                >
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#0A3D2E]">
                    Viết đánh giá của bạn
                  </h3>
                  <div>
                    <label htmlFor="rev-author" className="block text-xs font-medium text-neutral-600">
                      Họ tên <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="rev-author"
                      type="text"
                      name="author"
                      required
                      autoComplete="name"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-neutral-600">Đánh giá sao</span>
                    <div className="mt-1.5 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="p-1"
                          aria-label={`Đánh giá ${star} sao`}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <= reviewRating
                                ? 'fill-[#059669] text-[#059669]'
                                : 'text-neutral-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="rev-comment" className="block text-xs font-medium text-neutral-600">
                      Nhận xét <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="rev-comment"
                      name="comment"
                      rows={3}
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Chia sẻ cảm nhận về chất lượng xe, đóng gói, trải nghiệm lái..."
                      className="mt-1.5 w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#0A3D2E] py-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#059669]"
                  >
                    Gửi đánh giá
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 border-t border-neutral-200 pt-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111214]">
              Sản phẩm liên quan
            </h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-[#059669] hover:text-[#0A3D2E]"
            >
              Xem tất cả <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </section>
    </div>
  )
}
