import { useEffect, useMemo, useState } from 'react'
import Container from '../../components/Container'
import Loader from '../../components/Loader'
import api from '../../services/api'
import toast from 'react-hot-toast'

type Product = {
  _id: string
  name: string
  price: number
  category: string
  countInStock: number
  image: string
  description: string
  brand: string
}

type Order = {
  _id: string
  totalPrice: number
  createdAt: string
  isDelivered: boolean
  user?: { name: string; email: string }
}

const tabs = ['Products', 'Orders'] as const
type Tab = (typeof tabs)[number]

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>('Products')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState<Partial<Product>>({})

  const resetForm = () => {
    setEditing(null)
    setForm({})
  }

  const loadProducts = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/products', { params: { page: 1, limit: 100 } })
      setProducts(data.products)
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const loadOrders = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/orders')
      setOrders(data)
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (tab === 'Products') loadProducts()
    else loadOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab])

  const startEdit = (p: Product) => {
    setEditing(p)
    setForm({
      name: p.name,
      price: p.price,
      category: p.category,
      countInStock: p.countInStock,
      image: p.image,
      description: p.description,
      brand: p.brand,
    })
  }

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/api/products/${editing._id}`, form)
        toast.success('Product updated')
      } else {
        await api.post('/api/products', form)
        toast.success('Product created')
      }
      resetForm()
      await loadProducts()
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to save product')
    }
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return
    try {
      await api.delete(`/api/products/${id}`)
      toast.success('Product deleted')
      await loadProducts()
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to delete product')
    }
  }

  const deliverOrder = async (id: string) => {
    try {
      await api.put(`/api/orders/${id}/deliver`)
      toast.success('Marked as delivered')
      await loadOrders()
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Failed to update order')
    }
  }

  const totalOrders = useMemo(() => orders.length, [orders])

  return (
    <section className="py-10">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Product management</h1>
            <p className="mt-1 text-sm text-slate-600">Manage products and orders.</p>
          </div>
          <div className="flex gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                  tab === t ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : tab === 'Products' ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <form onSubmit={saveProduct} className="rounded-2xl border border-slate-200 bg-white p-6 h-fit">
              <h2 className="text-lg font-bold text-slate-900">{editing ? 'Edit product' : 'Add product'}</h2>
              <div className="mt-4 space-y-3">
                {[
                  ['name', 'Name'],
                  ['category', 'Category'],
                  ['brand', 'Brand'],
                  ['image', 'Image URL'],
                ].map(([k, label]) => (
                  <div key={k}>
                    <label className="text-sm font-semibold text-slate-700">{label}</label>
                    <input
                      value={(form as any)[k] || ''}
                      onChange={(e) => setForm((s) => ({ ...s, [k]: e.target.value }))}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      required={k === 'name' || k === 'category'}
                    />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      value={(form as any).price ?? ''}
                      onChange={(e) => setForm((s) => ({ ...s, price: Number(e.target.value) }))}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Stock</label>
                    <input
                      type="number"
                      value={(form as any).countInStock ?? ''}
                      onChange={(e) => setForm((s) => ({ ...s, countInStock: Number(e.target.value) }))}
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">Description</label>
                  <textarea
                    value={(form as any).description || ''}
                    onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    rows={4}
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                    {editing ? 'Save' : 'Create'}
                  </button>
                  {editing && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>

            <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">Products</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-slate-500">
                    <tr>
                      <th className="py-2">Name</th>
                      <th className="py-2">Category</th>
                      <th className="py-2">Price</th>
                      <th className="py-2">Stock</th>
                      <th className="py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id} className="border-t">
                        <td className="py-3 font-semibold text-slate-900">{p.name}</td>
                        <td className="py-3 text-slate-600">{p.category}</td>
                        <td className="py-3 text-slate-900">${p.price.toFixed(2)}</td>
                        <td className="py-3 text-slate-600">{p.countInStock}</td>
                        <td className="py-3 text-right space-x-2">
                          <button
                            onClick={() => startEdit(p)}
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteProduct(p._id)}
                            className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Orders</h2>
              <p className="text-sm text-slate-500">Total: {totalOrders}</p>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-slate-500">
                  <tr>
                    <th className="py-2">Order</th>
                    <th className="py-2">Customer</th>
                    <th className="py-2">Date</th>
                    <th className="py-2">Total</th>
                    <th className="py-2">Delivered</th>
                    <th className="py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id} className="border-t">
                      <td className="py-3 font-semibold text-slate-900">#{o._id.slice(-6)}</td>
                      <td className="py-3 text-slate-600">
                        {o.user?.name || '—'} <span className="text-slate-400">({o.user?.email || ''})</span>
                      </td>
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
                      <td className="py-3 text-right">
                        {!o.isDelivered && (
                          <button
                            onClick={() => deliverOrder(o._id)}
                            className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                          >
                            Mark delivered
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}

