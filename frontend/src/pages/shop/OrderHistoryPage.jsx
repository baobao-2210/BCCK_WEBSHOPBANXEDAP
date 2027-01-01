import { CreditCard, PackageCheck, RefreshCw, XCircle } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { orderApi } from '@/api/orderApi'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'
import { formatCurrency } from '@/utils/format'

const STATUS_LABELS = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  shipping: 'Đang giao',
  completed: 'Hoàn thành',
  cancelled: 'Đã hủy',
}

const STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-sky-100 text-sky-800',
  shipping: 'bg-indigo-100 text-indigo-800',
  completed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-neutral-200 text-neutral-600',
}

const PAYMENT_STATUS_LABELS = {
  unpaid: 'Chưa thanh toán',
  paid: 'Đã thanh toán',
  failed: 'Thanh toán lỗi',
  refunded: 'Đã hoàn tiền',
}

const PAYMENT_STATUS_STYLES = {
  unpaid: 'bg-amber-50 text-amber-700 border border-amber-200',
  paid: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  failed: 'bg-red-50 text-red-700 border border-red-200',
  refunded: 'bg-neutral-100 text-neutral-600 border border-neutral-200',
}

export default function OrderHistoryPage() {
  const token = useAuthStore((s) => s.token)
  const mockOrders = useMockStore((s) => s.orders)
  const showToast = useMockStore((s) => s.showToast)

  const isRealAuth = Boolean(token && !token.startsWith('mock-jwt-'))
  const [apiOrders, setApiOrders] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [payingOrderCode, setPayingOrderCode] = useState('')
  const [refreshTick, setRefreshTick] = useState(0)

  const orders = isRealAuth ? apiOrders : mockOrders

  const fetchOrders = useCallback(() => {
    setRefreshTick((t) => t + 1)
  }, [])

  useEffect(() => {
    if (!isRealAuth) return
    let cancelled = false
    orderApi
      .getOrders(statusFilter ? { status: statusFilter } : undefined)
      .then((res) => {
        if (cancelled) return
        setApiOrders(Array.isArray(res?.data) ? res.data : [])
      })
      .catch(() => {
        if (cancelled) return
        setApiOrders([])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [isRealAuth, statusFilter, refreshTick])

  const handleCancel = async (orderCode) => {
    try {
      await orderApi.cancelOrder(orderCode)
      showToast(`Đã hủy đơn hàng ${orderCode}`)
      fetchOrders()
    } catch (err) {
      showToast(err?.message || 'Không thể hủy đơn hàng.')
    }
  }

  const handlePayStripe = async (orderCode) => {
    setPayingOrderCode(orderCode)
    try {
      const res = await orderApi.createStripeCheckout({ order_code: orderCode })
      if (res?.data?.checkout_url) {
        window.location.href = res.data.checkout_url
        return
      }
      showToast('Không thể khởi tạo phiên thanh toán Stripe.', 'error')
    } catch (err) {
      showToast(err?.message || 'Không thể khởi tạo thanh toán Stripe.', 'error')
    } finally {
      setPayingOrderCode('')
    }
  }

  return (
    <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[#111214] sm:text-3xl">
            Lịch sử đơn hàng
          </h1>
          <p className="mt-1 text-xs text-neutral-500">
            Theo dõi trạng thái giao hàng, thanh toán Stripe/COD và hủy đơn khi đang chờ xác nhận.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchOrders}
          className="inline-flex items-center gap-2 border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#111214] transition hover:bg-neutral-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Làm mới
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {['', 'pending', 'confirmed', 'shipping', 'completed', 'cancelled'].map((st) => (
          <button
            key={st || 'all'}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-2 text-xs font-medium transition ${
              statusFilter === st
                ? 'bg-[#111214] text-white'
                : 'border border-black/10 bg-white text-neutral-600 hover:bg-neutral-50'
            }`}
          >
            {st ? STATUS_LABELS[st] : 'Tất cả'}
          </button>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="glass-panel mt-8 rounded-2xl p-12 text-center">
          <PackageCheck className="mx-auto h-10 w-10 text-neutral-400" />
          <p className="mt-4 text-sm text-neutral-600">Bạn chưa có đơn hàng nào.</p>
          <Link
            to="/products"
            className="mt-5 inline-block bg-[#111214] px-6 py-3 text-xs font-medium text-white"
          >
            Khám phá xe đạp ngay
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => {
            const code = order.order_code || order.id
            const status = order.status || 'pending'
            const paymentMethod = order.payment_method || order.paymentMethod || 'stripe'
            const paymentStatus = order.payment_status || order.paymentStatus || 'unpaid'
            const total = Number(order.total_amount ?? order.total ?? 0)
            const canPayStripe =
              isRealAuth &&
              paymentMethod === 'stripe' &&
              paymentStatus !== 'paid' &&
              status === 'pending'
            return (
              <div key={code} className="glass-panel rounded-2xl bg-white/90 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
                  <div>
                    <span className="font-display text-sm font-semibold text-[#111214]">
                      #{code}
                    </span>
                    <span className="ml-3 text-xs text-neutral-500">
                      {String(order.created_at || order.createdAt || '').slice(0, 10)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-neutral-100 px-2.5 py-1 text-[11px] font-medium uppercase text-neutral-700">
                      {paymentMethod}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-[11px] font-medium ${
                        PAYMENT_STATUS_STYLES[paymentStatus] || 'bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      {PAYMENT_STATUS_LABELS[paymentStatus] || paymentStatus}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-[11px] font-semibold ${
                        STATUS_STYLES[status] || 'bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      {STATUS_LABELS[status] || status}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs text-neutral-600">
                  {(order.items || []).map((item, idx) => (
                    <div key={item.id || idx} className="flex items-center justify-between">
                      <span>
                        {item.product_name || item.name}{' '}
                        <span className="text-neutral-400">
                          ({item.variant_info || `${item.color || ''} ${item.size || ''}`}) ×{' '}
                          {item.quantity}
                        </span>
                      </span>
                      <span className="font-medium text-[#111214]">
                        {formatCurrency(item.total_price ?? item.unit_price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                  <div className="text-xs text-neutral-500">
                    Giao tới: <strong className="text-[#111214]">{order.shipping_address || order.customer?.address}</strong>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-base font-semibold text-[#111214]">
                      {formatCurrency(total)}
                    </span>
                    {canPayStripe && (
                      <button
                        type="button"
                        disabled={payingOrderCode === code}
                        onClick={() => handlePayStripe(code)}
                        className="inline-flex items-center gap-1.5 bg-[#111214] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#1f2937] disabled:opacity-60"
                      >
                        <CreditCard className="h-3.5 w-3.5 text-[#D9F95F]" />
                        {payingOrderCode === code ? 'Đang chuyển Stripe...' : 'Thanh toán Stripe'}
                      </button>
                    )}
                    {status === 'pending' && isRealAuth && (
                      <button
                        type="button"
                        onClick={() => handleCancel(code)}
                        className="inline-flex items-center gap-1 border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Hủy đơn
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
