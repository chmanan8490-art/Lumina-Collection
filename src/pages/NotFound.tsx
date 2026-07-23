export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-sand-50 pt-20 text-center">
      <div className="container-x">
        <p className="font-display text-[8rem] leading-none text-sand-300">404</p>
        <h1 className="mt-4 font-display text-3xl text-ink-900">Page not found</h1>
        <p className="mt-3 text-ink-500">This page doesn't exist. Let's get you back.</p>
        <a href="/" className="btn-primary mt-8">Return Home</a>
      </div>
    </section>
  )
}
