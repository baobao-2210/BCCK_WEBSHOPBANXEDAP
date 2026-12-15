import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ChatbotWidget from '@/components/chatbot/ChatbotWidget'
import Footer from '@/components/common/Footer'
import Header from '@/components/common/Header'
import MockStudioDrawer from '@/components/common/MockStudioDrawer'
import Toast from '@/components/common/Toast'
import { useMockStore } from '@/store/useMockStore'

export default function MainLayout() {
  const { pathname } = useLocation()
  const accentColor = useMockStore((s) => s.siteConfig.accentColor)
  const brandName = useMockStore((s) => s.siteConfig.brandName)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    if (accentColor) {
      document.documentElement.style.setProperty('--color-accent', accentColor)
    }
  }, [accentColor])

  useEffect(() => {
    if (brandName) {
      document.title = `${brandName} — Cửa hàng Xe Đạp & Phụ Kiện Cao Cấp`
    }
  }, [brandName])

  return (
    <div className="glass-canvas flex min-h-screen flex-col text-[#111214]">
      <Header />
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatbotWidget />
      <MockStudioDrawer />
      <Toast />
    </div>
  )
}
