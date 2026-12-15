import { create } from 'zustand'
import { INITIAL_CART_ITEMS } from '@/data/mockData'

const CART_STORAGE_KEY = 'velozone_mock_cart_v2'
const PROMO_STORAGE_KEY = 'velozone_mock_promo_v2'

function loadInitialPromo() {
  try {
    const raw = localStorage.getItem(PROMO_STORAGE_KEY)
    if (!raw) return { promoCode: '', discountRate: 0 }
    const parsed = JSON.parse(raw)
    return {
      promoCode: parsed?.promoCode || '',
      discountRate: Number(parsed?.discountRate || 0),
    }
  } catch {
    return { promoCode: '', discountRate: 0 }
  }
}

function computeTotals(items) {
  const totalQuantity = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.unit_price || 0) * Number(item.quantity || 0),
    0,
  )
  return { totalQuantity, subtotal }
}

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return INITIAL_CART_ITEMS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_CART_ITEMS
  } catch {
    return INITIAL_CART_ITEMS
  }
}

const seedItems = loadInitialCart()
const seedTotals = computeTotals(seedItems)
const seedPromo = loadInitialPromo()

export const useCartStore = create((set, get) => ({
  items: seedItems,
  totalQuantity: seedTotals.totalQuantity,
  subtotal: seedTotals.subtotal,
  promoCode: seedPromo.promoCode,
  discountRate: seedPromo.discountRate,

  setCart: (items = []) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    set({ items, ...computeTotals(items) })
  },

  addItem: (product, variant, quantity = 1) => {
    const items = [...get().items]
    const effectivePrice =
      variant?.sale_price > 0 && variant.sale_price < variant.price
        ? variant.sale_price
        : variant?.price || 0
    const primaryImage =
      product?.images?.find((img) => img.is_primary)?.image_url ||
      product?.images?.[0]?.image_url ||
      '/clean/homesheel-b1.png'

    const existingIdx = items.findIndex(
      (it) => it.productId === product.id && it.variantId === variant.id,
    )

    if (existingIdx >= 0) {
      const existing = items[existingIdx]
      const nextQty = Math.min(existing.stock || 99, existing.quantity + quantity)
      items[existingIdx] = { ...existing, quantity: nextQty }
    } else {
      items.push({
        id: `cart-${product.id}-${variant.id}`,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product?.brand?.name || 'VELOZONE',
        image: primaryImage,
        blendMultiply: Boolean(product?.images?.[0]?.blendMultiply),
        variantId: variant.id,
        color: variant.color,
        size: variant.size,
        unit_price: effectivePrice,
        original_price: variant.price,
        quantity,
        stock: variant.stock || 10,
      })
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    set({ items, ...computeTotals(items) })
  },

  updateQuantity: (itemId, nextQuantity) => {
    const qty = Number(nextQuantity)
    if (qty <= 0) {
      get().removeItem(itemId)
      return
    }
    const items = get().items.map((it) =>
      it.id === itemId ? { ...it, quantity: Math.min(it.stock || 99, qty) } : it,
    )
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    set({ items, ...computeTotals(items) })
  },

  removeItem: (itemId) => {
    const items = get().items.filter((it) => it.id !== itemId)
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    set({ items, ...computeTotals(items) })
  },

  applyPromoCode: (rawCode) => {
    const code = rawCode.trim().toUpperCase()
    if (code === 'VELO10' || code === 'ROYAL10') {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify({ promoCode: code, discountRate: 0.1 }))
      set({ promoCode: code, discountRate: 0.1 })
      return { ok: true, message: `Áp dụng mã ${code} — Giảm 10% đơn hàng.` }
    }
    if (code === 'BIKE5') {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify({ promoCode: code, discountRate: 0.05 }))
      set({ promoCode: code, discountRate: 0.05 })
      return { ok: true, message: 'Áp dụng mã BIKE5 — Giảm 5% đơn hàng.' }
    }
    localStorage.removeItem(PROMO_STORAGE_KEY)
    set({ promoCode: '', discountRate: 0 })
    return { ok: false, message: 'Mã không hợp lệ. Thử VELO10 hoặc BIKE5.' }
  },

  clearPromo: () => {
    localStorage.removeItem(PROMO_STORAGE_KEY)
    set({ promoCode: '', discountRate: 0 })
  },

  clearCart: () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]))
    localStorage.removeItem(PROMO_STORAGE_KEY)
    set({ items: [], totalQuantity: 0, subtotal: 0, promoCode: '', discountRate: 0 })
  },

  restoreDemoCart: () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(INITIAL_CART_ITEMS))
    set({ items: INITIAL_CART_ITEMS, ...computeTotals(INITIAL_CART_ITEMS) })
  },
}))
