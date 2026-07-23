import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../lib/auth'

export default function Auth() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'signin' | 'signup'>(searchParams.get('mode') === 'signup' ? 'signup' : 'signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [info, setInfo] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)

    const fn = mode === 'signin' ? signIn : signUp
    const { error } = await fn(email, password)

    setLoading(false)
    if (error) {
      setError(error)
      return
    }
    if (mode === 'signup') {
      setInfo('Account created! You can now sign in.')
      setMode('signin')
    } else {
      navigate('/account')
    }
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-sand-100 px-4 pt-20">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-sand-200">
        <Link to="/" className="font-display text-2xl font-semibold text-ink-900">Lumina</Link>
        <h1 className="mt-6 font-display text-3xl text-ink-900">
          {mode === 'signin' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          {mode === 'signin' ? 'Sign in to access your orders and account.' : 'Join Lumina to start shopping.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="rounded-lg bg-clay-50 px-4 py-3 text-sm text-clay-700">{error}</p>}
          {info && <p className="rounded-lg bg-sage-50 px-4 py-3 text-sm text-sage-700">{info}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-500">
          {mode === 'signin' ? (
            <>Don't have an account? <button onClick={() => { setMode('signup'); setError('') }} className="font-medium text-clay-600 hover:underline">Sign up</button></>
          ) : (
            <>Already have an account? <button onClick={() => { setMode('signin'); setError('') }} className="font-medium text-clay-600 hover:underline">Sign in</button></>
          )}
        </p>
      </div>
    </section>
  )
}
