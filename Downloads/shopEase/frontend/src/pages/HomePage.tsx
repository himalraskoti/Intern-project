import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import Container from '../components/Container'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { fetchProducts } from '../redux/slices/productsSlice'

export default function HomePage() {
  const dispatch = useAppDispatch()
  const { items, loading, error } = useAppSelector((s) => s.products)

  useEffect(() => {
    dispatch(fetchProducts({ page: 1 }))
  }, [dispatch])

  return (
    <>
      <section className="border-b bg-gradient-to-b from-slate-50 to-white">
        <Container>
          <div className="py-14 sm:py-20">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <p className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                  Modern MERN E-Commerce Starter
                </p>
                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                  Shop smarter with <span className="text-emerald-600">ShopEase</span>.
                </h1>
                <p className="mt-4 text-slate-600">
                  Clean UI, fast search, secure login, and a beginner-friendly codebase you can extend.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/products"
                    className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    Browse Products
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm aspect-video md:aspect-square flex items-center justify-center">
                <img
                  src="https://th.bing.com/th/id/OIP.Wq6zxOfV2U-VdRRUAxZVjgHaEK?w=289&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                  alt="ShopEase Storefront Showcase"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Featured products</h2>
              <p className="mt-1 text-sm text-slate-600">Hand-picked items from our catalog.</p>
            </div>
            <Link to="/products" className="text-sm font-semibold text-emerald-700 hover:underline">
              View all
            </Link>
          </div>

          {loading ? (
            <Loader />
          ) : error ? (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.slice(0, 6).map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}

