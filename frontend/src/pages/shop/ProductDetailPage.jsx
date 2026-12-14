import { useParams } from 'react-router-dom'

export default function ProductDetailPage() {
  const { slug } = useParams()

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Chi tiết sản phẩm: {slug}</h1>
      <p className="mt-2 text-sm text-slate-500">
        TODO (FE 1): Gọi <code>GET /api/v1/products/{slug}</code>, hiển thị gallery ảnh, thông số
        kỹ thuật, <code>VariantSelector</code>, nút thêm giỏ hàng &amp; danh sách đánh giá.
      </p>
    </div>
  )
}
