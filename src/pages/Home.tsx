import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Product } from '../lib/types'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .limit(4)
      .then(({ data }) => {
        setFeatured((data as Product[]) ?? [])
        setLoading(false)
      })
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-screen min-h-[600px] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2767240/pexels-photo-2767240.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Lumina home"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sand-50 via-sand-50/60 to-transparent" />
        </div>
        <div className="container-x relative z-10 max-w-2xl">
          <p className="eyebrow animate-fade-up">Modern Home & Living</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] text-ink-900 md:text-7xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Objects with<br />soul, made to last.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink-600 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Thoughtfully designed furniture, lighting, and decor from independent
            makers around the world.
          </p>
          <div className="mt-8 flex gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/shop" className="btn-primary">Shop the Collection</Link>
            <Link to="/about" className="btn-outline">Our Story</Link>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-sand-200 bg-white">
        <div className="container-x grid gap-8 py-10 sm:grid-cols-3">
          {[
            { t: 'Free Shipping', d: 'On all orders over $150' },
            { t: '30-Day Returns', d: 'No questions asked' },
            { t: 'Made to Last', d: 'Built by independent makers' },
          ].map((v) => (
            <div key={v.t} className="text-center">
              <h3 className="font-display text-lg text-ink-900">{v.t}</h3>
              <p className="mt-1 text-sm text-ink-500">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-x py-20 md:py-28">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Curated Selection</p>
            <h2 className="section-title mt-3">Featured Products</h2>
          </div>
          <Link to="/shop" className="hidden btn-ghost sm:inline-flex">View all →</Link>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-96 animate-pulse rounded-2xl bg-sand-100" />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="bg-sand-100 py-20 md:py-28">
        <div className="container-x">
          <div className="text-center">
            <p className="eyebrow">Browse by Category</p>
            <h2 className="section-title mt-3">Find your style</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Furniture', img: 'https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=600' },
              { name: 'Lighting', img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600' },
              { name: 'Textiles', img: 'https://images.pexels.com/photos/6567608/pexels-photo-6567608.jpeg?auto=compress&cs=tinysrgb&w=600' },
              { name: 'Decor', img: 'https://images.pexels.com/photos/4207791/pexels-photo-4207791.jpeg?auto=compress&cs=tinysrgb&w=600' },
            ].map((c) => (
              <Link key={c.name} to={`/shop?category=${c.name}`} className="group relative h-64 overflow-hidden rounded-2xl">
                <img src={c.img} alt={c.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
                <span className="absolute bottom-5 left-5 font-display text-2xl text-sand-50">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-x py-20 text-center md:py-28">
        <h2 className="section-title">Join the list</h2>
        <p className="mx-auto mt-4 max-w-md text-ink-600">
          Get early access to new collections and 10% off your first order.
        </p>
        <form className="mx-auto mt-8 flex max-w-md gap-3" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="your@email.com" className="input flex-1" required />
          <button type="submit" className="btn-primary shrink-0">Subscribe</button>
        </form>
      </section>
    </>
  )
}
