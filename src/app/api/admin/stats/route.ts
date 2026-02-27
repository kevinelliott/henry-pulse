import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

function checkAdminKey(req: NextRequest): boolean {
  const key = req.headers.get('x-admin-key')
  return key === process.env.ADMIN_API_KEY
}

export async function GET(req: NextRequest) {
  if (!checkAdminKey(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createServiceClient()

  const { data: responses, error } = await supabase
    .from('responses')
    .select('score, created_at')

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const scores = (responses || []).map(r => r.score)
  const total = scores.length
  const promoters = scores.filter(s => s >= 9).length
  const passives = scores.filter(s => s >= 7 && s <= 8).length
  const detractors = scores.filter(s => s <= 6).length
  const nps = total === 0 ? 0 : Math.round(((promoters - detractors) / total) * 100)

  // Group by day (last 30 days)
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const byDay: Record<string, number> = {}
  ;(responses || []).forEach(r => {
    const date = r.created_at.split('T')[0]
    byDay[date] = (byDay[date] || 0) + 1
  })

  return NextResponse.json({
    global_nps: nps,
    total_responses: total,
    promoters,
    passives,
    detractors,
    responses_by_day: byDay,
    period: 'all-time',
  })
}
