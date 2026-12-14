import { MessageCircle, Send, X } from 'lucide-react'
import { useState } from 'react'

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message: 'Xin chào! Mình là trợ lý tư vấn xe đạp BikeShop. Bạn cần tìm dòng xe nào?',
    },
  ])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const text = input.trim()
    setMessages((prev) => [
      ...prev,
      { sender: 'user', message: text },
      {
        sender: 'bot',
        message: 'TODO (AI): Kết nối API POST /api/v1/chatbot/message để tư vấn sản phẩm từ DB.',
      },
    ])
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[440px] w-80 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <span className="text-sm font-semibold">Tư vấn chọn xe đạp (AI)</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 hover:bg-emerald-700"
              aria-label="Đóng chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                  m.sender === 'user'
                    ? 'ml-auto bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                {m.message}
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-200 p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về xe đạp, chiều cao, ngân sách..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 p-2 text-white hover:bg-emerald-700"
              aria-label="Gửi"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition hover:bg-emerald-700"
          aria-label="Mở Chatbot tư vấn"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
