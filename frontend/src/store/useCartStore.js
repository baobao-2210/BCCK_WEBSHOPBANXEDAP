import { create } from 'zustand'

export const useCartStore = create((set) => ({
  items: [],
  totalQuantity: 0,
  subtotal: 0,

  setCart: (items = []) => {
    const totalQuantity = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.unit_price || 0) * Number(item.quantity || 0),
      0,
    )
    set({ items, totalQuantity, subtotal })
  },

  clearCart: () => set({ items: [], totalQuantity: 0, subtotal: 0 }),
}))
