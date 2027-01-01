import { MessageCircle, Send, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { chatbotApi } from '@/api/chatbotApi'
import { formatCurrency } from '@/utils/format'

const CHAT_SESSION_KEY = 'velozone_chat_session'

function fallbackReply(text) {
  const lower = text.toLowerCase()
  if (lower.includes('size') || lower.includes('cao') || lower.includes('1m')) {
    return 'Gợi ý chọn khung chuẩn: 1m55–1m65 chọn Size S, 1m65–1m76 chọn Size M, trên 1m76 chọn Size L.'
  }
  if (lower.includes('giá') || lower.includes('rẻ') || lower.includes('triệu')) {
    return 'Xe đạp tại BikeShop có nhiều phân khúc từ 2.690.000đ đến 28.500.000đ, miễn phí giao hàng từ 5.000.000đ.'
  }
  return 'Bạn có thể hỏi tôi về xe đạp địa hình, xe đua, xe phố, xe trẻ em, tầm giá hoặc chính sách bảo hành/thanh toán Stripe!'
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [sessionToken, setSessionToken] = useState(
    () => localStorage.getItem(CHAT_SESSION_KEY) || '',
  )
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message:
        'Xin chào! Tôi là trợ lý tư vấn Velozone. Bạn cần tìm dòng xe hay chọn size khung theo chiều cao?',
      suggested_products: [],
    },
  ])

  useEffect(() => {
    if (!open || !sessionToken) return
    chatbotApi
      .getHistory(sessionToken)
      .then((res) => {
        const list = res?.data?.messages
        if (Array.isArray(list) && list.length > 0) {
          setMessages(list)
        }
      })
      .catch(() => {})
  }, [open, sessionToken])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || sending) return
    const text = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { sender: 'user', message: text }])
    setSending(true)

    try {
      const res = await chatbotApi.sendMessage({
        session_token: sessionToken || null,
        message: text,
      })
      const data = res?.data
      if (data?.session_token && data.session_token !== sessionToken) {
        localStorage.setItem(CHAT_SESSION_KEY, data.session_token)
        setSessionToken(data.session_token)
      }
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          message: data?.reply || fallbackReply(text),
          suggested_products: data?.suggested_products || [],
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', message: fallbackReply(text), suggested_products: [] },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="glass-panel flex h-[450px] w-80 flex-col overflow-hidden rounded-2xl sm:w-96">
          <div className="flex items-center justify-between bg-[#111214] px-5 py-3.5 text-white">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D9F95F]" />
              <span className="font-display text-xs font-semibold">Velozone AI</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-neutral-400 transition hover:text-white"
              aria-label="Đóng khung chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 ${
                    m.sender === 'user'
                      ? 'ml-auto bg-[#111214] text-white'
                      : 'bg-white/85 text-[#111214]'
                  }`}
                >
                  {m.message}
                </div>

                {Array.isArray(m.suggested_products) && m.suggested_products.length > 0 && (
                  <div className="space-y-1.5 pl-1">
                    {m.suggested_products.map((sp) => (
                      <Link
                        key={sp.id}
                        to={sp.url || `/products/${sp.slug}`}
                        className="flex items-center justify-between rounded-lg border border-black/10 bg-white px-3 py-2 transition hover:border-[#111214]"
                      >
                        <span className="font-medium text-[#111214]">{sp.name}</span>
                        <span className="text-[11px] font-semibold text-emerald-700">
                          {formatCurrency(sp.price)}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 bg-white/75 p-3">
            <label htmlFor="chatbot-input" className="visually-hidden">
              Nhập câu hỏi tư vấn
            </label>
            <input
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về xe địa hình, tầm giá, size..."
              className="flex-1 rounded-lg bg-white px-3.5 py-2 text-xs text-[#111214] focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="rounded-lg bg-[#111214] px-3.5 py-2 text-[#D9F95F] transition hover:opacity-90 disabled:opacity-60"
              aria-label="Gửi tin nhắn"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#111214] px-4 py-3 text-xs font-medium text-white shadow-lg transition hover:-translate-y-0.5"
        >
          <MessageCircle className="h-4 w-4 text-[#D9F95F]" />
          Tư vấn chọn xe
        </button>
      )}
    </div>
  )
}
