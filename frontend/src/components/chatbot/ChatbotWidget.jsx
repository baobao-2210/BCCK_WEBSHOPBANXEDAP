import { MessageCircle, Send, X } from 'lucide-react'
import { useState } from 'react'

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message:
        'Xin chào! Tôi là trợ lý tư vấn Velozone. Bạn cần tìm dòng xe hay chọn size khung theo chiều cao?',
    },
  ])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const text = input.trim()
    const lower = text.toLowerCase()

    let reply =
      'Bạn có thể tham khảo Homesheel Trailblazer B1 (size M cho 1m60–1m75) hoặc Fascino 328 có sẵn baga & chắn bùn trong mục Xe đạp.'
    if (lower.includes('size') || lower.includes('cao') || lower.includes('1m')) {
      reply =
        'Gợi ý chọn khung chuẩn: 1m55–1m65 chọn Size S, 1m65–1m76 chọn Size M, trên 1m76 chọn Size L.'
    } else if (lower.includes('giá') || lower.includes('rẻ') || lower.includes('triệu')) {
      reply =
        'Xe địa hình có giá từ 4.890.000đ đến 6.950.000đ, miễn phí giao hàng từ 5.000.000đ. Nhập mã VELO10 để giảm 10%.'
    } else if (lower.includes('túi') || lower.includes('phụ kiện') || lower.includes('yên')) {
      reply =
        'Phụ kiện nổi bật: Túi Rockbros H45 (1.290.000đ), Yên Giant Ergo Contact (1.450.000đ) và Bộ Shimano Deore 11-Speed giảm 25%.'
    }

    setMessages((prev) => [
      ...prev,
      { sender: 'user', message: text },
      { sender: 'bot', message: reply },
    ])
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="glass-panel flex h-[420px] w-80 flex-col overflow-hidden sm:w-96">
          <div className="flex items-center justify-between bg-[#111214] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-[#D9F95F]" />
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
              <div
                key={idx}
                className={`max-w-[85%] px-3.5 py-2.5 ${
                  m.sender === 'user'
                    ? 'ml-auto bg-[#111214] text-white'
                    : 'border border-white/90 bg-white/85 text-[#111214]'
                }`}
              >
                {m.message}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-black/[0.06] bg-white/80 p-3">
            <label htmlFor="chatbot-input" className="visually-hidden">
              Nhập câu hỏi tư vấn
            </label>
            <input
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về size xe, giá, phụ kiện..."
              className="flex-1 border border-black/[0.08] bg-white px-3 py-2 text-xs text-[#111214] focus:border-[#111214] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#111214] px-3.5 py-2 text-[#D9F95F] transition hover:opacity-90"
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
          className="flex h-12 w-12 items-center justify-center bg-[#111214] text-[#D9F95F] shadow-xl transition hover:opacity-90"
          aria-label="Mở trợ lý tư vấn chọn xe"
        >
          <MessageCircle className="h-5 w-5 stroke-[1.8]" />
        </button>
      )}
    </div>
  )
}
