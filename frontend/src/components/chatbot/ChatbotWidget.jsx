import { MessageCircle, Send, X } from 'lucide-react'
import { useState } from 'react'

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message:
        'Xin chào! Tôi là trợ lý tư vấn Velozone. Bạn đang tìm xe đạp địa hình, phụ kiện touring hay cần chọn size khung theo chiều cao?',
    },
  ])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const text = input.trim()
    const lower = text.toLowerCase()

    let reply =
      'Cảm ơn bạn đã nhắn tin! Bạn có thể tham khảo dòng Homesheel Trailblazer B1 (size M cho 1m60–1m75) hoặc Fascino 328 có sẵn baga & chắn bùn trong mục Xe đạp.'
    if (lower.includes('size') || lower.includes('cao') || lower.includes('1m')) {
      reply =
        'Gợi ý chọn khung chuẩn: 1m55–1m65 chọn Size S, 1m65–1m76 chọn Size M, trên 1m76 chọn Size L. Bạn có thể chọn size trực tiếp trong trang chi tiết sản phẩm.'
    } else if (lower.includes('giá') || lower.includes('rẻ') || lower.includes('triệu')) {
      reply =
        'Hiện cửa hàng có xe địa hình từ 4.890.000đ (Fascino 328) đến 6.950.000đ (Homesheel B1), miễn phí giao hàng cho đơn từ 5.000.000đ. Nhập mã VELO10 để giảm thêm 10%!'
    } else if (lower.includes('túi') || lower.includes('phụ kiện') || lower.includes('yên')) {
      reply =
        'Phụ kiện nổi bật đang sẵn hàng: Túi da & canvas Rockbros H45 (1.290.000đ), Yên Giant Ergo Contact (1.450.000đ) và Bộ truyền động Shimano Deore 11-Speed đang giảm 25%.'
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
        <div className="flex h-[430px] w-80 flex-col overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-[#111214] px-5 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9F95F]" />
              <div>
                <span className="font-display block text-xs font-semibold tracking-wide">
                  Velozone Concierge AI
                </span>
                <span className="text-[11px] text-neutral-400">Tư vấn chọn xe &amp; size khung</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-neutral-300 transition hover:bg-white/20 hover:text-white"
              aria-label="Đóng khung chat"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5F6F8] p-4 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                  m.sender === 'user'
                    ? 'ml-auto bg-[#111214] text-white'
                    : 'border border-black/[0.05] bg-white text-[#111214] shadow-2xs'
                }`}
              >
                {m.message}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-black/[0.05] bg-white p-3">
            <label htmlFor="chatbot-input" className="visually-hidden">
              Nhập câu hỏi tư vấn
            </label>
            <input
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về size xe, giá, phụ kiện..."
              className="flex-1 rounded-full bg-[#F3F4F6] px-4 py-2 text-xs text-[#111214] placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16A34A]/30"
            />
            <button
              type="submit"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111214] text-[#D9F95F] transition hover:bg-[var(--color-accent)] hover:text-white"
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
          className="flex h-13 w-13 items-center justify-center rounded-full bg-[#111214] text-[#D9F95F] shadow-xl transition hover:scale-105 hover:bg-[var(--color-accent)] hover:text-white"
          aria-label="Mở trợ lý tư vấn chọn xe"
        >
          <MessageCircle className="h-5 w-5 stroke-[1.9]" />
        </button>
      )}
    </div>
  )
}
