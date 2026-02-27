import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
          <span className="text-indigo-700 text-sm font-medium">Free alternative to Delighted ($224/mo)</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Know if customers<br />
          <span className="text-indigo-600">love your business</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Send a shareable link after each visit. Customers rate 0–10 and leave a comment.
          You see your Net Promoter Score in real time. Takes 30 seconds to set up.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/dashboard" className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors">
            Start free — no credit card
          </Link>
          <Link href="/s/demo" className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-colors">
            See demo survey →
          </Link>
        </div>
        <p className="text-sm text-gray-500 mt-4">Free plan: 1 survey, 100 responses/month</p>
      </section>

      {/* NPS Explanation */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create your survey', desc: 'Set up in 30 seconds. Get a shareable link and QR code instantly.', icon: '📝' },
              { step: '02', title: 'Send after each visit', desc: 'Text or email the link. Post the QR code at your counter. Share on receipts.', icon: '📲' },
              { step: '03', title: 'Watch your NPS grow', desc: 'See your score update live. Identify promoters, passives, and detractors.', icon: '📈' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-2">Step {item.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NPS Score Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Your NPS at a glance</h2>
              <p className="text-gray-600 mb-6">The Net Promoter Score is the world&apos;s leading customer loyalty metric. Companies like Apple (72), Tesla (96), and Netflix (68) track it obsessively.</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700"><strong>Promoters</strong> (9–10) — Love you. Will refer others.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-700"><strong>Passives</strong> (7–8) — Satisfied but not enthusiastic.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-700"><strong>Detractors</strong> (0–6) — Unhappy. Could hurt your reputation.</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-8 border border-indigo-100">
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-2">Your NPS Score</div>
                <div className="text-8xl font-bold text-indigo-600 mb-4">+67</div>
                <div className="text-sm text-green-600 font-medium mb-6">↑ 12 pts this month</div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-green-700">74%</div>
                    <div className="text-xs text-gray-500">Promoters</div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-yellow-700">19%</div>
                    <div className="text-xs text-gray-500">Passives</div>
                  </div>
                  <div className="bg-red-50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-red-700">7%</div>
                    <div className="text-xs text-gray-500">Detractors</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Everything you need</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🔗', title: 'Shareable links', desc: 'One link per survey. Send via SMS, email, or print.' },
              { icon: '📱', title: 'QR codes', desc: 'Auto-generated QR codes. Perfect for receipts and counters.' },
              { icon: '📊', title: 'Live dashboard', desc: 'Real-time NPS score with trend charts and response breakdown.' },
              { icon: '💬', title: 'Comments', desc: 'Optional text comments give context to the score.' },
              { icon: '🔌', title: 'REST API', desc: 'Full API access for Growth plan. Integrate with your systems.' },
              { icon: '🤖', title: 'MCP integration', desc: 'Claude/AI can read your NPS data via Model Context Protocol.' },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/features" className="text-indigo-600 font-medium hover:underline">See all features →</Link>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple pricing</h2>
          <p className="text-gray-600 mb-8">Delighted charges $224/mo. We start free.</p>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { name: 'Free', price: '$0', desc: '1 survey · 100 responses/mo', highlight: false },
              { name: 'Starter', price: '$9', desc: '5 surveys · 1,000 responses/mo', highlight: true },
              { name: 'Growth', price: '$29', desc: 'Unlimited everything + API', highlight: false },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-6 border ${plan.highlight ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white'}`}>
                <div className="font-bold text-gray-900 text-lg mb-1">{plan.name}</div>
                <div className={`text-4xl font-bold mb-2 ${plan.highlight ? 'text-indigo-600' : 'text-gray-900'}`}>{plan.price}<span className="text-base font-normal text-gray-500">/mo</span></div>
                <div className="text-sm text-gray-600">{plan.desc}</div>
              </div>
            ))}
          </div>
          <Link href="/pricing" className="inline-block mt-8 text-indigo-600 font-medium hover:underline">View full pricing →</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Start measuring customer loyalty today</h2>
          <p className="text-indigo-200 mb-8">Free forever. No credit card required.</p>
          <Link href="/dashboard" className="bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-50 transition-colors">
            Create your first survey →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="font-bold text-white mb-3">Henry Pulse</div>
              <p className="text-sm">NPS surveys for small business. Know what customers think.</p>
            </div>
            <div>
              <div className="font-bold text-white mb-3">Product</div>
              <div className="space-y-2 text-sm">
                <div><Link href="/features" className="hover:text-white">Features</Link></div>
                <div><Link href="/pricing" className="hover:text-white">Pricing</Link></div>
                <div><Link href="/docs" className="hover:text-white">Docs</Link></div>
              </div>
            </div>
            <div>
              <div className="font-bold text-white mb-3">Compare</div>
              <div className="space-y-2 text-sm">
                <div><span>vs Delighted ($224/mo)</span></div>
                <div><span>vs SurveyMonkey</span></div>
                <div><span>vs Typeform</span></div>
              </div>
            </div>
            <div>
              <div className="font-bold text-white mb-3">Legal</div>
              <div className="space-y-2 text-sm">
                <div><Link href="#" className="hover:text-white">Privacy</Link></div>
                <div><Link href="#" className="hover:text-white">Terms</Link></div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-center">
            © 2026 Henry Pulse. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
