import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Product } from '../lib/types'
import ProductCard from '../components/ProductCard'

const categories = ['All', 'Furniture', 'Lighting', 'Textiles', 'Decor']
const sorts = [
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' },
]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('newest')

  const category = searchParams.get('category') ?? 'All'

  useEffect(() => {
    setLoading(true)
    let query = supabase.from('products').select('*')
    if (category !== 'All') query = query.eq('category', category)

    switch (sort) {
      case 'price-asc': query = query.order('price', { ascending: true }); break
      case 'price-desc': query = query.order('price', { ascending: false }); break
      case 'rating': query = query.order('rating', { ascending: false }); break
      default: query = query.order('created_at', { ascending: false })
    }

    query.then(({ data }) => {
      setProducts((data as Product[]) ?? [])
      setLoading(false)
    })
  }, [category, sort])

  const setCategory = (c: string) => {
    if (c === 'All') setSearchParams({})
    else setSearchParams({ category: c })
  }

  return (
    <>
      <section className="bg-sand-100 pt-32 pb-12">
        <div className="container-x">
          <p className="eyebrow">Collection</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl text-ink-900">
            {category === 'All' ? 'All Products' : category}
          </h1>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === c ? 'bg-ink-900 text-sand-50' : 'bg-white text-ink-700 ring-1 ring-sand-200 hover:bg-sand-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input w-auto"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>Sort: {s.label}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-96 animate-pulse rounded-2xl bg-sand-100" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <p className="py-20 text-center text-ink-500">No products found in this category.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
