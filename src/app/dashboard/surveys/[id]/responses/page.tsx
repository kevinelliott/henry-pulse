'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getNPSCategory, calculateNPS } from '@/lib/nps'

interface Response {
  id: string
  score: number
  comment: string | null
  respondent_email: string | null
  created_at: string
}

interface Survey {
  id: string
  title: string
  slug: string
}

export default function ResponsesPage() {
  const params = useParams()
  const id = params.id as string
  const [responses, setResponses] = useState<Response[]>([])
  const [survey, setSurvey] = useState<Survey | null>(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)
  const limit = 20

  useEffect(() => {
    async function load() {
      try {
        const [surveyRes, responsesRes] = await Promise.all([
          fetch(`/api/v1/surveys?id=${id}`),
          fetch(`/api/v1/surveys/${id}/responses?limit=${limit}&offset=${page * limit}`)
        ])
        if (surveyRes.ok) {
          const data = await surveyRes.json()
          setSurvey(data.survey)
        }
        if (responsesRes.ok) {
          const data = await responsesRes.json()
          setResponses(data.responses || [])
          setTotal(data.total || 0)
        }
      } catch {
        // ignore
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, page])

  const scores = responses.map(r => r.score)
  const nps = calculateNPS(scores)
  const npsColor = nps >= 50 ? 'text-green-600' : nps >= 0 ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900">Henry Pulse</span>
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/dashboard/surveys" className="text-gray-600 text-sm hover:text-gray-900">Surveys</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 text-sm font-medium">{survey?.title || 'Responses'}</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{survey?.title || 'Survey Responses'}</h1>
            <p className="text-gray-500 text-sm mt-1">{total} total responses</p>
          </div>
          <div className="flex gap-3">
            {survey && (
              <>
                <Link href={`/dashboard/surveys/${id}/share`} className="border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                  Share link
                </Link>
                <Link href={`/s/${survey.slug}`} target="_blank" className="border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                  View survey ↗
                </Link>
              </>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <>
            {/* NPS mini stat */}
            {scores.length > 0 && (
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                  <div className={`text-4xl font-bold ${npsColor}`}>{nps >= 0 ? '+' : ''}{nps}</div>
                  <div className="text-sm text-gray-500 mt-1">NPS (this page)</div>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                  <div className="text-3xl font-bold text-green-600">{scores.filter(s => s >= 9).length}</div>
                  <div className="text-sm text-gray-500 mt-1">Promoters</div>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                  <div className="text-3xl font-bold text-yellow-600">{scores.filter(s => s >= 7 && s <= 8).length}</div>
                  <div className="text-sm text-gray-500 mt-1">Passives</div>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                  <div className="text-3xl font-bold text-red-600">{scores.filter(s => s <= 6).length}</div>
                  <div className="text-sm text-gray-500 mt-1">Detractors</div>
                </div>
              </div>
            )}

            {/* Responses table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {responses.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="text-4xl mb-3">📬</div>
                  <p className="text-gray-500">No responses yet. Share your survey to start collecting feedback.</p>
                </div>
              ) : (
                <>
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Score</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Type</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Comment</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Email</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wide">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {responses.map((r) => {
                        const cat = getNPSCategory(r.score)
                        const scoreColor = r.score >= 9 ? 'bg-green-100 text-green-700' : r.score >= 7 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        const catColor = cat === 'promoter' ? 'text-green-700 bg-green-50' : cat === 'passive' ? 'text-yellow-700 bg-yellow-50' : 'text-red-700 bg-red-50'
                        return (
                          <tr key={r.id} className="hover:bg-gray-50/50">
                            <td className="py-3 px-4">
                              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${scoreColor}`}>
                                {r.score}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${catColor}`}>
                                {cat}
                              </span>
                            </td>
                            <td className="py-3 px-4 max-w-xs">
                              <span className="text-sm text-gray-700 line-clamp-2">{r.comment || <span className="text-gray-400 italic">—</span>}</span>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-500">{r.respondent_email || '—'}</td>
                            <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">
                              {new Date(r.created_at).toLocaleDateString()}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>

                  {/* Pagination */}
                  {total > limit && (
                    <div className="flex items-center justify-between p-4 border-t border-gray-100">
                      <span className="text-sm text-gray-500">Showing {page * limit + 1}–{Math.min((page + 1) * limit, total)} of {total}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setPage(p => Math.max(0, p - 1))}
                          disabled={page === 0}
                          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                          ← Prev
                        </button>
                        <button
                          onClick={() => setPage(p => p + 1)}
                          disabled={(page + 1) * limit >= total}
                          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
