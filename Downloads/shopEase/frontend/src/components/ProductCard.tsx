import { Link } from 'react-router-dom'
import { Product } from '../redux/slices/productsSlice'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product._id}`}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="aspect-[4/3] overflow-hidden bg-slate-50">
        <img
          src={product.image || 'https://placehold.co/600x450?text=ShopEase'}
          alt={product.name}
          className="h-full w-full object-cover transition group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 font-semibold text-slate-900">{product.name}</h3>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{product.description}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span className="rounded-full bg-slate-100 px-2 py-1">{product.category}</span>
          <span>
            ⭐ {product.rating.toFixed(1)} ({product.numReviews})
          </span>
        </div>
      </div>
    </Link>
  )
}

