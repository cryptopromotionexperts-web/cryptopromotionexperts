import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: ServiceDetail,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Service not found')
    return product
  },
})

function ServiceDetail() {
  const service = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-400 transition-colors mb-10"
        >
          ← Back to all services
        </Link>

        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3 block">
          {service.category}
        </span>
        <h1 className="text-4xl font-extrabold mb-4">{service.name}</h1>

        <div className="flex items-baseline gap-2 mb-8">
          <span className="text-4xl font-extrabold text-emerald-400">
            ${service.price.toLocaleString()}
          </span>
          <span className="text-gray-500 text-sm">/ month</span>
        </div>

        <p className="text-gray-300 text-lg leading-relaxed mb-12">
          {service.description}
        </p>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8 mb-10">
          <h2 className="text-xl font-bold mb-6">What's included</h2>
          <ul className="space-y-4">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-1 text-emerald-400 shrink-0">✓</span>
                <span className="text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center">
          <h3 className="text-xl font-bold mb-2">Interested in this package?</h3>
          <p className="text-gray-400 mb-6 text-sm">
            Reach out directly. We'll talk through your project and see if
            we're a good fit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold transition-colors"
            >
              DM on Telegram
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-xl border border-gray-700 hover:border-emerald-500 text-gray-300 hover:text-white font-semibold transition-colors"
            >
              DM on X (Twitter)
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
