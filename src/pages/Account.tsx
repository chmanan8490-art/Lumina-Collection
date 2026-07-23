import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import type { Order } from '../lib/types'

export default function Account() {
  const { user, loading, signOut } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    if (!loading && !user) navigate('/auth')
  }, [loading, user, navigate])

  useEffect(() => {
    if (!user) return
    supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => setOrders((data as Order[]) ?? []))
  }, [user])

  if (loading || !user) return null

  return (
    <section className="container-x py-28">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl text-ink-900">My Account</h1>
          <p className="mt-2 text-ink-500">{user.email}</p>
        </div>
        <button onClick={signOut} className="btn-outline">Sign out</button>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-2xl text-ink-900">Order History</h2>

        {orders.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-white p-12 text-center ring-1 ring-sand-200">
            <p className="text-ink-500">You haven't placed any orders yet.</p>
            <Link to="/shop" className="btn-primary mt-4">Start Shopping</Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl bg-white p-6 ring-1 ring-sand-200">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-sm text-ink-500">Order #{order.id.slice(0, 8)}</p>
                    <p className="text-xs text-ink-400">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className="badge bg-sage-100 text-sage-700 capitalize">{order.status}</span>
                  <span className="font-display text-xl text-ink-900">${Number(order.total).toFixed(2)}</span>
                </div>
                <div className="mt-4 space-y-1 text-sm text-ink-600">
                  {(order.items as Array<{ product_name: string; quantity: number; price: number }>).map((item, i) => (
                    <div key={i} className="flex justify-between">
                      <span>{item.product_name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-ink-400">Ships to: {order.shipping_name}, {order.shipping_address}, {order.shipping_city} {order.shipping_zip}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
