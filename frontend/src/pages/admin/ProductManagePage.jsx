import { useMemo, useState } from 'react'
import { Bike, Boxes, Check, ChevronDown, Eye, EyeOff, Package, Pencil, Plus, Shapes, Trash2, Upload } from 'lucide-react'
import { EmptyState, IconButton, Modal, PageHeader, Panel, PrimaryButton, SearchField, SecondaryButton, StatusBadge } from '@/components/admin/AdminPrimitives'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const tabs = ['Sản phẩm', 'Danh mục', 'Thương hiệu']
const slugify = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function ProductModal({ product, onClose, onSave, categories, brands, saving }) {
  const defaultCategoryId =
    product?.categoryId ||
    categories.find((c) => c.slug === product?.category || c.id === product?.category)?.id ||
    categories[0]?.id ||
    ''
  const defaultBrandId =
    product?.brandId ||
    brands.find((b) => b.slug === product?.brand?.id || b.id === product?.brand?.id)?.id ||
    brands[0]?.id ||
    ''

  const [form, setForm] = useState(
    product
      ? {
          name: product.name || '',
          subtitle: product.description || product.subtitle || '',
          category_id: defaultCategoryId,
          brand_id: defaultBrandId,
          image: product.images?.[0]?.image_url || '',
          is_active: product.is_active !== false,
          variants: product.variants?.length
            ? product.variants.map((variant) => ({
                ...variant,
                price: variant.price ?? '',
                sale_price: variant.sale_price ?? '',
                stock: variant.stock ?? '',
              }))
            : [{ sku: '', color: 'Đen', size: 'M', price: '', sale_price: '', stock: '10' }],
        }
      : {
          name: '',
          subtitle: '',
          category_id: defaultCategoryId,
          brand_id: defaultBrandId,
          image: '',
          is_active: true,
          variants: [{ sku: '', color: 'Đen', size: 'M', price: '', sale_price: '', stock: '10' }],
        },
  )
  const [imageFile, setImageFile] = useState(null)

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))
  const setVariant = (index, key) => (event) =>
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((variant, variantIndex) =>
        variantIndex === index ? { ...variant, [key]: event.target.value } : variant,
      ),
    }))

  const submit = (event) => {
    event.preventDefault()
    const brand =
      brands.find((item) => String(item.id) === String(form.brand_id)) ||
      brands[0] || { id: 'velozone', name: 'VELOZONE' }
    const category =
      categories.find((item) => String(item.id) === String(form.category_id)) ||
      categories[0] || { id: 'bikes', slug: 'bikes', name: 'Xe đạp' }

    const variantData = form.variants.map((variant, index) => ({
      ...variant,
      id: variant.id || undefined,
      localId: variant.id || Date.now() + index,
      sku: variant.sku.trim(),
      color: variant.color.trim(),
      size: variant.size.trim(),
      price: Number(variant.price),
      sale_price: variant.sale_price !== '' ? Number(variant.sale_price) : 0,
      stock: Number(variant.stock),
    }))

    const localFallback = {
      ...product,
      id: product?.id || Date.now(),
      slug: product?.slug || slugify(form.name),
      name: form.name.trim(),
      subtitle: form.subtitle.trim(),
      categoryId: category.id,
      category: category.slug || category.id,
      categoryName: category.name,
      brandId: brand.id,
      brand: { id: brand.slug || String(brand.id), numericId: brand.id, name: brand.name },
      is_active: product?.is_active ?? true,
      images: [
        {
          id: Date.now(),
          image_url: form.image.trim() || '/clean/homesheel-b1.png',
          is_primary: true,
          alt: form.name.trim(),
        },
      ],
      variants: variantData.map((v) => ({ ...v, id: v.id || v.localId })),
      specs: product?.specs || [],
      reviews: product?.reviews || [],
      shortDescription: form.subtitle.trim(),
      description: form.subtitle.trim(),
      rating: product?.rating || 5,
      reviewCount: product?.reviewCount || 0,
    }

    onSave({
      existingProduct: product,
      form: {
        ...form,
        description: form.subtitle.trim(),
        specifications: product?.specifications || {},
        variants: variantData,
      },
      imageFile,
      localFallback,
    })
  }

  const field = (label, key, type = 'text', required = true) => (
    <label className="block text-[11px] font-medium text-neutral-600">
      {label}
      <input
        type={type}
        required={required}
        min={type === 'number' ? '0' : undefined}
        value={form[key]}
        onChange={set(key)}
        className="mt-1.5 h-10 w-full rounded-xl border border-black/[0.08] bg-white px-3 text-sm text-[#111214] outline-none focus:border-[#111214]/40"
      />
    </label>
  )

  return (
    <Modal
      title={product ? 'Cập nhật thông tin sản phẩm' : 'Thêm sản phẩm mới'}
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Hủy</SecondaryButton>
          <PrimaryButton type="submit" form="product-form" disabled={saving}>
            <Check className="h-3.5 w-3.5" />
            {saving ? 'Đang lưu...' : 'Lưu sản phẩm'}
          </PrimaryButton>
        </>
      }
    >
      <form id="product-form" onSubmit={submit} className="space-y-4">
        {field('Tên sản phẩm', 'name')}
        {field('Mô tả sản phẩm', 'subtitle')}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-[11px] font-medium text-neutral-600">
            Danh mục
            <select
              value={form.category_id}
              onChange={set('category_id')}
              className="mt-1.5 h-10 w-full rounded-xl border border-black/[0.08] bg-white px-3 text-sm"
            >
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-[11px] font-medium text-neutral-600">
            Thương hiệu
            <select
              value={form.brand_id}
              onChange={set('brand_id')}
              className="mt-1.5 h-10 w-full rounded-xl border border-black/[0.08] bg-white px-3 text-sm"
            >
              {brands.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {field('URL ảnh sản phẩm', 'image', 'text', false)}
          <label className="block text-[11px] font-medium text-neutral-600">
            Hoặc tải file ảnh lên (Laravel Storage)
            <div className="mt-1.5 flex h-10 items-center gap-2 rounded-xl border border-dashed border-black/15 bg-white px-3">
              <Upload className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="w-full text-[11px] text-neutral-600 file:hidden"
              />
            </div>
          </label>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold">
              <Boxes className="h-4 w-4" /> Biến thể &amp; tồn kho
            </p>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  variants: [
                    ...prev.variants,
                    { sku: '', color: '', size: '', price: '', sale_price: '', stock: '' },
                  ],
                }))
              }
              className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#111214]"
            >
              <Plus className="h-3 w-3" /> Thêm biến thể
            </button>
          </div>
          <div className="space-y-3">
            {form.variants.map((variant, index) => (
              <div key={variant.id || index} className="rounded-xl border border-black/[0.06] bg-[#f8f9fa] p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-neutral-500">
                    Biến thể {index + 1}
                  </span>
                  {form.variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          variants: prev.variants.filter((_, variantIndex) => variantIndex !== index),
                        }))
                      }
                      className="text-[10px] text-rose-500"
                    >
                      Xóa biến thể
                    </button>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ['SKU', 'sku', 'text'],
                    ['Màu / phiên bản', 'color', 'text'],
                    ['Kích thước / thông số', 'size', 'text'],
                    ['Số lượng tồn', 'stock', 'number'],
                    ['Giá niêm yết (₫)', 'price', 'number'],
                    ['Giá khuyến mãi (₫)', 'sale_price', 'number'],
                  ].map(([label, key, type]) => (
                    <label key={key} className="block text-[10px] font-medium text-neutral-600">
                      {label}
                      <input
                        type={type}
                        required={key !== 'sale_price'}
                        min={type === 'number' ? '0' : undefined}
                        value={variant[key]}
                        onChange={setVariant(index, key)}
                        className="mt-1 h-9 w-full rounded-lg border border-black/[0.08] bg-white px-2.5 text-xs text-[#111214] outline-none focus:border-[#111214]/40"
                      />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  )
}

