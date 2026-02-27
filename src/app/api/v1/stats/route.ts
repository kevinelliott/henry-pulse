import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const supabase = createServiceClient()
  const { searchParams } = new URL(req.url)
  const surveyId = searchParams.get('survey_id')

  let query = supabase
    .from('responses')
    .select('score')

  if (surveyId) {
    query = query.eq('survey_id', surveyId)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const scores = (data || []).map(r => r.score)
  const total = scores.length

  if (total === 0) {
    return NextResponse.json({
      nps: 0,
      total_responses: 0,
      promoters: 0,
      passives: 0,
      detractors: 0,
      promoter_pct: 0,
      passive_pct: 0,
      detractor_pct: 0,
    })
  }

  const promoters = scores.filter(s => s >= 9).length
  const passives = scores.filter(s => s >= 7 && s <= 8).length
  const detractors = scores.filter(s => s <= 6).length
  const nps = Math.round(((promoters - detractors) / total) * 100)

  return NextResponse.json({
    nps,
    total_responses: total,
    promoters,
    passives,
    detractors,
    promoter_pct: parseFloat(((promoters / total) * 100).toFixed(1)),
    passive_pct: parseFloat(((passives / total) * 100).toFixed(1)),
    detractor_pct: parseFloat(((detractors / total) * 100).toFixed(1)),
  })
}
