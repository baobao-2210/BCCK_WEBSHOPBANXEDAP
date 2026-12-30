export function adaptApiProduct(raw) {
  if (!raw) return null

  const images = Array.isArray(raw.images) && raw.images.length > 0
    ? raw.images.map((img) => ({
        id: img.id,
        image_url: img.image_url,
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

  const avgRating =
    reviews.length > 0
      ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1))
      : 5.0

  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    subtitle: raw.specifications?.gear || raw.category?.name || '',
    category: raw.category?.slug || 'all',
    categoryName: raw.category?.name || 'Xe đạp',
    brand: raw.brand
      ? { id: raw.brand.slug || String(raw.brand.id), name: raw.brand.name }
      : { id: 'velozone', name: 'VeloZone' },
    description: raw.description || '',
    specifications: raw.specifications || {},
    images,
    variants,
    reviews,
    rating: avgRating,
    reviewCount: reviews.length,
    is_active: raw.is_active !== false,
  }
}

