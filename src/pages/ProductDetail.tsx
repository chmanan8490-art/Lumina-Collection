import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Product, Review } from '../lib/types'
import { useCart } from '../lib/cart'
import { useAuth } from '../lib/auth'

export default function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [newRating, setNewRating] = useState(5)
  const [comment, setComment] = useState('')
  const [reviewError, setReviewError] = useState('')
  const { addToCart } = useCart()
  const { user } = useAuth()

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    setProduct(null)
    supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data }) => {
        setProduct(data as Product | null)
        setLoading(false)
      })
  }, [slug])

  useEffect(() => {
    if (!product?.id) return
    supabase
      .from('reviews')
      .select('*')
      .eq('product_id', product.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => setReviews((data as Review[]) ?? []))
  }, [product?.id])

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    setReviewError('')
    if (!user) { setReviewError('Please sign in to leave a review.'); return }
    if (!product) return

    const { data, error } = await supabase
      .from('reviews')
      .insert({
        product_id: product.id,
        user_id: user.id,
        user_email: user.email ?? '',
        rating: newRating,
        comment,
      })
      .select('*')
      .single()

    if (error) { setReviewError(error.message); return }
    setReviews([data as Review, ...reviews])
    setComment('')
    setNewRating(5)
  }

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center"><p className="text-ink-400">Loading...</p></div>
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 pt-20">
        <h1 className="font-display text-3xl text-ink-900">Product not found</h1>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    )
  }

  return (
    <>
      <section className="pt-28">
        <div className="container-x grid gap-12 py-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-sand-100">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>

          <div className="flex flex-col">
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-2 font-display text-4xl text-ink-900">{product.name}</h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-ink-500">
              <span className="text-clay-500">{'★'.repeat(Math.round(product.rating))}</span>
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-ink-300">({product.review_count} reviews)</span>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-ink-600">{product.description}</p>
            <p className="mt-8 font-display text-3xl text-ink-900">${product.price.toFixed(2)}</p>

            <div className="mt-4 text-sm">
              {product.stock > 0 ? (
                <span className="text-sage-600">In stock ({product.stock} available)</span>
              ) : (
                <span className="text-clay-600">Currently sold out</span>
              )}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-full border border-sand-300 px-2 py-1">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-sand-100">−</button>
                <span className="w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-sand-100">+</button>
              </div>
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock === 0}
                className="btn-primary flex-1"
              >
                Add to Cart
              </button>
            </div>

            <div className="mt-8 space-y-2 border-t border-sand-200 pt-6 text-sm text-ink-600">
              <p>✓ Free shipping on orders over $150</p>
              <p>✓ 30-day returns, no questions asked</p>
              <p>✓ Handcrafted by independent makers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-sand-100 py-16">
        <div className="container-x">
          <h2 className="font-display text-3xl text-ink-900">Customer Reviews</h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {/* Review form */}
            <div className="rounded-2xl bg-white p-6 ring-1 ring-sand-200">
              <h3 className="font-display text-xl text-ink-900">Write a Review</h3>
              {reviewError && <p className="mt-3 rounded-lg bg-clay-50 px-4 py-2 text-sm text-clay-700">{reviewError}</p>}
              <form onSubmit={submitReview} className="mt-4 space-y-4">
                <div>
                  <label className="label">Rating</label>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setNewRating(r)}
                        className={`text-2xl transition ${r <= newRating ? 'text-clay-500' : 'text-sand-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="comment">Comment</label>
                  <textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    className="input min-h-[100px] resize-none"
                    placeholder="Share your thoughts..."
                  />
                </div>
                <button type="submit" className="btn-primary">Submit Review</button>
              </form>
            </div>

            {/* Review list */}
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-ink-500">No reviews yet. Be the first to share your thoughts.</p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="rounded-2xl bg-white p-5 ring-1 ring-sand-200">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-ink-900">{r.user_email}</p>
                      <span className="text-clay-500">{'★'.repeat(r.rating)}</span>
                    </div>
                    <p className="mt-2 text-sm text-ink-600">{r.comment}</p>
                    <p className="mt-2 text-xs text-ink-400">{new Date(r.created_at).toLocaleDateString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
