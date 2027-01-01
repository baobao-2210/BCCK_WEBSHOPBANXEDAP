import { useState } from 'react'
import { Crown, Mail, MoreHorizontal, Phone, ShieldCheck, UserRound, Users } from 'lucide-react'
import { EmptyState, IconButton, Modal, PageHeader, Panel, PrimaryButton, SearchField, SecondaryButton, StatusBadge } from '@/components/admin/AdminPrimitives'
import { useAdminMockStore } from '@/store/useAdminMockStore'
import { formatCurrency } from '@/utils/format'

const filters = [{ id: 'all', label: 'Tất cả' }, { id: 'active', label: 'Đang hoạt động' }, { id: 'inactive', label: 'Đã khóa' }, { id: 'admin', label: 'Quản trị viên' }]
const initials = (name) => name.split(' ').slice(-2).map((part) => part[0]).join('').toUpperCase()
const colors = ['bg-[#eaf5ad]', 'bg-[#e5ecf7]', 'bg-[#f5e2d8]', 'bg-[#d8eadf]', 'bg-[#eee8fa]']

function CustomerDetails({ user, onClose, onToggle, onRole }) {
  return <Modal title="Hồ sơ khách hàng" onClose={onClose} footer={<><SecondaryButton onClick={onClose}>Đóng</SecondaryButton><PrimaryButton onClick={() => { onRole(user.id, user.role === 'admin' ? 'user' : 'admin'); onClose() }}><ShieldCheck className="h-3.5 w-3.5" />{user.role === 'admin' ? 'Chuyển về khách hàng' : 'Cấp quyền quản trị'}</PrimaryButton></>}>
    <div className="rounded-2xl border border-black/[0.06] bg-white p-5"><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9f95f] text-sm font-bold">{initials(user.name)}</span><div><h3 className="text-sm font-semibold">{user.name}</h3><p className="mt-1 text-[10px] text-neutral-400">Thành viên từ {user.joinedAt}</p></div></div><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-[#f7f8f9] p-3"><p className="text-[9px] text-neutral-400">Đơn hàng</p><p className="mt-1 text-sm font-semibold">{user.orders}</p></div><div className="rounded-xl bg-[#f7f8f9] p-3"><p className="text-[9px] text-neutral-400">Tổng chi tiêu</p><p className="mt-1 text-sm font-semibold">{formatCurrency(user.spent)}</p></div></div><div className="mt-4 space-y-3 border-t border-black/[0.05] pt-4 text-xs"><p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-neutral-400" />{user.email}</p><p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-neutral-400" />{user.phone}</p></div></div>
    <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-3"><div><p className="text-xs font-medium">Trạng thái tài khoản</p><p className="mt-1 text-[10px] text-neutral-400">{user.active ? 'Tài khoản hiện có thể đăng nhập.' : 'Tài khoản đang bị khóa.'}</p></div><button type="button" onClick={() => { onToggle(user.id); onClose() }} className={`rounded-lg px-3 py-2 text-[10px] font-semibold ${user.active ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-700'}`}>{user.active ? 'Khóa tài khoản' : 'Mở khóa'}</button></div>
  </Modal>
}

