import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Everything you need to measure loyalty</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Built specifically for small businesses. Simple enough to use, powerful enough to matter.</p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Large feature */}
          <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-8 text-white">
            <div className="text-5xl mb-4">📊</div>
            <h2 className="text-2xl font-bold mb-3">Real-time NPS Dashboard</h2>
            <p className="text-indigo-200 mb-4">Watch your Net Promoter Score update as responses come in. See your promoter/passive/detractor breakdown, response trends over time, and recent comments — all on one screen.</p>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">+67</div>
                <div className="text-xs text-indigo-200">NPS Score</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">248</div>
                <div className="text-xs text-indigo-200">Responses</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold">↑12</div>
                <div className="text-xs text-indigo-200">This month</div>
              </div>
            </div>
          </div>

          {/* QR codes */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="text-4xl mb-4">📱</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">QR Codes Included</h2>
            <p className="text-gray-600 text-sm">Every survey gets an auto-generated QR code. Print it on receipts, post it at your counter, or include it in follow-up emails.</p>
          </div>

          {/* Shareable links */}
          <div className="bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
            <div className="text-4xl mb-4">🔗</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">One-tap Sharing</h2>
            <p className="text-gray-600 text-sm">Short, memorable URLs like <code className="bg-indigo-100 px-1 rounded text-indigo-700">henry-pulse.vercel.app/s/joes-barbershop</code>. Send via SMS or email after each appointment.</p>
          </div>

          {/* Mobile-first survey */}
          <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
            <div className="text-4xl mb-4">📲</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Mobile-first Surveys</h2>
            <p className="text-gray-600 text-sm">Big tap targets, fast loading, no account required for respondents. Works on every phone. Responses in under 30 seconds.</p>
          </div>

          {/* API access */}
          <div className="bg-gray-900 rounded-2xl p-8 text-white md:col-span-1">
            <div className="text-4xl mb-4">🔌</div>
            <h2 className="text-xl font-bold mb-3">REST API</h2>
            <p className="text-gray-400 text-sm mb-4">Full programmatic access on the Growth plan. List surveys, fetch responses, get stats, and submit responses via API.</p>
            <code className="text-xs text-green-400 block">GET /api/v1/stats<br/>→ {`{ nps: 67, total: 248 }`}</code>
          </div>

          {/* MCP */}
          <div className="bg-purple-50 rounded-2xl p-8 border border-purple-100">
            <div className="text-4xl mb-4">🤖</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">MCP / AI Integration</h2>
            <p className="text-gray-600 text-sm">Connect Henry Pulse to Claude or any AI via the Model Context Protocol. Ask your AI &quot;What&apos;s my NPS this month?&quot; and get a real answer.</p>
          </div>

          {/* Comments */}
          <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-100">
            <div className="text-4xl mb-4">💬</div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Optional Comments</h2>
            <p className="text-gray-600 text-sm">After rating, customers can leave a free-text comment explaining why. These qualitative insights are often more valuable than the number alone.</p>
          </div>

          {/* Large feature 2 */}
          <div className="md:col-span-2 bg-white rounded-2xl p-8 border border-gray-200">
            <div className="text-4xl mb-4">🆚</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Designed specifically for small business</h2>
            <p className="text-gray-600 mb-6">Enterprise NPS tools like Delighted ($224/mo), Medallia ($100k+/yr), or Qualtrics are built for Fortune 500 companies. Henry Pulse is built for barbershops, plumbers, yoga studios, dog groomers, and dentists.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Zero IT setup', '30-second start', 'No contract', 'Cancel anytime'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span> {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/dashboard" className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors">
            Get started free →
          </Link>
          <p className="text-gray-500 text-sm mt-3">No credit card. Free forever on the free plan.</p>
        </div>
      </div>
    </div>
  )
}
