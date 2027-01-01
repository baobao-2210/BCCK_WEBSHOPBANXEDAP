import { create } from 'zustand'
import { cartApi } from '@/api/cartApi'
import { INITIAL_CART_ITEMS } from '@/data/mockData'
import { resolveImageUrl } from '@/utils/productAdapter'

const CART_STORAGE_KEY = 'velozone_mock_cart_v2'
const PROMO_STORAGE_KEY = 'velozone_mock_promo_v2'

function hasRealToken() {
  const token = localStorage.getItem('access_token')
  return Boolean(token && !token.startsWith('mock-jwt-'))
}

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

function mapApiCartItems(apiItems = []) {
  return apiItems.map((it) => {
    const v = it.variant || {}
    const p = v.product || {}
    const primaryImage = resolveImageUrl(
      p.images?.find((img) => img.is_primary)?.image_url || p.images?.[0]?.image_url,
    )

    return {
      id: it.id,
      apiItemId: it.id,
      productId: p.id,
      slug: p.slug,
      name: p.name || 'Xe đạp BikeShop',
      brand: p.brand?.name || 'VELOZONE',
      image: primaryImage,
      blendMultiply: false,
      variantId: it.variant_id || v.id,
      color: v.color || '',
      size: v.size || '',
      unit_price: Number(it.unit_price || v.sale_price || v.price || 0),
      original_price: Number(v.price || 0),
      quantity: Number(it.quantity || 1),
      stock: Number(v.stock ?? 10),
    }
  })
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

  syncFromApi: async () => {
    if (!hasRealToken()) return
    try {
      const res = await cartApi.getCart()
      const mapped = mapApiCartItems(res?.data?.items || [])
      get().setCart(mapped)
    } catch {
      // Giữ cart local nếu API chưa sẵn sàng
    }
  },

  addItem: async (product, variant, quantity = 1) => {
    if (hasRealToken() && variant?.id) {
      try {
        const res = await cartApi.addItem({ variant_id: variant.id, quantity })
        const mapped = mapApiCartItems(res?.data?.items || [])
        get().setCart(mapped)
        return { ok: true }
      } catch (err) {
        if (err?.success === false || err?.message) {
          return { ok: false, message: err.message }
        }
        // Fallback local nếu backend offline
      }
    }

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

  updateQuantity: async (itemId, nextQuantity) => {
    const qty = Number(nextQuantity)
    if (hasRealToken() && Number.isInteger(Number(itemId))) {
      try {
        const res =
          qty <= 0
            ? await cartApi.removeItem(itemId)
            : await cartApi.updateItem(itemId, { quantity: qty })
        const mapped = mapApiCartItems(res?.data?.items || [])
        get().setCart(mapped)
        return
      } catch {
        // Fallback local
      }
    }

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

  removeItem: async (itemId) => {
    if (hasRealToken() && Number.isInteger(Number(itemId))) {
      try {
        const res = await cartApi.removeItem(itemId)
        const mapped = mapApiCartItems(res?.data?.items || [])
        get().setCart(mapped)
        return
      } catch {
        // Fallback local
      }
    }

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
