'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { getScoreBgColor, getScoreTextColor } from '@/lib/nps'

interface Survey {
  id: string
  title: string
  nps_question: string
  is_active: boolean
}

type Step = 'survey' | 'thanks' | 'error' | 'loading' | 'inactive'

export default function SurveyPage() {
  const params = useParams()
  const slug = params.slug as string

  const [survey, setSurvey] = useState<Survey | null>(null)
  const [step, setStep] = useState<Step>('loading')
  const [selectedScore, setSelectedScore] = useState<number | null>(null)
  const [comment, setComment] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function loadSurvey() {
      try {
        const res = await fetch(`/api/v1/surveys?slug=${slug}`)
        if (!res.ok) {
          setStep('error')
          return
        }
        const data = await res.json()
        if (!data.survey) {
          setStep('error')
          return
        }
        setSurvey(data.survey)
        setStep(data.survey.is_active ? 'survey' : 'inactive')
      } catch {
        setStep('error')
      }
    }
    loadSurvey()
  }, [slug])

  async function handleSubmit() {
    if (selectedScore === null || !survey) return
    setSubmitting(true)
    try {
      const res = await fetch(`/api/v1/surveys/${survey.id}/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: selectedScore, comment: comment || null, email: email || null }),
      })
      if (res.ok) {
        setStep('thanks')
      } else {
        alert('Failed to submit. Please try again.')
      }
    } catch {
      alert('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (step === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (step === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-sm border border-gray-100">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Survey not found</h1>
          <p className="text-gray-600">This survey link may be invalid or expired.</p>
        </div>
      </div>
    )
  }

  if (step === 'inactive') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-sm border border-gray-100">
          <div className="text-5xl mb-4">⏸️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Survey paused</h1>
          <p className="text-gray-600">This survey is not currently accepting responses.</p>
        </div>
      </div>
    )
  }

  if (step === 'thanks') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-sm border border-gray-100">
          <div className="text-6xl mb-4">
            {selectedScore !== null && selectedScore >= 9 ? '🎉' : selectedScore !== null && selectedScore >= 7 ? '😊' : '🙏'}
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Thank you!</h1>
          <p className="text-gray-600 mb-4">
            {selectedScore !== null && selectedScore >= 9
              ? 'We love hearing that! Your feedback means the world to us.'
              : selectedScore !== null && selectedScore >= 7
              ? 'Thanks for the feedback. We\'re always working to improve.'
              : 'We\'re sorry to hear that. Your feedback helps us get better.'}
          </p>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            selectedScore !== null && selectedScore >= 9 ? 'bg-green-100 text-green-700' :
            selectedScore !== null && selectedScore >= 7 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
          }`}>
            You rated: {selectedScore}/10
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400">Powered by <span className="font-medium">Henry Pulse</span></p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-white flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 px-8 py-6 text-white text-center">
          <h1 className="text-xl font-bold">{survey?.title}</h1>
        </div>

        <div className="p-8">
          {/* NPS question */}
          <h2 className="text-lg font-semibold text-gray-900 text-center mb-2">
            {survey?.nps_question}
          </h2>
          <div className="flex justify-between text-xs text-gray-500 mb-6 px-1">
            <span>Not at all likely</span>
            <span>Extremely likely</span>
          </div>

          {/* Score selector */}
          <div className="grid grid-cols-11 gap-1 mb-8">
            {Array.from({ length: 11 }, (_, i) => (
              <button
                key={i}
                onClick={() => setSelectedScore(i)}
                className={`
                  aspect-square flex items-center justify-center rounded-lg text-sm font-bold border-2 transition-all
                  ${selectedScore === i
                    ? `${getScoreBgColor(i)} ${getScoreTextColor(i)} border-current scale-110 shadow-md`
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                {i}
              </button>
            ))}
          </div>

          {/* Comment */}
          {selectedScore !== null && (
            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-300">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  What&apos;s the main reason for your score? <span className="text-gray-400">(optional)</span>
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  placeholder="Tell us more..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="you@example.com"
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit feedback'}
              </button>
            </div>
          )}

          {selectedScore === null && (
            <p className="text-center text-sm text-gray-500">Select a score above to continue</p>
          )}
        </div>

        <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">Powered by <span className="font-medium">Henry Pulse</span></p>
        </div>
      </div>
    </div>
  )
}
