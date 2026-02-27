'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import QRCode from 'qrcode'

interface Survey {
  id: string
  title: string
  slug: string
  is_active: boolean
}

export default function SharePage() {
  const params = useParams()
  const id = params.id as string
  const [survey, setSurvey] = useState<Survey | null>(null)
  const [copied, setCopied] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://henry-pulse.vercel.app'

  useEffect(() => {
    fetch(`/api/v1/surveys?id=${id}`)
      .then(r => r.json())
      .then(data => {
        if (data.survey) {
          setSurvey(data.survey)
        }
      })
  }, [id])

  useEffect(() => {
    if (!survey) return
    const url = `${appUrl}/s/${survey.slug}`
    QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: { dark: '#1e1b4b', light: '#ffffff' }
    }).then(setQrDataUrl)
  }, [survey, appUrl])

  function copyLink() {
    if (!survey) return
    const url = `${appUrl}/s/${survey.slug}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function downloadQR() {
    if (!qrDataUrl || !survey) return
    const a = document.createElement('a')
    a.href = qrDataUrl
    a.download = `${survey.slug}-qr.png`
    a.click()
  }

  if (!survey) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  const surveyUrl = `${appUrl}/s/${survey.slug}`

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
          <span className="text-gray-900 text-sm font-medium">Share</span>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Share your survey</h1>
          <p className="text-gray-600">{survey.title}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Link sharing */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4">📎 Copy link</h2>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
              <span className="text-sm text-indigo-600 flex-1 truncate font-mono">{surveyUrl}</span>
            </div>
            <button
              onClick={copyLink}
              className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                copied ? 'bg-green-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {copied ? '✓ Copied!' : 'Copy link'}
            </button>

            {/* Usage tips */}
            <div className="mt-6 space-y-2">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">How to share</div>
              {[
                'Text it to customers after their appointment',
                'Include in email follow-ups',
                'Add to your email signature',
                'Post on your social media',
              ].map((tip) => (
                <div key={tip} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-indigo-400 mt-0.5">→</span>
                  {tip}
                </div>
              ))}
            </div>
          </div>

          {/* QR code */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4">📱 QR Code</h2>
            <div className="flex justify-center mb-4">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="Survey QR Code" className="w-48 h-48 rounded-lg" />
              ) : (
                <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="animate-spin w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
                </div>
              )}
            </div>
            <button
              onClick={downloadQR}
              disabled={!qrDataUrl}
              className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Download QR code
            </button>

            <div className="mt-6 space-y-2">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Where to display it</div>
              {[
                'Print on receipts and invoices',
                'Display at your checkout counter',
                'Add to waiting area signage',
                'Include in thank-you cards',
              ].map((tip) => (
                <div key={tip} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-indigo-400 mt-0.5">→</span>
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Survey link preview */}
        <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-900 mb-1">Preview your survey</div>
            <div className="text-sm text-gray-600">See exactly what your customers will see</div>
          </div>
          <Link href={`/s/${survey.slug}`} target="_blank" className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 whitespace-nowrap">
            Open survey ↗
          </Link>
        </div>

        <div className="mt-4 flex gap-4">
          <Link href={`/dashboard/surveys/${id}/responses`} className="flex-1 text-center py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
            View responses
          </Link>
          <Link href="/dashboard/surveys" className="flex-1 text-center py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
            Back to surveys
          </Link>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
