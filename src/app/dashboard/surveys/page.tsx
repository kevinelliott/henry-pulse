'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Survey {
  id: string
  title: string
  slug: string
  is_active: boolean
  created_at: string
  _count?: { responses: number }
}

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<Survey[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/v1/surveys')
      .then(r => r.json())
      .then(data => {
        setSurveys(data.surveys || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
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
            <span className="text-gray-600 text-sm">Surveys</span>
          </div>
          <Link href="/dashboard/surveys/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
            + New Survey
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <div className="w-48 flex-shrink-0">
            <nav className="space-y-1">
              <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                <span>📊</span> Overview
              </Link>
              <Link href="/dashboard/surveys" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-50 text-indigo-700">
                <span>📝</span> Surveys
              </Link>
            </nav>
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Surveys</h1>

            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
              </div>
            ) : surveys.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <div className="text-5xl mb-4">📝</div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">No surveys yet</h2>
                <p className="text-gray-600 mb-6">Create your first survey to start collecting NPS feedback.</p>
                <Link href="/dashboard/surveys/new" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700">
                  Create first survey
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {surveys.map((survey) => (
                  <div key={survey.id} className="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${survey.is_active ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                      <div>
                        <div className="font-medium text-gray-900">{survey.title}</div>
                        <div className="text-sm text-gray-500">/s/{survey.slug}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${survey.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {survey.is_active ? 'Active' : 'Paused'}
                      </span>
                      <Link href={`/dashboard/surveys/${survey.id}/responses`} className="text-sm text-indigo-600 hover:underline">
                        Responses
                      </Link>
                      <Link href={`/dashboard/surveys/${survey.id}/share`} className="text-sm text-indigo-600 hover:underline">
                        Share
                      </Link>
                      <Link href={`/s/${survey.slug}`} target="_blank" className="text-sm text-gray-500 hover:underline">
                        Preview ↗
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
