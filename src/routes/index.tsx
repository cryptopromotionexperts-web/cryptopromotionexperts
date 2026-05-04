import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomeIndex,
})

const stats = [
  { value: '120+', label: 'Projects Grown' },
  { value: '$2.4B+', label: 'Capital Connected' },
  { value: '4.2M+', label: 'Real Community Members' },
  { value: '0', label: 'Bots. Ever.' },
]

const whyUs = [
  {
    icon: '🔍',
    title: 'Verified Real Audiences',
    body: 'Every investor, community member, and buyer we bring to your project is manually vetted. No bot farms, no fake volume — just humans with wallets.',
  },
  {
    icon: '📊',
    title: 'Data-Driven Strategy',
    body: 'We track on-chain activity, wallet history, and engagement depth to target high-signal audiences who have already proven they act.',
  },
  {
    icon: '🤝',
    title: 'Authentic Relationships',
    body: 'Growth that lasts comes from trust. We build real relationships between your project and its future community — not one-click follows.',
  },
  {
    icon: '⚡',
    title: 'Crypto-Native Execution',
    body: 'Our team lives in the same Telegrams, Discords, and on-chain ecosystems your audience does. We know the culture because we are part of it.',
  },
]

function HomeIndex() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-24 pb-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/40 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block mb-4 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium border border-emerald-500/20 tracking-wide uppercase">
            No bots. No fake hype.
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Real growth for{' '}
            <span className="text-emerald-400">crypto projects</span>{' '}
            that deserve it.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
            Helping crypto projects attract real investors, genuine buyers, and
            active communities. Authentic traction that compounds over time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-lg transition-colors"
            >
              View Services
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-xl border border-gray-700 hover:border-emerald-500 text-gray-300 hover:text-white font-semibold text-lg transition-colors"
            >
              DM for Growth 📈
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-800 bg-gray-900/50 py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-emerald-400 mb-1">
                {s.value}
              </div>
              <div className="text-sm text-gray-400 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">Growth Packages</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Three focused services — and one bundle for projects ready to go
            all-in.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              to="/products/$productId"
              params={{ productId: product.id.toString() }}
              className={`group rounded-2xl border p-7 flex flex-col gap-4 transition-all hover:border-emerald-500/60 hover:bg-gray-900 ${
                product.category === 'Bundle'
                  ? 'border-emerald-500/40 bg-emerald-950/20 md:col-span-2'
                  : 'border-gray-800 bg-gray-900/40'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2 block">
                    {product.category}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {product.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-extrabold text-white">
                    ${product.price.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">/ month</div>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                {product.shortDescription}
              </p>
              <div className="mt-auto pt-2 text-emerald-400 text-sm font-medium group-hover:underline">
                See what's included →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-gray-900/40 border-y border-gray-800 px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Why it actually works</h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto">
              The crypto space is full of vanity metrics. We care about
              outcomes that show up on-chain.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-800 bg-gray-950 p-7"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 py-28 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Ready to grow for real?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            DM on Telegram or X (Twitter) to discuss your project. No
            long forms — just a conversation about where you want to go.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-lg transition-colors"
            >
              DM on Telegram
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-xl border border-gray-700 hover:border-emerald-500 text-gray-300 hover:text-white font-semibold text-lg transition-colors"
            >
              DM on X (Twitter)
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} CryptoGrowth. Real investors. Real
        community. Real results.
      </footer>
    </div>
  )
}
