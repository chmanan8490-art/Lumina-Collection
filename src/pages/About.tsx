import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[300px] items-end overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1813467/pexels-photo-1813467.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Lumina studio interior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-50 via-sand-50/40 to-transparent" />
        <div className="container-x relative z-10 pb-12">
          <p className="eyebrow">Our Story</p>
          <h1 className="mt-2 font-display text-5xl text-ink-900">About Lumina</h1>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div>
            <p className="eyebrow">The Mission</p>
            <h2 className="section-title mt-4">Objects that outlast trends.</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-600">
              Lumina was founded in 2019 with a simple belief: the things we live
              with should be made with care, designed to last, and beautiful to use
              every day.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              We partner with independent makers and small studios across the globe,
              sourcing materials responsibly and celebrating the hands behind every piece.
            </p>
            <Link to="/shop" className="btn-primary mt-8">Explore the Collection</Link>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1725445/pexels-photo-1725445.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Lumina design studio"
              className="rounded-2xl object-cover shadow-2xl shadow-ink-900/10"
            />
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-20">
        <div className="container-x grid gap-8 text-center sm:grid-cols-3">
          {[
            { v: '50+', l: 'Independent makers' },
            { v: '12k', l: 'Happy customers' },
            { v: '4.8★', l: 'Average rating' },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-5xl text-clay-600">{s.v}</p>
              <p className="mt-2 text-sm uppercase tracking-wide text-ink-500">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
