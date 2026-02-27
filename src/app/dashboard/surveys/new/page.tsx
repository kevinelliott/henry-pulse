'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { slugify } from '@/lib/nps'

export default function NewSurveyPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [question, setQuestion] = useState('How likely are you to recommend us?')
  const [slugManual, setSlugManual] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function handleTitleChange(val: string) {
    setTitle(val)
    if (!slugManual) {
      setSlug(slugify(val))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !slug.trim()) {
      setError('Title and slug are required')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/v1/surveys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, slug, nps_question: question }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Failed to create survey')
        return
      }
      router.push(`/dashboard/surveys/${data.survey.id}/share`)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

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
          <span className="text-gray-600 text-sm">New</span>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Create new survey</h1>

        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Survey title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Post-Visit Feedback — Joe's Barbershop"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Survey URL slug *
              </label>
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500">
                <span className="bg-gray-50 px-3 py-3 text-sm text-gray-500 border-r border-gray-200 whitespace-nowrap">
                  henry-pulse.vercel.app/s/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => { setSlug(e.target.value); setSlugManual(true) }}
                  className="flex-1 px-3 py-3 text-sm focus:outline-none"
                  placeholder="joes-barbershop"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Letters, numbers, and hyphens only</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                NPS question
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="How likely are you to recommend us?"
              />
              <p className="text-xs text-gray-500 mt-1">Shown to respondents on the survey</p>
            </div>

            {/* Preview */}
            {(title || slug) && (
              <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide mb-2">Preview</div>
                <div className="text-sm text-gray-700">
                  <strong>{title || 'Your Survey'}</strong><br />
                  <span className="text-indigo-600">henry-pulse.vercel.app/s/{slug || 'your-slug'}</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Creating...' : 'Create survey'}
              </button>
              <Link href="/dashboard/surveys" className="px-6 py-3 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 text-center">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
