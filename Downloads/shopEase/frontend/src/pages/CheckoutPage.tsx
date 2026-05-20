import { useMemo, useState } from 'react'
import Container from '../components/Container'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { clearCart, saveShipping } from '../redux/slices/cartSlice'
import { placeOrder } from '../redux/slices/ordersSlice'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const dispatch = useAppDispatch()
  const { items, shippingAddress } = useAppSelector((s) => s.cart)
  const [form, setForm] = useState(
    shippingAddress || {
      fullName: '',
      phone: '',
      address: '',
      city: '',
      country: '',
      postalCode: '',
    }
  )

  const itemsPrice = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items])
  const shippingPrice = itemsPrice > 100 ? 0 : 5
  const taxPrice = Number((itemsPrice * 0.1).toFixed(2))
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2))

  const onChange = (k: string, v: string) => setForm((s) => ({ ...s, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) {
      toast.error('Your cart is empty')
      return
    }
    dispatch(saveShipping(form))
    const res = await dispatch(
      placeOrder({
        orderItems: items.map((i) => ({ product: i.product, qty: i.qty })),
        shippingAddress: form,
        paymentMethod: 'COD',
      }) as any
    )

    if (res.error) {
      toast.error(res.payload || 'Checkout failed')
      return
    }

    dispatch(clearCart())
    toast.success('Order placed successfully')
  }

  return (
    <section className="py-10">
      <Container>
        <h1 className="text-3xl font-extrabold text-slate-900">Checkout</h1>
        <p className="mt-1 text-sm text-slate-600">Enter shipping details and place your order.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <form onSubmit={submit} className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Shipping address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                ['fullName', 'Full name'],
                ['phone', 'Phone'],
                ['city', 'City'],
                ['country', 'Country'],
                ['postalCode', 'Postal code'],
              ].map(([key, label]) => (
                <div key={key} className={key === 'address' ? 'sm:col-span-2' : ''}>
                  <label className="text-sm font-semibold text-slate-700">{label}</label>
                  <input
                    required
                    value={(form as any)[key]}
                    onChange={(e) => onChange(key, e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-slate-700">Address</label>
                <input
                  required
                  value={(form as any).address}
                  onChange={(e) => onChange('address', e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>
            </div>

            <button className="mt-6 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500">
              Place order
            </button>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 h-fit">
            <h2 className="text-lg font-bold text-slate-900">Order summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items</span>
                <span className="font-semibold text-slate-900">${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-semibold text-slate-900">${shippingPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax</span>
                <span className="font-semibold text-slate-900">${taxPrice.toFixed(2)}</span>
              </div>
              <div className="mt-3 flex justify-between border-t pt-3">
                <span className="font-semibold text-slate-900">Total</span>
                <span className="text-lg font-extrabold text-slate-900">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">Payment method: Cash on Delivery (demo)</p>
          </div>
        </div>
      </Container>
    </section>
  )
}

