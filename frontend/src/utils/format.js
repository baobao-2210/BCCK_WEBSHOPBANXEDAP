export function formatCurrency(amount) {
  const num = Number(amount ?? 0)
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(num)
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  return new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateString))
}

export function getEffectivePrice(variant) {
  if (!variant) return 0
  const price = Number(variant.price ?? 0)
  const salePrice = Number(variant.sale_price ?? 0)
  return salePrice > 0 && salePrice < price ? salePrice : price
}
