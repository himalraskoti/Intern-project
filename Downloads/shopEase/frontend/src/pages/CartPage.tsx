import { Link, useNavigate } from 'react-router-dom'
import Container from '../components/Container'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { removeFromCart, updateQty } from '../redux/slices/cartSlice'

export default function CartPage() {
  const { items } = useAppSelector((s) => s.cart)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <section className="py-10">
      <Container>
        <h1 className="text-3xl font-extrabold text-slate-900">Your cart</h1>
        <p className="mt-1 text-sm text-slate-600">Review items and proceed to checkout.</p>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-slate-700">Your cart is empty.</p>
            <Link
              to="/products"
              className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Shop products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.product} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                  <img
                    src={item.image || 'https://placehold.co/160x120?text=ShopEase'}
                    alt={item.name}
                    className="h-24 w-32 rounded-xl object-cover bg-slate-50"
                  />
                  <div className="flex-1">
                    <Link to={`/products/${item.product}`} className="font-semibold text-slate-900 hover:underline">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-600">${item.price.toFixed(2)}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <select
                        value={item.qty}
                        onChange={(e) =>
                          dispatch(updateQty({ product: item.product, qty: Number(e.target.value) }))
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                      >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            Qty: {n}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => dispatch(removeFromCart(item.product))}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right font-bold text-slate-900">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 h-fit">
              <h2 className="text-lg font-bold text-slate-900">Summary</h2>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">Taxes and shipping are calculated at checkout.</p>
              <button
                onClick={() => navigate('/checkout')}
                className="mt-5 w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Proceed to checkout
              </button>
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}

