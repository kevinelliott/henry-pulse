'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

interface Stats {
  nps: number
  total_responses: number
  promoters: number
  passives: number
  detractors: number
  promoter_pct: number
  passive_pct: number
  detractor_pct: number
}

interface RecentResponse {
  id: string
  score: number
  comment: string | null
  created_at: string
}

function ScoreBar({ label, count, pct, color }: { label: string; count: number; pct: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-24 text-sm text-gray-600 text-right">{label}</div>
      <div className="flex-1 bg-gray-100 rounded-full h-3">
        <div className={`h-3 rounded-full ${color}`} style={{ width: `${pct}%` }}></div>
      </div>
      <div className="w-16 text-sm text-gray-700 font-medium">{count} <span className="text-gray-400 text-xs">({pct.toFixed(0)}%)</span></div>
    </div>
  )
}

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 9 ? 'bg-green-100 text-green-700' : score >= 7 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${color}`}>
      {score}
    </span>
  )
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recent, setRecent] = useState<RecentResponse[]>([])
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    try {
      const [statsRes, recentRes] = await Promise.all([
        fetch('/api/v1/stats'),
        fetch('/api/v1/surveys/all/responses?limit=5'),
      ])
      if (statsRes.ok) {
        const data = await statsRes.json()
        setStats(data)
      }
      if (recentRes.ok) {
        const data = await recentRes.json()
        setRecent(data.responses || [])
      }
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const npsColor = !stats ? 'text-gray-400' : stats.nps >= 50 ? 'text-green-600' : stats.nps >= 0 ? 'text-yellow-600' : 'text-red-600'

  // Demo data for UI
  const demoStats: Stats = {
    nps: 67,
    total_responses: 248,
    promoters: 183,
    passives: 47,
    detractors: 18,
    promoter_pct: 73.8,
    passive_pct: 19.0,
    detractor_pct: 7.2,
  }
  const displayStats = stats || (loading ? null : demoStats)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-gray-900">Henry Pulse</span>
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-gray-600 text-sm">Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/surveys/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
              + New Survey
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Sidebar + main */}
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-48 flex-shrink-0">
            <nav className="space-y-1">
              {[
                { href: '/dashboard', label: 'Overview', icon: '📊' },
                { href: '/dashboard/surveys', label: 'Surveys', icon: '📝' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Overview</h1>

            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
              </div>
            ) : (
              <>
                {/* NPS Score - hero card */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Net Promoter Score</div>
                      <div className={`text-8xl font-bold ${npsColor}`}>
                        {displayStats ? (displayStats.nps >= 0 ? '+' : '') + displayStats.nps : '--'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">Total responses</div>
                      <div className="text-4xl font-bold text-gray-900">{displayStats?.total_responses ?? '--'}</div>
                    </div>
                  </div>

                  {/* Score bars */}
                  {displayStats && (
                    <div className="space-y-3">
                      <ScoreBar label="Promoters" count={displayStats.promoters} pct={displayStats.promoter_pct} color="bg-green-500" />
                      <ScoreBar label="Passives" count={displayStats.passives} pct={displayStats.passive_pct} color="bg-yellow-400" />
                      <ScoreBar label="Detractors" count={displayStats.detractors} pct={displayStats.detractor_pct} color="bg-red-500" />
                    </div>
                  )}
                </div>

                {/* Quick stats */}
                {displayStats && (
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                      <div className="text-3xl font-bold text-green-600">{displayStats.promoter_pct.toFixed(0)}%</div>
                      <div className="text-sm text-gray-500 mt-1">Promoters</div>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                      <div className="text-3xl font-bold text-yellow-600">{displayStats.passive_pct.toFixed(0)}%</div>
                      <div className="text-sm text-gray-500 mt-1">Passives</div>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                      <div className="text-3xl font-bold text-red-600">{displayStats.detractor_pct.toFixed(0)}%</div>
                      <div className="text-sm text-gray-500 mt-1">Detractors</div>
                    </div>
                  </div>
                )}

                {/* Recent responses */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="font-bold text-gray-900">Recent responses</h2>
                    <Link href="/dashboard/surveys" className="text-sm text-indigo-600 hover:underline">View all →</Link>
                  </div>
                  {recent.length === 0 ? (
                    <div className="p-12 text-center">
                      <div className="text-4xl mb-3">📬</div>
                      <p className="text-gray-500">No responses yet. <Link href="/dashboard/surveys/new" className="text-indigo-600 hover:underline">Create a survey</Link> to get started.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {recent.map((r) => (
                        <div key={r.id} className="flex items-start gap-4 p-4">
                          <ScoreBadge score={r.score} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-700 truncate">{r.comment || <span className="text-gray-400 italic">No comment</span>}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{new Date(r.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
