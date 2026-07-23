import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [orderId, setOrderId] = useState('')

  const shipping = subtotal >= 150 ? 0 : 12
  const total = subtotal + shipping

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    if (!user) {
      setStatus('error')
      setErrorMsg('Please sign in to complete your order.')
      return
    }
    if (items.length === 0) {
      setStatus('error')
      setErrorMsg('Your cart is empty.')
      return
    }

    const form = new FormData(e.currentTarget)
    const orderItems = items.map((i) => ({
      product_id: i.product.id,
      product_name: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
    }))

    const { data, error } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total,
        status: 'confirmed',
        shipping_name: String(form.get('name') || ''),
        shipping_address: String(form.get('address') || ''),
        shipping_city: String(form.get('city') || ''),
        shipping_zip: String(form.get('zip') || ''),
        items: orderItems,
      })
      .select('id')
      .single()

    if (error) {
      setStatus('error')
      setErrorMsg(error.message)
      return
    }

    setOrderId(data.id)
    clearCart()
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 pt-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-3xl text-sage-600">✓</div>
        <h1 className="font-display text-4xl text-ink-900">Order Confirmed!</h1>
        <p className="max-w-md text-ink-600">
          Thank you for your purchase. Your order number is <span className="font-mono font-medium text-ink-900">{orderId.slice(0, 8)}</span>.
          We'll send a confirmation to your email.
        </p>
        <div className="flex gap-4">
          <Link to="/account" className="btn-primary">View Orders</Link>
          <Link to="/shop" className="btn-outline">Continue Shopping</Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 pt-20 text-center">
        <h1 className="font-display text-4xl text-ink-900">Your cart is empty</h1>
        <Link to="/shop" className="btn-primary">Browse Products</Link>
      </div>
    )
  }

  return (
    <section className="container-x py-28">
      <h1 className="font-display text-4xl text-ink-900">Checkout</h1>

      {!user && (
        <div className="mt-6 rounded-xl bg-clay-50 px-5 py-4 text-sm text-clay-700">
          Please <Link to="/auth" className="font-medium underline">sign in</Link> to complete your purchase.
        </div>
      )}

      <div className="mt-10 grid gap-12 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-sand-200">
            <h2 className="font-display text-xl text-ink-900">Shipping Information</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="name">Full Name</label>
                <input className="input" id="name" name="name" required />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="address">Address</label>
                <input className="input" id="address" name="address" required />
              </div>
              <div>
                <label className="label" htmlFor="city">City</label>
                <input className="input" id="city" name="city" required />
              </div>
              <div>
                <label className="label" htmlFor="zip">ZIP Code</label>
                <input className="input" id="zip" name="zip" required />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 ring-1 ring-sand-200">
            <h2 className="font-display text-xl text-ink-900">Payment</h2>
            <p className="mt-2 text-sm text-ink-500">
              This is a demo store. No real payment will be processed. To accept real payments,
              connect Stripe via the Bolt setup page.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="card">Card Number</label>
                <input className="input" id="card" name="card" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" />
              </div>
              <div>
                <label className="label" htmlFor="exp">Expiry</label>
                <input className="input" id="exp" name="exp" placeholder="MM/YY" defaultValue="12/28" />
              </div>
              <div>
                <label className="label" htmlFor="cvc">CVC</label>
                <input className="input" id="cvc" name="cvc" placeholder="123" defaultValue="123" />
              </div>
            </div>
          </div>

          {errorMsg && (
            <p className="rounded-lg bg-clay-50 px-4 py-3 text-sm text-clay-700">{errorMsg}</p>
          )}

          <button type="submit" disabled={status === 'submitting' || !user} className="btn-primary w-full">
            {status === 'submitting' ? 'Placing Order...' : `Place Order — $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-sand-200">
          <h2 className="font-display text-xl text-ink-900">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span className="text-ink-600">{item.product.name} × {item.quantity}</span>
                <span className="text-ink-900">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-sand-200 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-600">Subtotal</span>
              <span className="text-ink-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Shipping</span>
              <span className="text-ink-600">{shipping === 0 ? 'Free' : '$12.00'}</span>
            </div>
            <div className="flex justify-between border-t border-sand-200 pt-2">
              <span className="font-medium text-ink-900">Total</span>
              <span className="font-display text-xl text-ink-900">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
