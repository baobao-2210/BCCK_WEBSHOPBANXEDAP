import { create } from 'zustand'
import { productApi } from '@/api/productApi'
import { BRANDS, CATEGORIES, DEFAULT_PRODUCTS, DEFAULT_SITE_CONFIG } from '@/data/mockData'
import { adaptApiProduct } from '@/utils/productAdapter'

const STORAGE_KEY_CONFIG = 'velozone_mock_site_config_v4'
const STORAGE_KEY_PRODUCTS = 'velozone_mock_products_v4'
const STORAGE_KEY_ORDERS = 'velozone_mock_orders_v4'

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export const useMockStore = create((set, get) => ({
  siteConfig: loadJSON(STORAGE_KEY_CONFIG, DEFAULT_SITE_CONFIG),
  products: loadJSON(STORAGE_KEY_PRODUCTS, DEFAULT_PRODUCTS),
  categories: CATEGORIES,
  brands: BRANDS,
  orders: loadJSON(STORAGE_KEY_ORDERS, []),
  apiSynced: false,
  editorOpen: false,
  toast: null,

  fetchProductsFromApi: async (force = false) => {
    if (get().apiSynced && !force) return
    try {
      const [productsRes, categoriesRes, brandsRes] = await Promise.all([
        productApi.getProducts({ limit: 50 }),
        productApi.getCategories().catch(() => null),
        productApi.getBrands().catch(() => null),
      ])

      const list = Array.isArray(productsRes?.data)
        ? productsRes.data.map(adaptApiProduct).filter(Boolean)
        : []

      const nextState = {}

      if (list.length > 0) {
        localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(list))
        nextState.products = list
        nextState.apiSynced = true
      }

      if (Array.isArray(categoriesRes?.data) && categoriesRes.data.length > 0) {
        nextState.categories = [
          { id: 'all', slug: 'all', name: 'Tất cả' },
          ...categoriesRes.data.map((c) => ({
            id: c.slug || String(c.id),
            numericId: c.id,
            slug: c.slug,
            name: c.name,
            description: c.description || '',
          })),
        ]
      }

      if (Array.isArray(brandsRes?.data) && brandsRes.data.length > 0) {
        nextState.brands = brandsRes.data.map((b) => ({
          id: b.slug || String(b.id),
          numericId: b.id,
          slug: b.slug,
          name: b.name,
        }))
      }

      if (Object.keys(nextState).length > 0) {
        set(nextState)
      }
    } catch {
      // Backend offline: giữ nguyên dữ liệu hiện có để không lỗi UI
    }
  },

  setEditorOpen: (open) => set({ editorOpen: open }),
  toggleEditor: () => set((s) => ({ editorOpen: !s.editorOpen })),

  showToast: (message, type = 'success') => {
    set({ toast: { id: Date.now(), message, type } })
  },
  clearToast: () => set({ toast: null }),

  updateSiteConfig: (patch) => {
    const next = { ...get().siteConfig, ...patch }
    localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(next))
    set({ siteConfig: next })
  },

  updateHeroSlide: (slideIndex, patch) => {
    const cfg = get().siteConfig
    const nextSlides = cfg.heroSlides.map((s, idx) =>
      idx === slideIndex ? { ...s, ...patch } : s,
    )
    const next = { ...cfg, heroSlides: nextSlides }
    localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(next))
    set({ siteConfig: next })
  },

  updateProduct: (productId, patch) => {
    const nextProducts = get().products.map((p) =>
      p.id === productId ? { ...p, ...patch } : p,
    )
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(nextProducts))
    set({ products: nextProducts })
  },

  addProduct: (product) => {
    const nextProducts = [product, ...get().products]
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(nextProducts))
    set({ products: nextProducts })
  },

  deleteProduct: (productId) => {
    const nextProducts = get().products.filter((product) => product.id !== productId)
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(nextProducts))
    set({ products: nextProducts })
  },

  setProductActive: (productId, active) => {
    const nextProducts = get().products.map((product) =>
      product.id === productId ? { ...product, is_active: active } : product,
    )
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(nextProducts))
    set({ products: nextProducts })
  },

  updateOrderStatus: (orderId, status) => {
    const nextOrders = get().orders.map((order) =>
      order.id === orderId ? { ...order, status } : order,
    )
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(nextOrders))
    set({ orders: nextOrders })
  },

  updateProductPrice: (productId, newPrice, newSalePrice = 0) => {
    const nextProducts = get().products.map((p) => {
      if (p.id !== productId) return p
      return {
        ...p,
        variants: p.variants.map((v, idx) =>
          idx === 0 ? { ...v, price: Number(newPrice), sale_price: Number(newSalePrice) } : v,
        ),
      }
    })
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(nextProducts))
    set({ products: nextProducts })
  },

  addReview: (productId, review) => {
    const nextProducts = get().products.map((p) => {
      if (p.id !== productId) return p
      const nextReviews = [review, ...(p.reviews || [])]
      return {
        ...p,
        reviews: nextReviews,
        reviewCount: (p.reviewCount || 0) + 1,
      }
    })
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(nextProducts))
    set({ products: nextProducts })
  },

  addOrder: (order) => {
    const nextOrders = [order, ...get().orders]
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(nextOrders))
    set({ orders: nextOrders })
  },

  resetAllMockData: () => {
    localStorage.removeItem(STORAGE_KEY_CONFIG)
    localStorage.removeItem(STORAGE_KEY_PRODUCTS)
    set({
      siteConfig: DEFAULT_SITE_CONFIG,
      products: DEFAULT_PRODUCTS,
      categories: CATEGORIES,
      brands: BRANDS,
      apiSynced: false,
    })
  },
}))
