import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../lib/types'
import { useCart } from '../lib/cart'

const fallbackImage = 'https://images.pexels.com/photos/1082521/pexels-photo-1082521.jpeg?auto=compress&cs=tinysrgb&w=800'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [imgSrc, setImgSrc] = useState(product.image || fallbackImage)

  return (
    <div className="card group overflow-hidden">
      <Link to={`/product/${product.slug}`} className="relative block h-64 overflow-hidden">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc(fallbackImage)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.featured && (
          <span className="badge absolute left-3 top-3 bg-clay-500 text-white">Featured</span>
        )}
        {product.stock === 0 && (
          <span className="badge absolute left-3 top-3 bg-ink-900 text-sand-50">Sold out</span>
        )}
      </Link>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wide text-ink-400">{product.category}</p>
        <Link to={`/product/${product.slug}`}>
          <h3 className="mt-1 font-display text-lg text-ink-900 hover:text-clay-600">{product.name}</h3>
        </Link>
        <div className="mt-1 flex items-center gap-1 text-sm text-ink-500">
          <span className="text-clay-500">★</span>
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-ink-300">({product.review_count})</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-xl text-ink-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="btn-accent px-4 py-2 text-xs"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
