import Link from 'next/link'
import Navbar from '@/components/Navbar'

const plans = [
  {
    name: 'Free',
    price: 0,
    description: 'Perfect for trying it out',
    features: [
      '1 active survey',
      '100 responses/month',
      'Basic NPS dashboard',
      'QR code generation',
      'Email support',
    ],
    cta: 'Start free',
    highlight: false,
  },
  {
    name: 'Starter',
    price: 9,
    description: 'For growing businesses',
    features: [
      '5 active surveys',
      '1,000 responses/month',
      'Advanced analytics',
      'Response trend charts',
      'CSV export',
      'Priority support',
    ],
    cta: 'Start Starter',
    highlight: true,
    badge: 'Most popular',
  },
  {
    name: 'Growth',
    price: 29,
    description: 'For serious operators',
    features: [
      'Unlimited surveys',
      'Unlimited responses',
      'Full REST API access',
      'MCP/AI integration',
      'White-label surveys',
      'Webhook notifications',
      'Dedicated support',
    ],
    cta: 'Start Growth',
    highlight: false,
  },
]

const competitors = [
  { name: 'Henry Pulse', price: '$0–$29', surveys: '∞', api: '✓', nps: '✓', highlight: true },
  { name: 'Delighted', price: '$224/mo', surveys: '∞', api: '✓', nps: '✓', highlight: false },
  { name: 'SurveyMonkey', price: '$39/mo', surveys: '∞', api: '✓', nps: '✗', highlight: false },
  { name: 'Typeform', price: '$29/mo', surveys: '∞', api: '✓', nps: '✗', highlight: false },
  { name: 'Google Forms', price: 'Free', surveys: '∞', api: '✗', nps: '✗', highlight: false },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, honest pricing</h1>
          <p className="text-xl text-gray-600">No surprise fees. Cancel anytime. Delighted charges $224/mo for what we do for $9.</p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border relative ${
                plan.highlight
                  ? 'border-indigo-600 shadow-lg shadow-indigo-100'
                  : 'border-gray-200'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {plan.badge}
                </div>
              )}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h2>
                <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-500 mb-1">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className={`block w-full text-center py-3 rounded-xl font-semibold transition-colors ${
                  plan.highlight
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">How we compare</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Tool</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Price</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">Surveys</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">API</th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">NPS Focus</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c) => (
                  <tr
                    key={c.name}
                    className={`border-b border-gray-100 ${c.highlight ? 'bg-indigo-50' : ''}`}
                  >
                    <td className={`py-4 px-4 font-medium ${c.highlight ? 'text-indigo-700' : 'text-gray-900'}`}>
                      {c.name} {c.highlight && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full ml-2">You&apos;re here</span>}
                    </td>
                    <td className={`py-4 px-4 ${c.highlight ? 'text-indigo-600 font-semibold' : 'text-gray-600'}`}>{c.price}</td>
                    <td className="py-4 px-4 text-gray-600">{c.surveys}</td>
                    <td className="py-4 px-4 text-gray-600">{c.api}</td>
                    <td className="py-4 px-4 text-gray-600">{c.nps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">FAQ</h2>
          <div className="space-y-6">
            {[
              { q: 'Can I cancel anytime?', a: 'Yes. Cancel with one click. You keep access until the end of your billing period.' },
              { q: 'What happens when I hit the response limit?', a: 'Your survey stays live, but new responses won\'t be recorded until the next month or you upgrade.' },
              { q: 'Do you offer a free trial for paid plans?', a: 'The Free plan is your trial. It\'s free forever. Upgrade when you need more.' },
              { q: 'Is there a setup fee?', a: 'Never. What you see is what you pay.' },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-gray-200 pb-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
