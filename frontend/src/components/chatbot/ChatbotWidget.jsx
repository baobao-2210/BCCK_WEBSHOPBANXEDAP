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
        <div className="flex h-[430px] w-80 flex-col overflow-hidden border border-neutral-300 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between border-b-2 border-[#A3E635] bg-[#0A3D2E] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 bg-[#A3E635]" />
              <div>
                <span className="font-display block text-xs font-bold uppercase tracking-[0.14em]">
                  Velozone Concierge AI
                </span>
                <span className="text-[11px] text-emerald-200/80">Tư vấn chọn xe &amp; size khung</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-emerald-200 transition hover:text-white"
              aria-label="Đóng khung chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F3F4F5] p-4 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] px-3.5 py-2.5 ${
                  m.sender === 'user'
                    ? 'ml-auto bg-[#059669] text-white'
                    : 'border border-neutral-200 bg-white text-[#111214]'
                }`}
              >
                {m.message}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-neutral-200 bg-white p-3">
            <label htmlFor="chatbot-input" className="visually-hidden">
              Nhập câu hỏi tư vấn
            </label>
            <input
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về size xe, giá, phụ kiện..."
              className="flex-1 border border-neutral-300 px-3 py-2 text-xs text-[#111214] focus:border-[#059669] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#0A3D2E] px-3.5 py-2 text-[#A3E635] transition hover:bg-[#059669] hover:text-white"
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
          className="flex h-12 w-12 items-center justify-center border-b-2 border-[#A3E635] bg-[#0A3D2E] text-white shadow-xl transition hover:bg-[#059669]"
          aria-label="Mở trợ lý tư vấn chọn xe"
        >
          <MessageCircle className="h-5 w-5 stroke-[1.8]" />
        </button>
      )}
    </div>
  )
}
