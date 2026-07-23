import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 pt-20 text-center">
        <h1 className="font-display text-4xl text-ink-900">Your cart is empty</h1>
        <p className="text-ink-500">Browse our collection and find something you love.</p>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </div>
    )
  }

  return (
    <section className="container-x py-28">
      <h1 className="font-display text-4xl text-ink-900">Shopping Cart</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="divide-y divide-sand-200">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-6 py-6">
                <Link to={`/product/${item.product.slug}`}>
                  <img src={item.product.image} alt={item.product.name} className="h-28 w-28 rounded-xl object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between">
                    <Link to={`/product/${item.product.slug}`}>
                      <h3 className="font-display text-lg text-ink-900 hover:text-clay-600">{item.product.name}</h3>
                    </Link>
                    <span className="font-medium text-ink-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-ink-500">{item.product.category}</p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center gap-2 rounded-full border border-sand-300 px-2 py-1">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-sand-100">−</button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-sand-100">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-sm text-ink-400 hover:text-clay-600">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={clearCart} className="mt-4 text-sm text-ink-400 hover:text-clay-600">Clear cart</button>
        </div>

        <div className="h-fit rounded-2xl bg-white p-6 ring-1 ring-sand-200">
          <h2 className="font-display text-xl text-ink-900">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-600">Subtotal</span>
              <span className="text-ink-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Shipping</span>
              <span className="text-ink-600">{subtotal >= 150 ? 'Free' : '$12.00'}</span>
            </div>
            <div className="flex justify-between border-t border-sand-200 pt-2">
              <span className="font-medium text-ink-900">Total</span>
              <span className="font-display text-xl text-ink-900">${(subtotal + (subtotal >= 150 ? 0 : 12)).toFixed(2)}</span>
            </div>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">Proceed to Checkout</Link>
        </div>
      </div>
    </section>
  )
}
