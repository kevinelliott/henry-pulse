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

  const [surveysResult, responsesResult, profilesResult] = await Promise.all([
    supabase.from('surveys').select('id', { count: 'exact', head: true }),
    supabase.from('responses').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
  ])

  return NextResponse.json({
    overview: {
      total_surveys: surveysResult.count || 0,
      total_responses: responsesResult.count || 0,
      total_users: profilesResult.count || 0,
    },
    status: 'healthy',
    timestamp: new Date().toISOString(),
  })
}
