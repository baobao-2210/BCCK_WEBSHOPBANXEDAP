const SPEC_LABELS = {
  frame: 'Khung sườn',
  gear: 'Bộ truyền động',
  brake: 'Hệ thống phanh',
  wheel_size: 'Kích thước bánh',
  weight: 'Trọng lượng',
  fork: 'Phuộc giảm xóc',
  tire: 'Lốp xe',
  saddle: 'Yên xe',
}

const API_ORIGIN = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'
).replace(/\/api\/v\d+\/?$/, '')

export function resolveImageUrl(url) {
  if (!url) return '/clean/homesheel-b1.png'
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url
  }
  if (url.startsWith('/storage/')) {
    return `${API_ORIGIN}${url}`
  }
  return url
}

export function adaptApiProduct(raw) {
  if (!raw) return null

  const images =
    Array.isArray(raw.images) && raw.images.length > 0
      ? raw.images.map((img) => ({
          id: img.id,
          image_url: resolveImageUrl(img.image_url),
          is_primary: Boolean(img.is_primary),
        }))
      : [{ id: `fallback-${raw.id}`, image_url: '/clean/homesheel-b1.png', is_primary: true }]

  const variants = Array.isArray(raw.variants)
    ? raw.variants.map((v) => ({
        id: v.id,
        sku: v.sku,
        color: v.color,
        size: v.size,
        price: Number(v.price || 0),
        sale_price: v.sale_price ? Number(v.sale_price) : null,
        stock: Number(v.stock ?? 0),
        is_active: v.is_active !== false,
      }))
    : []

  const reviews = Array.isArray(raw.reviews)
    ? raw.reviews.map((r) => ({
        id: r.id,
        author: r.user?.name || r.author || 'Khách hàng',
        rating: Number(r.rating || 5),
        date: r.created_at ? String(r.created_at).slice(0, 10) : '',
        comment: r.comment || '',
      }))
    : []

  const reviewCount =
    raw.reviews_count !== undefined ? Number(raw.reviews_count) : reviews.length

  const avgRating =
    raw.reviews_avg_rating !== undefined && raw.reviews_avg_rating !== null
      ? Number(Number(raw.reviews_avg_rating).toFixed(1))
      : reviews.length > 0
        ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1))
        : 5.0

  const specsObj =
    raw.specifications && typeof raw.specifications === 'object' && !Array.isArray(raw.specifications)
      ? raw.specifications
      : {}

  const specs = Object.entries(specsObj)
    .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== '')
    .map(([key, value]) => ({
      label: SPEC_LABELS[key] || key,
      value: String(value),
    }))

  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    subtitle: specsObj.gear || raw.category?.name || '',
    categoryId: raw.category?.id || raw.category_id || null,
    category: raw.category?.slug || 'all',
    categoryName: raw.category?.name || 'Xe đạp',
    brandId: raw.brand?.id || raw.brand_id || null,
    brand: raw.brand
      ? {
          id: raw.brand.slug || String(raw.brand.id),
          numericId: raw.brand.id,
          name: raw.brand.name,
        }
      : { id: 'velozone', numericId: null, name: 'VeloZone' },
    shortDescription: raw.description || '',
    description: raw.description || '',
    specifications: specsObj,
    specs,
    images,
    variants,
    reviews,
    rating: avgRating,
    reviewCount,
    is_active: raw.is_active !== false,
  }
}
