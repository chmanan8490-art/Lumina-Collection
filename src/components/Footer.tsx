import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-sand-200">
      <div className="container-x grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-display text-3xl text-sand-50">Lumina</h3>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-300">
            Modern home goods, made to last. We partner with independent makers
            and small studios to bring you objects with soul.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-sand-400">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/shop" className="text-sand-300 hover:text-clay-400">All Products</Link></li>
            <li><Link to="/shop?category=Furniture" className="text-sand-300 hover:text-clay-400">Furniture</Link></li>
            <li><Link to="/shop?category=Lighting" className="text-sand-300 hover:text-clay-400">Lighting</Link></li>
            <li><Link to="/shop?category=Decor" className="text-sand-300 hover:text-clay-400">Decor</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-sand-400">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="text-sand-300 hover:text-clay-400">About</Link></li>
            <li><Link to="/account" className="text-sand-300 hover:text-clay-400">Account</Link></li>
            <li><Link to="/admin" className="text-sand-300 hover:text-clay-400">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-800">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-sand-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Lumina. All rights reserved.</p>
          <p>Crafted with care.</p>
        </div>
      </div>
    </footer>
  )
}
