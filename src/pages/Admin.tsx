import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import type { Product } from '../lib/types'

const emptyForm = {
  name: '', slug: '', description: '', price: '', category: 'Decor',
  image: '', stock: '', featured: false,
}

export default function Admin() {
  const { user } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')

  const load = () => {
    supabase.from('products').select('*').order('created_at', { ascending: false })
      .then(({ data }) => {
        setProducts((data as Product[]) ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { load() }, [])

  const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(''); setMsg('')

    if (!user) { setError('You must be signed in to manage products.'); return }

    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description,
      price: parseFloat(form.price) || 0,
      category: form.category,
      image: form.image || 'https://images.pexels.com/photos/4207791/pexels-photo-4207791.jpeg?auto=compress&cs=tinysrgb&w=800',
      stock: parseInt(form.stock) || 0,
      featured: form.featured,
    }

    if (editingId) {
      supabase.from('products').update(payload).eq('id', editingId)
        .then(({ error }) => {
          if (error) { setError(error.message); return }
          setMsg('Product updated.')
          setForm(emptyForm); setEditingId(null); load()
        })
    } else {
      supabase.from('products').insert(payload)
        .then(({ error }) => {
          if (error) { setError(error.message); return }
          setMsg('Product created.')
          setForm(emptyForm); load()
        })
    }
  }

  function editProduct(p: Product) {
    setEditingId(p.id)
    setForm({
      name: p.name, slug: p.slug, description: p.description,
      price: String(p.price), category: p.category, image: p.image,
      stock: String(p.stock), featured: p.featured ?? false,
    })
    setMsg('')
  }

  function deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return
    supabase.from('products').delete().eq('id', id)
      .then(({ error }) => {
        if (error) { setError(error.message); return }
        load()
      })
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 pt-20 text-center">
        <h1 className="font-display text-3xl text-ink-900">Admin access required</h1>
        <p className="text-ink-500">Please sign in to manage products.</p>
        <Link to="/auth" className="btn-primary">Sign In</Link>
      </div>
    )
  }

  return (
    <section className="container-x py-28">
      <h1 className="font-display text-4xl text-ink-900">Admin Dashboard</h1>
      <p className="mt-2 text-ink-500">Manage your product catalog.</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl bg-white p-6 ring-1 ring-sand-200">
            <h2 className="font-display text-xl text-ink-900">{editingId ? 'Edit Product' : 'Add Product'}</h2>
            {error && <p className="mt-3 rounded-lg bg-clay-50 px-4 py-2 text-sm text-clay-700">{error}</p>}
            {msg && <p className="mt-3 rounded-lg bg-sage-50 px-4 py-2 text-sm text-sage-700">{msg}</p>}
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label className="label">Name</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input min-h-[80px] resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Price ($)</label>
                  <input className="input" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
                </div>
                <div>
                  <label className="label">Stock</label>
                  <input className="input" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="label">Category</label>
                <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {['Furniture', 'Lighting', 'Textiles', 'Decor'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Image URL</label>
                <input className="input" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
              </div>
              <label className="flex items-center gap-2 text-sm text-ink-700">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                Featured product
              </label>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">{editingId ? 'Update' : 'Create'}</button>
                {editingId && (
                  <button type="button" onClick={() => { setForm(emptyForm); setEditingId(null) }} className="btn-outline">Cancel</button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Product list */}
        <div className="lg:col-span-2">
          {loading ? (
            <p className="text-ink-500">Loading products...</p>
          ) : (
            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-sand-200">
                  <img src={p.image} alt={p.name} className="h-16 w-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-medium text-ink-900">{p.name}</h3>
                    <p className="text-sm text-ink-500">{p.category} · ${p.price.toFixed(2)} · Stock: {p.stock}</p>
                  </div>
                  {p.featured && <span className="badge bg-clay-100 text-clay-700">Featured</span>}
                  <button onClick={() => editProduct(p)} className="btn-ghost px-3 py-1.5 text-xs">Edit</button>
                  <button onClick={() => deleteProduct(p.id)} className="btn-ghost px-3 py-1.5 text-xs text-clay-600">Delete</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
