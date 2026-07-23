import { useCart } from '../lib/cart'
import { Link } from 'react-router-dom'

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, subtotal, count } = useCart()

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-ink-950/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={closeCart}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-sand-50 shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-sand-200 px-6 py-5">
          <h2 className="font-display text-xl text-ink-900">Your Cart ({count})</h2>
          <button onClick={closeCart} className="text-ink-500 hover:text-ink-900" aria-label="Close cart">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-ink-500">Your cart is empty.</p>
            <Link to="/shop" onClick={closeCart} className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image} alt={item.product.name} className="h-20 w-20 rounded-lg object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <h3 className="text-sm font-medium text-ink-900">{item.product.name}</h3>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-xs text-ink-400 hover:text-clay-600">Remove</button>
                    </div>
                    <p className="text-sm text-ink-500">${item.product.price.toFixed(2)}</p>
                    <div className="mt-auto flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-sand-300 text-ink-700 hover:bg-sand-100">−</button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-sand-300 text-ink-700 hover:bg-sand-100">+</button>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-ink-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-sand-200 px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-600">Subtotal</span>
                <span className="font-display text-xl text-ink-900">${subtotal.toFixed(2)}</span>
              </div>
              <p className="mt-1 text-xs text-ink-400">Shipping and taxes calculated at checkout.</p>
              <Link to="/checkout" onClick={closeCart} className="btn-primary mt-4 w-full">Checkout</Link>
              <Link to="/cart" onClick={closeCart} className="btn-ghost mt-2 w-full">View Full Cart</Link>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