function CatalogManager({ kind }) {
  const isCategory = kind === 'Danh mục'
  const rows = useAdminMockStore((state) => (isCategory ? state.categories : state.brands))
  const save = useAdminMockStore((state) => (isCategory ? state.saveCategory : state.saveBrand))
  const remove = useAdminMockStore((state) => (isCategory ? state.deleteCategory : state.deleteBrand))
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [feedback, setFeedback] = useState('')
  const list = rows.filter((row) =>
    `${row.name} ${row.tagline || ''}`.toLowerCase().includes(query.toLowerCase()),
  )
  const submit = async (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const res = await save({
      ...editing,
      ...data,
      products: editing?.products || 0,
      active: editing?.active ?? true,
    })
    setFeedback(res?.ok === false ? res.message : `Đã lưu ${isCategory ? 'danh mục' : 'thương hiệu'}.`)
    setEditing(null)
  }
  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={`Tìm ${isCategory ? 'danh mục' : 'thương hiệu'}...`}
        />
        <PrimaryButton
          onClick={() => setEditing({ name: '', tagline: '', products: 0, active: true })}
        >
          <Plus className="h-4 w-4" />
          Thêm {isCategory ? 'danh mục' : 'thương hiệu'}
        </PrimaryButton>
      </div>
      {feedback && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Đóng">
            <Check className="h-4 w-4" />
          </button>
        </div>
      )}
      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-[#f8f9fa] text-[9px] uppercase tracking-[.13em] text-neutral-400">
              <tr>
                <th className="px-5 py-3.5">Tên</th>
                <th className="px-4 py-3.5">Mã định danh</th>
                {!isCategory && <th className="px-4 py-3.5">Slug / Định vị</th>}
                <th className="px-4 py-3.5">Sản phẩm</th>
                <th className="px-4 py-3.5">Trạng thái</th>
                <th className="px-5 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.045]">
              {list.map((row) => (
                <tr key={row.id} className="text-xs hover:bg-neutral-50/70">
                  <td className="px-5 py-4 font-semibold">{row.name}</td>
                  <td className="px-4 py-4 text-neutral-500">{row.slug || row.id}</td>
                  {!isCategory && <td className="px-4 py-4 text-neutral-500">{row.tagline}</td>}
                  <td className="px-4 py-4">{row.products}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={row.active ? 'active' : 'inactive'} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-1">
                      <IconButton label="Sửa" onClick={() => setEditing(row)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </IconButton>
                      <IconButton
                        label="Xóa"
                        onClick={async () => {
                          if (window.confirm('Xóa / ẩn mục này?')) {
                            const res = await remove(row.id)
                            setFeedback(res?.message || 'Đã cập nhật.')
                          }
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && (
            <EmptyState
              title="Chưa có mục nào"
              description="Thêm mục mới để quản lý danh mục cửa hàng."
            />
          )}
        </div>
      </Panel>
      {editing && (
        <Modal
          title={`${editing.id ? 'Chỉnh sửa' : 'Thêm'} ${isCategory ? 'danh mục' : 'thương hiệu'}`}
          onClose={() => setEditing(null)}
          footer={
            <>
              <SecondaryButton onClick={() => setEditing(null)}>Hủy</SecondaryButton>
              <PrimaryButton type="submit" form="catalog-form">
                Lưu thay đổi
              </PrimaryButton>
            </>
          }
        >
          <form id="catalog-form" onSubmit={submit} className="space-y-4">
            <label className="block text-[11px] font-medium">
              Tên
              <input
                name="name"
                required
                defaultValue={editing.name}
                className="mt-1.5 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm"
              />
            </label>
            {!isCategory && (
              <label className="block text-[11px] font-medium">
                Định vị / tagline
                <input
                  name="tagline"
                  defaultValue={editing.tagline}
                  className="mt-1.5 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm"
                />
              </label>
            )}
          </form>
        </Modal>
      )}
    </>
  )
}

export default function ProductManagePage() {
  const storeProducts = useMockStore((state) => state.products)
  const addProduct = useMockStore((state) => state.addProduct)
  const updateProduct = useMockStore((state) => state.updateProduct)
  const setProductActive = useMockStore((state) => state.setProductActive)
  const fetchProductsFromApi = useMockStore((state) => state.fetchProductsFromApi)

  const adminProducts = useAdminMockStore((state) => state.adminProducts)
  const categories = useAdminMockStore((state) => state.categories)
  const brands = useAdminMockStore((state) => state.brands)
  const saveAdminProduct = useAdminMockStore((state) => state.saveAdminProduct)
  const toggleAdminProductActive = useAdminMockStore((state) => state.toggleAdminProductActive)
  const deleteAdminProduct = useAdminMockStore((state) => state.deleteAdminProduct)

  const products = adminProducts.length > 0 ? adminProducts : storeProducts

  const [tab, setTab] = useState(tabs[0])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [editor, setEditor] = useState(null)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  const rows = useMemo(
    () =>
      products
        .filter((product) =>
          `${product.name} ${product.brand?.name} ${product.categoryName} ${product.variants?.[0]?.sku}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .filter(
          (product) =>
            filter === 'all' ||
            String(product.categoryId) === String(filter) ||
            product.category === filter,
        ),
    [products, query, filter],
  )

  const topCategories = useMemo(() => {
    const counts = new Map()
    for (const p of products) {
      const label = p.categoryName || p.category || 'Khác'
      counts.set(label, (counts.get(label) || 0) + 1)
    }
    return [...counts.entries()].slice(0, 3)
  }, [products])

  const onSave = async ({ existingProduct, form, imageFile, localFallback }) => {
    setSaving(true)
    const apiRes = await saveAdminProduct({ existingProduct, form, imageFile })
    setSaving(false)

    if (apiRes?.ok) {
      fetchProductsFromApi(true)
      setEditor(null)
      setNotice(apiRes.message)
      return
    }

    if (apiRes?.offline) {
      if (existingProduct?.id) updateProduct(existingProduct.id, localFallback)
      else addProduct(localFallback)
      setEditor(null)
      setNotice('Đã lưu sản phẩm vào dữ liệu cục bộ (offline mode).')
      return
    }

    setNotice(apiRes?.message || 'Lưu sản phẩm thất bại.')
  }

  const handleToggleActive = async (product) => {
    const nextActive = product.is_active === false
    const res = await toggleAdminProductActive(product.id, nextActive)
    if (res?.ok) {
      fetchProductsFromApi(true)
      setNotice(
        nextActive
          ? 'Đã hiển thị sản phẩm trên storefront.'
          : 'Đã ẩn sản phẩm khỏi storefront.',
      )
    } else if (res?.offline) {
      setProductActive(product.id, nextActive)
      setNotice(nextActive ? 'Đã hiển thị sản phẩm.' : 'Đã ẩn sản phẩm.')
    } else {
      setNotice(res?.message || 'Không thể cập nhật trạng thái sản phẩm.')
    }
  }

  const handleDelete = async (product) => {
    if (!window.confirm(`Xóa mềm sản phẩm "${product.name}"?`)) return
    const res = await deleteAdminProduct(product.id)
    if (res?.ok) {
      fetchProductsFromApi(true)
      setNotice(res.message)
    } else if (res?.offline) {
      useMockStore.getState().deleteProduct(product.id)
      setNotice('Đã xóa sản phẩm.')
    } else {
      setNotice(res?.message || 'Không thể xóa sản phẩm.')
    }
  }

  return (
    <>
      <PageHeader
        title="Sản phẩm & kho"
        description="Quản lý danh mục xe, linh kiện, giá bán và tồn kho theo từng biến thể."
        action={
          <PrimaryButton onClick={() => setEditor({})}>
            <Plus className="h-4 w-4" />
            Thêm sản phẩm
          </PrimaryButton>
        }
      />
      <div className="mb-5 flex gap-1 overflow-x-auto border-b border-black/[0.08]">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`relative shrink-0 px-4 py-3 text-xs font-medium transition ${tab === item ? 'text-[#111214]' : 'text-neutral-400 hover:text-neutral-700'}`}
          >
            {item}
            {tab === item && (
              <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[#111214]" />
            )}
          </button>
        ))}
      </div>
      {tab !== 'Sản phẩm' ? (
        <CatalogManager kind={tab} />
      ) : (
        <>
          {notice && (
            <div className="mb-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
              <span>{notice}</span>
              <button type="button" onClick={() => setNotice('')} aria-label="Đóng thông báo">
                <Check className="h-4 w-4" />
              </button>
            </div>
          )}
          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                <div className="w-full sm:max-w-[300px]">
                  <SearchField
                    value={query}
                    onChange={setQuery}
                    placeholder="Tên, SKU, thương hiệu..."
                  />
                </div>
                <div className="relative">
                  <select
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                    className="h-10 w-full appearance-none rounded-xl border border-black/[0.08] bg-white pl-3.5 pr-9 text-xs text-neutral-600 sm:w-auto"
                  >
                    <option value="all">Tất cả danh mục</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.slug || category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 text-neutral-400" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-neutral-400">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f1f4e6] text-[#111214]">
                  <Package className="h-3.5 w-3.5" />
                </span>
                {rows.length} sản phẩm
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left">
                <thead className="border-y border-black/[0.045] bg-[#f8f9fa] text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">
                  <tr>
                    <th className="px-5 py-3.5">Sản phẩm</th>
                    <th className="px-3 py-3.5">SKU / Phân loại</th>
                    <th className="px-3 py-3.5">Giá bán</th>
                    <th className="px-3 py-3.5">Tồn kho</th>
                    <th className="px-3 py-3.5">Danh mục</th>
                    <th className="px-5 py-3.5 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.045]">
                  {rows.map((product) => {
                    const variant = product.variants?.[0] || {}
                    const isLow = (variant.stock ?? 0) <= 5
                    const active = product.is_active !== false
                    return (
                      <tr
                        key={product.id}
                        className={`text-[11px] transition hover:bg-[#fcfcfc] ${active ? '' : 'opacity-55'}`}
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3f4f5] p-1.5">
                              <img
                                src={product.images?.[0]?.image_url}
                                alt=""
                                className="h-full w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="max-w-[240px] truncate font-semibold text-[#111214]">
                                {product.name}
                              </p>
                              <p className="mt-1 max-w-[240px] truncate text-[10px] text-neutral-400">
                                {product.brand?.name} · {product.subtitle}
                              </p>
                              <span
                                className={`mt-1 inline-block text-[9px] ${active ? 'text-emerald-700' : 'text-neutral-400'}`}
                              >
                                {active ? 'Đang hiển thị' : 'Đã ẩn'}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="font-medium">{variant.sku || '—'}</p>
                          <p className="mt-1 text-[10px] text-neutral-400">
                            {variant.color} · {variant.size}
                            {product.variants?.length > 1
                              ? ` (+${product.variants.length - 1} biến thể)`
                              : ''}
                          </p>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="font-semibold">
                            {formatCurrency(
                              variant.sale_price > 0 ? variant.sale_price : variant.price || 0,
                            )}
                          </p>
                          {variant.sale_price > 0 && (
                            <p className="mt-0.5 text-[9px] text-neutral-400 line-through">
                              {formatCurrency(variant.price)}
                            </p>
                          )}
                        </td>
                        <td className="px-3 py-3.5">
                          <span
                            className={`font-semibold ${isLow ? 'text-rose-600' : 'text-[#111214]'}`}
                          >
                            {variant.stock ?? 0}
                          </span>
                          <span className="ml-1.5 text-[10px] text-neutral-400">
                            {isLow ? 'Sắp hết' : 'còn hàng'}
                          </span>
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="rounded-lg bg-[#f4f5f6] px-2.5 py-1.5 text-[10px] text-neutral-600">
                            {product.categoryName}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex gap-1">
                            <IconButton
                              label="Chỉnh sửa sản phẩm"
                              onClick={() => setEditor(product)}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </IconButton>
                            <IconButton
                              label={active ? 'Ẩn sản phẩm' : 'Hiện sản phẩm'}
                              onClick={() => handleToggleActive(product)}
                            >
                              {active ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" />
                              )}
                            </IconButton>
                            <IconButton
                              label="Xóa mềm sản phẩm"
                              onClick={() => handleDelete(product)}
                            >
                              <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                            </IconButton>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {rows.length === 0 && (
                <EmptyState
                  title="Không tìm thấy sản phẩm"
                  description="Thử thay đổi từ khóa hoặc bộ lọc danh mục."
                />
              )}
            </div>
            <div className="flex flex-col gap-2 border-t border-black/[0.05] px-5 py-3.5 text-[10px] text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
              <span>
                Đang hiển thị {rows.length} trên {products.length} sản phẩm.
              </span>
              <span>SKU là mã riêng của từng biến thể.</span>
            </div>
          </Panel>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {topCategories.map(([name, count], idx) => {
              const Icon = idx === 0 ? Bike : idx === 1 ? Shapes : Boxes
              return (
                <div key={name} className="rounded-2xl border border-black/[0.055] bg-white p-4">
                  <div className="flex items-center gap-2 text-[10px] text-neutral-400">
                    <Icon className="h-3.5 w-3.5" /> {name}
                  </div>
                  <p className="font-display mt-2 text-xl font-semibold">
                    {count}
                    <span className="ml-1.5 text-[11px] font-normal text-neutral-400">mẫu</span>
                  </p>
                </div>
              )
            })}
          </div>
        </>
      )}
      {editor !== null && (
        <ProductModal
          product={editor.id ? editor : null}
          onClose={() => setEditor(null)}
          onSave={onSave}
          categories={categories}
          brands={brands}
          saving={saving}
        />
      )}
    </>
  )
}