export default function UserManagePage() {
  const users = useAdminMockStore((state) => state.users)
  const toggleActive = useAdminMockStore((state) => state.toggleUserActive)
  const setRole = useAdminMockStore((state) => state.setUserRole)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const list = users.filter((user) => (filter === 'all' || (filter === 'active' && user.active) || (filter === 'inactive' && !user.active) || (filter === 'admin' && user.role === 'admin')) && `${user.name} ${user.email} ${user.phone}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <PageHeader title="Khách hàng" description="Quản lý hồ sơ, trạng thái tài khoản và quyền truy cập hệ thống." action={<span className="inline-flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-[11px] text-neutral-500"><Users className="h-3.5 w-3.5" /> {users.length} tài khoản</span>} />
    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3"><div className="rounded-2xl border border-black/[0.05] bg-white p-4"><p className="text-[10px] text-neutral-400">Tổng tài khoản</p><p className="font-display mt-2 text-xl font-semibold">{users.length.toString().padStart(2, '0')}</p></div><div className="rounded-2xl border border-black/[0.05] bg-white p-4"><p className="text-[10px] text-neutral-400">Đang hoạt động</p><p className="font-display mt-2 text-xl font-semibold">{users.filter((user) => user.active).length.toString().padStart(2, '0')}</p></div><div className="col-span-2 rounded-2xl border border-black/[0.05] bg-white p-4 sm:col-span-1"><p className="text-[10px] text-neutral-400">Tài khoản quản trị</p><p className="font-display mt-2 text-xl font-semibold">{users.filter((user) => user.role === 'admin').length.toString().padStart(2, '0')}</p></div></div>
    {notice && <div className="mb-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800"><span>{notice}</span><button type="button" onClick={() => setNotice('')} aria-label="Đóng">×</button></div>}
    <Panel className="overflow-hidden">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"><div className="flex gap-1 overflow-x-auto">{filters.map((item) => <button key={item.id} type="button" onClick={() => setFilter(item.id)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-[10px] font-medium ${filter === item.id ? 'bg-[#111214] text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}>{item.label}</button>)}</div><div className="sm:w-[260px]"><SearchField value={query} onChange={setQuery} placeholder="Tên, email, số điện thoại..." /></div></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="border-y border-black/[0.045] bg-[#f8f9fa] text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400"><tr><th className="px-5 py-3.5">Khách hàng</th><th className="px-3 py-3.5">Thành viên từ</th><th className="px-3 py-3.5">Đơn hàng</th><th className="px-3 py-3.5">Chi tiêu</th><th className="px-3 py-3.5">Vai trò</th><th className="px-3 py-3.5">Trạng thái</th><th className="px-5 py-3.5 text-right">Hồ sơ</th></tr></thead><tbody className="divide-y divide-black/[0.045]">{list.map((user, index) => <tr key={user.id} className="text-[11px] hover:bg-neutral-50/70"><td className="px-5 py-3.5"><div className="flex items-center gap-3"><span className={`flex h-9 w-9 items-center justify-center rounded-xl text-[10px] font-semibold ${colors[index % colors.length]}`}>{initials(user.name)}</span><div><p className="font-semibold">{user.name}</p><p className="mt-1 text-[10px] text-neutral-400">{user.email}</p></div></div></td><td className="px-3 py-3.5 text-neutral-500">{user.joinedAt}</td><td className="px-3 py-3.5">{user.orders}</td><td className="px-3 py-3.5 font-medium">{formatCurrency(user.spent)}</td><td className="px-3 py-3.5"><span className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] ${user.role === 'admin' ? 'bg-[#f4f0db] text-[#725c09]' : 'bg-[#f3f4f5] text-neutral-600'}`}>{user.role === 'admin' ? <Crown className="h-3 w-3" /> : <UserRound className="h-3 w-3" />}{user.role === 'admin' ? 'Admin' : 'Khách hàng'}</span></td><td className="px-3 py-3.5"><StatusBadge status={user.active ? 'active' : 'inactive'} /></td><td className="px-5 py-3.5 text-right"><IconButton label="Xem hồ sơ" onClick={() => setSelected(user)}><MoreHorizontal className="h-4 w-4" /></IconButton></td></tr>)}</tbody></table>{list.length === 0 && <EmptyState title="Không có tài khoản phù hợp" description="Hãy thử thay đổi từ khóa hoặc bộ lọc." />}</div>
      <div className="flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5 text-[10px] text-neutral-400"><span>{list.length} tài khoản hiển thị</span><span>Thông tin liên hệ chỉ dùng trong giao diện quản trị demo.</span></div>
    </Panel>
    {selected && (
      <CustomerDetails
        user={selected}
        onClose={() => setSelected(null)}
        onToggle={async (id) => {
          const res = await toggleActive(id)
          setNotice(res?.ok === false ? res.message : 'Đã cập nhật trạng thái tài khoản.')
        }}
        onRole={async (id, role) => {
          const res = await setRole(id, role)
          setNotice(res?.ok === false ? res.message : 'Đã cập nhật vai trò người dùng.')
        }}
      />
    )}
  </>
}
