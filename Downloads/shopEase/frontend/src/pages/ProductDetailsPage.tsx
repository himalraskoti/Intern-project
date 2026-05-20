import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Container from '../components/Container'
import Loader from '../components/Loader'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { fetchProductById } from '../redux/slices/productsSlice'
import { addToCart } from '../redux/slices/cartSlice'
import toast from 'react-hot-toast'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const { selected, loading, error } = useAppSelector((s) => s.products)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (id) dispatch(fetchProductById(id))
  }, [dispatch, id])

  const maxQty = useMemo(() => Math.max(1, selected?.countInStock || 1), [selected])

  const add = () => {
    if (!selected) return
    dispatch(
      addToCart({
        product: selected._id,
        name: selected.name,
        image: selected.image,
        price: selected.price,
        qty,
      })
    )
    toast.success('Added to cart')
  }

  return (
    <section className="py-10">
      <Container>
        <Link to="/products" className="text-sm font-semibold text-emerald-700 hover:underline">
          ← Back to products
        </Link>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        ) : !selected ? null : (
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
              <img
                src={selected.image || 'https://placehold.co/900x700?text=ShopEase'}
                alt={selected.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">{selected.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span className="rounded-full bg-slate-100 px-2 py-1">{selected.category}</span>
                <span>
                  ⭐ {selected.rating.toFixed(1)} ({selected.numReviews} reviews)
                </span>
              </div>

              <p className="mt-5 text-slate-700">{selected.description}</p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="text-xl font-extrabold text-slate-900">${selected.price.toFixed(2)}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-slate-500">Stock</p>
                  <p className={`text-sm font-semibold ${selected.countInStock > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {selected.countInStock > 0 ? `${selected.countInStock} available` : 'Out of stock'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <label className="text-sm text-slate-500">Quantity</label>
                  <select
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
                    disabled={selected.countInStock === 0}
                  >
                    {Array.from({ length: maxQty }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={add}
                  disabled={selected.countInStock === 0}
                  className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}

