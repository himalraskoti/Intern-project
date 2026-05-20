import { useEffect, useState } from 'react'
import Container from '../../components/Container'
import Loader from '../../components/Loader'
import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import { fetchMyOrders } from '../../redux/slices/ordersSlice'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function UserDashboard() {
  const { user } = useAppSelector((s) => s.auth)
  const { items: orders, loading } = useAppSelector((s) => s.orders)
  const dispatch = useAppDispatch()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')

  useEffect(() => {
    dispatch(fetchMyOrders() as any)
  }, [dispatch])

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.put('/api/users/profile', { name, email })
      toast.success('Profile updated')
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to update profile')
    }
  }

  return (
    <section className="py-10">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-600">Manage your profile and view order history.</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-6 h-fit">
            <h2 className="text-lg font-bold text-slate-900">Profile</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <button className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                Save changes
              </button>
            </div>
          </form>

          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Order history</h2>
            {loading ? (
              <Loader />
            ) : orders.length === 0 ? (
              <p className="mt-4 text-sm text-slate-600">No orders yet.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-slate-500">
                    <tr>
                      <th className="py-2">Order</th>
                      <th className="py-2">Date</th>
                      <th className="py-2">Total</th>
                      <th className="py-2">Delivered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o._id} className="border-t">
                        <td className="py-3 font-semibold text-slate-900">#{o._id.slice(-6)}</td>
                        <td className="py-3 text-slate-600">{new Date(o.createdAt).toLocaleDateString()}</td>
                        <td className="py-3 text-slate-900">${o.totalPrice.toFixed(2)}</td>
                        <td className="py-3">
                          <span
                            className={`rounded-full px-2 py-1 text-xs font-semibold ${
                              o.isDelivered ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {o.isDelivered ? 'Yes' : 'No'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

