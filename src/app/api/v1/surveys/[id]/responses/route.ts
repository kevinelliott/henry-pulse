import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params
  const supabase = createServiceClient()
  const { searchParams } = new URL(req.url)
  const limit = parseInt(searchParams.get('limit') || '50')
  const offset = parseInt(searchParams.get('offset') || '0')

  // Handle special case for "all"
  if (id === 'all') {
    const { data, error, count } = await supabase
      .from('responses')
      .select('id, score, comment, respondent_email, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ responses: data || [], total: count || 0 })
  }

  const { data, error, count } = await supabase
    .from('responses')
    .select('id, score, comment, respondent_email, created_at', { count: 'exact' })
    .eq('survey_id', id)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ responses: data || [], total: count || 0 })
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params
  const supabase = createServiceClient()

  try {
    const body = await req.json()
    const { score, comment, email } = body

    if (score === undefined || score === null) {
      return NextResponse.json({ error: 'Score is required' }, { status: 400 })
    }

    const scoreNum = parseInt(score)
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 10) {
      return NextResponse.json({ error: 'Score must be between 0 and 10' }, { status: 400 })
    }

    // Verify survey exists and is active
    const { data: survey, error: surveyError } = await supabase
      .from('surveys')
      .select('id, is_active')
      .eq('id', id)
      .single()

    if (surveyError || !survey) {
      return NextResponse.json({ error: 'Survey not found' }, { status: 404 })
    }

    if (!survey.is_active) {
      return NextResponse.json({ error: 'Survey is not active' }, { status: 403 })
    }

    // Get IP address
    const forwarded = req.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0].trim() : null

    const { data, error } = await supabase
      .from('responses')
      .insert({
        survey_id: id,
        score: scoreNum,
        comment: comment || null,
        respondent_email: email || null,
        ip_address: ip,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ response: data }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
