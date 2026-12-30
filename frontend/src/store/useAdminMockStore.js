import { create } from 'zustand'
import { adminApi } from '@/api/adminApi'

function hasRealToken() {
  const token = localStorage.getItem('access_token')
  return Boolean(token && !token.startsWith('mock-jwt-'))
}

const KEYS = {
  orders: 'velozone_admin_orders_v1',
  users: 'velozone_admin_users_v1',
  reviews: 'velozone_admin_reviews_v1',
  faqs: 'velozone_admin_faqs_v1',
  categories: 'velozone_admin_categories_v1',
  brands: 'velozone_admin_brands_v1',
}

function read(key, fallback) {
  try {
    const saved = localStorage.getItem(KEYS[key])
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const seededOrders = [
  { id: 'VZ-10682', createdAt: '2026-12-16T09:42:00+07:00', customer: { fullName: 'Nguyễn Minh Quân', email: 'quan.nguyen@email.vn', phone: '0903 481 228', address: 'Quận 3, TP. Hồ Chí Minh' }, items: [{ name: 'Homesheel Trailblazer B1', quantity: 1, unit_price: 6950000 }], total: 7100000, paymentMethod: 'stripe', status: 'pending' },
  { id: 'VZ-10679', createdAt: '2026-12-16T08:16:00+07:00', customer: { fullName: 'Lê Thu Hà', email: 'thuha.le@email.vn', phone: '0912 700 318', address: 'Hai Bà Trưng, Hà Nội' }, items: [{ name: 'Shimano Deore M5100', quantity: 1, unit_price: 3490000 }], total: 3640000, paymentMethod: 'cod', status: 'confirmed' },
  { id: 'VZ-10671', createdAt: '2026-12-15T16:55:00+07:00', customer: { fullName: 'Trần Đức Anh', email: 'ducanh.tran@email.vn', phone: '0987 155 502', address: 'Hải Châu, Đà Nẵng' }, items: [{ name: 'Fascino 328 All-Terrain Pro', quantity: 1, unit_price: 4890000 }, { name: 'Rockbros H45', quantity: 1, unit_price: 1290000 }], total: 6330000, paymentMethod: 'stripe', status: 'shipping' },
  { id: 'VZ-10655', createdAt: '2026-12-14T11:12:00+07:00', customer: { fullName: 'Phạm Gia Bảo', email: 'giabao.pham@email.vn', phone: '0938 224 631', address: 'Ninh Kiều, Cần Thơ' }, items: [{ name: 'Giant Ergo Contact', quantity: 1, unit_price: 1450000 }], total: 1600000, paymentMethod: 'stripe', status: 'completed' },
  { id: 'VZ-10630', createdAt: '2026-12-13T14:30:00+07:00', customer: { fullName: 'Võ Khánh Linh', email: 'khanhlinh.vo@email.vn', phone: '0908 012 774', address: 'Thủ Đức, TP. Hồ Chí Minh' }, items: [{ name: 'Rockbros H48 Rolltop', quantity: 1, unit_price: 950000 }], total: 1100000, paymentMethod: 'cod', status: 'cancelled' },
  { id: 'VZ-10618', createdAt: '2026-12-12T10:04:00+07:00', customer: { fullName: 'Đỗ Hoàng Nam', email: 'nam.do@email.vn', phone: '0971 540 903', address: 'Lê Chân, Hải Phòng' }, items: [{ name: 'Homesheel Trailblazer B1', quantity: 1, unit_price: 6950000 }], total: 7100000, paymentMethod: 'stripe', status: 'completed' },
]

const seededUsers = [
  { id: 101, name: 'Nguyễn Minh Quân', email: 'quan.nguyen@email.vn', phone: '0903 481 228', joinedAt: '2026-12-16', orders: 4, spent: 18450000, role: 'user', active: true },
  { id: 102, name: 'Lê Thu Hà', email: 'thuha.le@email.vn', phone: '0912 700 318', joinedAt: '2026-12-15', orders: 2, spent: 7120000, role: 'user', active: true },
  { id: 103, name: 'Trần Đức Anh', email: 'ducanh.tran@email.vn', phone: '0987 155 502', joinedAt: '2026-12-14', orders: 7, spent: 32890000, role: 'user', active: true },
  { id: 104, name: 'Phạm Gia Bảo', email: 'giabao.pham@email.vn', phone: '0938 224 631', joinedAt: '2026-12-12', orders: 1, spent: 1600000, role: 'user', active: false },
  { id: 105, name: 'Mai Ngọc Anh', email: 'ngocanh.mai@email.vn', phone: '0964 335 118', joinedAt: '2026-12-10', orders: 3, spent: 12450000, role: 'user', active: true },
  { id: 106, name: 'VeloZone Admin', email: 'admin@velozone.vn', phone: '028 7300 2211', joinedAt: '2026-11-01', orders: 0, spent: 0, role: 'admin', active: true },
]

const seededReviews = [
  { id: 'RV-2041', customer: 'Nguyễn Minh Quân', email: 'quan.nguyen@email.vn', product: 'Homesheel Trailblazer B1', rating: 5, date: '2026-12-16', comment: 'Xe đạp nhẹ, phanh rất nhạy. Đội tư vấn chọn size chuẩn nên đi vừa người.', visible: true, verified: true },
  { id: 'RV-2038', customer: 'Trần Đức Anh', email: 'ducanh.tran@email.vn', product: 'Fascino 328 All-Terrain Pro', rating: 4, date: '2026-12-15', comment: 'Đi phố và đường đất đều ổn. Đóng gói cẩn thận.', visible: true, verified: true },
  { id: 'RV-2031', customer: 'Lê Thu Hà', email: 'thuha.le@email.vn', product: 'Shimano Deore M5100', rating: 5, date: '2026-12-14', comment: 'Bộ truyền động sang số mượt, lắp đặt nhanh.', visible: false, verified: true },
  { id: 'RV-2022', customer: 'Tài khoản khách', email: 'guest@example.com', product: 'Rockbros H45', rating: 2, date: '2026-12-12', comment: 'Sản phẩm không đúng mô tả, liên hệ hỗ trợ giúp tôi.', visible: true, verified: false },
]

const seededFaqs = [
  { id: 1, question: 'Làm sao chọn kích thước xe phù hợp?', answer: 'Kích thước khung phụ thuộc vào chiều cao và chiều dài chân. Hãy gửi chiều cao, chúng tôi sẽ gợi ý size phù hợp.', category: 'Tư vấn sản phẩm', active: true },
  { id: 2, question: 'VeloZone có giao xe tận nhà không?', answer: 'Có. Xe được đóng gói an toàn và giao tới địa chỉ bạn cung cấp khi đặt hàng.', category: 'Giao hàng', active: true },
  { id: 3, question: 'Chính sách bảo hành xe đạp như thế nào?', answer: 'Thời hạn bảo hành tùy từng dòng sản phẩm. Thông tin cụ thể được ghi trên trang chi tiết sản phẩm và phiếu bảo hành.', category: 'Bảo hành', active: true },
  { id: 4, question: 'Tôi có thể đổi hoặc hủy đơn hàng không?', answer: 'Bạn có thể hủy khi đơn còn chờ xác nhận. Vui lòng liên hệ hỗ trợ nếu đơn đã được xử lý.', category: 'Đơn hàng', active: false },
]

const initial = {
  orders: seededOrders,
  users: seededUsers,
  reviews: seededReviews,
  faqs: seededFaqs,
  categories: [
    { id: 'bikes', name: 'Xe đạp', slug: 'bikes', products: 6, active: true },
    { id: 'equipment', name: 'Phụ kiện', slug: 'equipment', products: 3, active: true },
    { id: 'parts', name: 'Phụ tùng', slug: 'parts', products: 4, active: true },
  ],
  brands: [
    { id: 'homesheel', name: 'HOMESHEEL', tagline: 'Trail Performance', products: 2, active: true },
    { id: 'fascino', name: 'FASCINO', tagline: 'All-Terrain Series', products: 3, active: true },
    { id: 'giant', name: 'GIANT', tagline: 'Ride Unleashed', products: 2, active: true },
    { id: 'shimano', name: 'SHIMANO', tagline: 'Precision Drive', products: 2, active: true },
    { id: 'rockbros', name: 'ROCKBROS', tagline: 'Touring Craft', products: 2, active: true },
  ],
}

const persist = (key, value) => {
  localStorage.setItem(KEYS[key], JSON.stringify(value))
  return value
}

export const useAdminMockStore = create((set, get) => ({
  ...Object.fromEntries(Object.entries(initial).map(([key, value]) => [key, read(key, value)])),
  apiSynced: false,
  syncAdminFromApi: async (force = false) => {
    if (!hasRealToken() || (get().apiSynced && !force)) return
    try {
      const [ordersRes, usersRes, reviewsRes, faqsRes, catsRes, brandsRes] = await Promise.all([
        adminApi.getOrders({ limit: 50 }),
        adminApi.getUsers({ limit: 50 }),
        adminApi.getReviews({ limit: 50 }),
        adminApi.getFaqs(),
        adminApi.getCategories(),
        adminApi.getBrands(),
      ])

      const orders = (ordersRes?.data || []).map((o) => ({
        id: o.id,
        order_code: o.order_code,
        createdAt: o.created_at,
        customer: {
          fullName: o.receiver_name || o.user?.name || 'Khách hàng',
          email: o.user?.email || '',
          phone: o.receiver_phone || '',
          address: o.shipping_address || '',
        },
        items: (o.items || []).map((it) => ({
          name: it.product_name,
          quantity: it.quantity,
          unit_price: Number(it.unit_price || 0),
        })),
        total: Number(o.total_amount || 0),
        paymentMethod: o.payment_method || 'stripe',
        status: o.status || 'pending',
      }))

      const users = (usersRes?.data || []).map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone || '',
        joinedAt: String(u.created_at || '').slice(0, 10),
        orders: u.orders_count ?? 0,
        spent: 0,
        role: u.role || 'user',
        active: Boolean(u.is_active),
      }))

      const reviews = (reviewsRes?.data || []).map((r) => ({
        id: r.id,
        customer: r.user?.name || 'Khách hàng',
        email: r.user?.email || '',
        product: r.product?.name || '',
        rating: Number(r.rating || 5),
        date: String(r.created_at || '').slice(0, 10),
        comment: r.comment || '',
        visible: Boolean(r.is_visible),
        verified: true,
      }))

      const faqs = (faqsRes?.data || []).map((f) => ({
        id: f.id,
        question: f.question,
        answer: f.answer,
        category: 'FAQ',
        active: Boolean(f.is_active),
      }))

      const categories = (catsRes?.data || []).map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        products: c.products_count ?? 0,
        active: Boolean(c.is_active),
      }))

      const brands = (brandsRes?.data || []).map((b) => ({
        id: b.id,
        name: b.name,
        tagline: b.slug,
        products: b.products_count ?? 0,
        active: Boolean(b.is_active),
      }))

      set({
        orders: persist('orders', orders),
        users: persist('users', users),
        reviews: persist('reviews', reviews),
        faqs: persist('faqs', faqs),
        categories: persist('categories', categories),
        brands: persist('brands', brands),
        apiSynced: true,
      })
    } catch {
      // Giữ mock data nếu Backend chưa bật
    }
  },
  updateOrderStatus: async (id, status) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.updateOrderStatus(id, { status }).catch(() => {})
    }
    const next = get().orders.map((order) => (order.id === id ? { ...order, status } : order))
    set({ orders: persist('orders', next) })
  },
  toggleUserActive: async (id) => {
    const target = get().users.find((u) => u.id === id)
    if (hasRealToken() && target && Number.isInteger(Number(id))) {
      await adminApi.updateUserStatus(id, { is_active: !target.active }).catch(() => {})
    }
    const next = get().users.map((user) => (user.id === id ? { ...user, active: !user.active } : user))
    set({ users: persist('users', next) })
  },
  setUserRole: async (id, role) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.updateUserRole(id, { role }).catch(() => {})
    }
    const next = get().users.map((user) => (user.id === id ? { ...user, role } : user))
    set({ users: persist('users', next) })
  },
  setReviewVisible: async (id, visible) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.updateReviewVisibility(id, { is_visible: visible }).catch(() => {})
    }
    const next = get().reviews.map((review) => (review.id === id ? { ...review, visible } : review))
    set({ reviews: persist('reviews', next) })
  },
  deleteReview: async (id) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.deleteReview(id).catch(() => {})
    }
    const next = get().reviews.filter((review) => review.id !== id)
    set({ reviews: persist('reviews', next) })
  },
  saveFaq: async (faq) => {
    if (hasRealToken()) {
      try {
        const res = faq.id && Number.isInteger(Number(faq.id))
          ? await adminApi.updateFaq(faq.id, { question: faq.question, answer: faq.answer, is_active: faq.active ?? true })
          : await adminApi.createFaq({ question: faq.question, answer: faq.answer, is_active: true })
        const saved = res?.data
        if (saved) {
          const rows = get().faqs
          const mapped = { id: saved.id, question: saved.question, answer: saved.answer, category: 'FAQ', active: Boolean(saved.is_active) }
          const next = faq.id ? rows.map((row) => (row.id === faq.id ? mapped : row)) : [mapped, ...rows]
          set({ faqs: persist('faqs', next) })
          return
        }
      } catch {}
    }
    const rows = get().faqs
    const next = faq.id ? rows.map((row) => (row.id === faq.id ? faq : row)) : [{ ...faq, id: Date.now(), active: true }, ...rows]
    set({ faqs: persist('faqs', next) })
  },
  toggleFaq: async (id) => {
    const target = get().faqs.find((f) => f.id === id)
    if (hasRealToken() && target && Number.isInteger(Number(id))) {
      await adminApi.updateFaq(id, { is_active: !target.active }).catch(() => {})
    }
    const next = get().faqs.map((faq) => (faq.id === id ? { ...faq, active: !faq.active } : faq))
    set({ faqs: persist('faqs', next) })
  },
  deleteFaq: async (id) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.deleteFaq(id).catch(() => {})
    }
    const next = get().faqs.filter((faq) => faq.id !== id)
    set({ faqs: persist('faqs', next) })
  },
  saveCategory: async (row) => {
    if (hasRealToken()) {
      try {
        const res = row.id && Number.isInteger(Number(row.id))
          ? await adminApi.updateCategory(row.id, { name: row.name, slug: row.slug })
          : await adminApi.createCategory({ name: row.name, slug: row.slug })
        const saved = res?.data
        if (saved) {
          const rows = get().categories
          const mapped = { id: saved.id, name: saved.name, slug: saved.slug, products: 0, active: Boolean(saved.is_active) }
          const next = row.id ? rows.map((item) => (item.id === row.id ? { ...item, ...mapped } : item)) : [mapped, ...rows]
          set({ categories: persist('categories', next) })
          return
        }
      } catch {}
    }
    const rows = get().categories
    const next = row.id ? rows.map((item) => (item.id === row.id ? { ...item, ...row } : item)) : [{ ...row, id: row.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), products: 0, active: true }, ...rows]
    set({ categories: persist('categories', next) })
  },
  deleteCategory: async (id) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.deleteCategory(id).catch(() => {})
    }
    const next = get().categories.filter((row) => row.id !== id)
    set({ categories: persist('categories', next) })
  },
  saveBrand: async (row) => {
    if (hasRealToken()) {
      try {
        const res = row.id && Number.isInteger(Number(row.id))
          ? await adminApi.updateBrand(row.id, { name: row.name })
          : await adminApi.createBrand({ name: row.name })
        const saved = res?.data
        if (saved) {
          const rows = get().brands
          const mapped = { id: saved.id, name: saved.name, tagline: saved.slug, products: 0, active: Boolean(saved.is_active) }
          const next = row.id ? rows.map((item) => (item.id === row.id ? { ...item, ...mapped } : item)) : [mapped, ...rows]
          set({ brands: persist('brands', next) })
          return
        }
      } catch {}
    }
    const rows = get().brands
    const next = row.id ? rows.map((item) => (item.id === row.id ? { ...item, ...row } : item)) : [{ ...row, id: row.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), products: 0, active: true }, ...rows]
    set({ brands: persist('brands', next) })
  },
  deleteBrand: async (id) => {
    if (hasRealToken() && Number.isInteger(Number(id))) {
      await adminApi.deleteBrand(id).catch(() => {})
    }
    const next = get().brands.filter((row) => row.id !== id)
    set({ brands: persist('brands', next) })
  },
}))
