import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { useAuth } from '../lib/auth'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { count, openCart } = useCart()
  const { user, signOut } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <header className={`fixed top-0 z-40 w-full transition-all duration-300 ${scrolled ? 'bg-sand-50/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <nav className="container-x flex items-center justify-between py-4">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-ink-900">
          Lumina
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? 'text-clay-600' : 'text-ink-700 hover:text-clay-600'}`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link to="/account" className="text-sm font-medium text-ink-700 hover:text-clay-600">Account</Link>
              <button onClick={signOut} className="text-sm text-ink-500 hover:text-clay-600">Sign out</button>
            </div>
          ) : (
            <Link to="/auth" className="hidden text-sm font-medium text-ink-700 hover:text-clay-600 md:block">
              Sign in
            </Link>
          )}

          <button onClick={openCart} className="relative" aria-label="Open cart">
            <svg className="h-6 w-6 text-ink-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-clay-500 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </button>

          <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-ink-900 transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-ink-900 transition ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-ink-900 transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      <div className={`overflow-hidden md:hidden ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="container-x flex flex-col gap-1 bg-sand-50 py-4">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-medium ${isActive ? 'bg-clay-50 text-clay-600' : 'text-ink-700 hover:bg-sand-100'}`}>
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link to="/account" className="rounded-lg px-4 py-3 text-sm font-medium text-ink-700 hover:bg-sand-100">Account</Link>
              <button onClick={signOut} className="rounded-lg px-4 py-3 text-left text-sm font-medium text-ink-700 hover:bg-sand-100">Sign out</button>
            </>
          ) : (
            <Link to="/auth" className="rounded-lg px-4 py-3 text-sm font-medium text-ink-700 hover:bg-sand-100">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  )
}
