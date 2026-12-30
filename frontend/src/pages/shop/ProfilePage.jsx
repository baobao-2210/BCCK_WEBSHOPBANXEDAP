import { useEffect, useState } from 'react'
import { authApi } from '@/api/authApi'
import { useAuthStore } from '@/store/useAuthStore'
import { useMockStore } from '@/store/useMockStore'

export default function ProfilePage() {
  const { user, token, setUser } = useAuthStore()
  const showToast = useMockStore((s) => s.showToast)

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  })
  const [pwForm, setPwForm] = useState({
    current_password: '',
    new_password: '',
  })
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPw, setSavingPw] = useState(false)

  useEffect(() => {
    if (!token || token.startsWith('mock-jwt-')) return
    authApi
      .getProfile()
      .then((res) => {
        if (res?.data) {
          setUser(res.data)
          setForm({
            name: res.data.name || '',
            phone: res.data.phone || '',
            address: res.data.address || '',
          })
        }
      })
      .catch(() => {})
  }, [token, setUser])

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    if (!token || token.startsWith('mock-jwt-')) {
      setUser({ ...user, ...form })
      showToast('Đã cập nhật hồ sơ (Demo local).')
      return
    }
    setSavingProfile(true)
    try {
      const res = await authApi.updateProfile(form)
      if (res?.data) setUser(res.data)
      showToast(res?.message || 'Cập nhật hồ sơ thành công!')
    } catch (err) {
      showToast(err?.message || 'Cập nhật hồ sơ thất bại.')
    } finally {
      setSavingProfile(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (pwForm.new_password.length < 8) return
    setSavingPw(true)
    try {
      const res = await authApi.changePassword(pwForm)
      setPwForm({ current_password: '', new_password: '' })
      showToast(res?.message || 'Đổi mật khẩu thành công!')
    } catch (err) {
      showToast(err?.message || 'Không thể đổi mật khẩu.')
    } finally {
      setSavingPw(false)
    }
  }

  return (
    <div className="mx-auto max-w-[920px] px-5 py-12 sm:px-8">
      <h1 className="font-display text-2xl font-semibold text-[#111214] sm:text-3xl">
        Hồ sơ cá nhân
      </h1>
      <p className="mt-1 text-xs text-neutral-500">
        Quản lý thông tin giao hàng mặc định và bảo mật tài khoản ({user?.email}).
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <form
          onSubmit={handleUpdateProfile}
          className="glass-panel space-y-4 rounded-2xl bg-white/90 p-6 sm:p-8"
        >
          <h2 className="font-display text-base font-semibold text-[#111214]">
            Thông tin cá nhân
          </h2>
          <div>
            <label className="block text-xs text-neutral-600">Họ và tên</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-600">Số điện thoại</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-600">Địa chỉ giao hàng mặc định</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={savingProfile}
            className="vz-cta-asym w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
          >
            {savingProfile ? 'Đang lưu...' : 'Lưu thông tin'}
          </button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="glass-panel space-y-4 rounded-2xl bg-white/90 p-6 sm:p-8"
        >
          <h2 className="font-display text-base font-semibold text-[#111214]">Đổi mật khẩu</h2>
          <div>
            <label className="block text-xs text-neutral-600">Mật khẩu hiện tại</label>
            <input
              type="password"
              value={pwForm.current_password}
              onChange={(e) => setPwForm((p) => ({ ...p, current_password: e.target.value }))}
              className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-600">Mật khẩu mới (tối thiểu 8 ký tự)</label>
            <input
              type="password"
              required
              minLength={8}
              value={pwForm.new_password}
              onChange={(e) => setPwForm((p) => ({ ...p, new_password: e.target.value }))}
              className="mt-1.5 min-h-[44px] w-full border border-black/10 bg-white px-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={savingPw}
            className="vz-cta-asym w-full bg-[#111214] py-3 font-display text-xs font-medium text-white disabled:opacity-60"
          >
            {savingPw ? 'Đang cập nhật...' : 'Đổi mật khẩu'}
          </button>
        </form>
      </div>
    </div>
  )
}
