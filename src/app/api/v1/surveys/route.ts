import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const supabase = createServiceClient()
  const { searchParams } = new URL(req.url)
  const slug = searchParams.get('slug')
  const id = searchParams.get('id')

  // Public: get by slug
  if (slug) {
    const { data, error } = await supabase
      .from('surveys')
      .select('id, title, slug, nps_question, is_active')
      .eq('slug', slug)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: 'Survey not found' }, { status: 404 })
    }
    return NextResponse.json({ survey: data })
  }

  // Get by id
  if (id) {
    const { data, error } = await supabase
      .from('surveys')
      .select('id, title, slug, nps_question, is_active, created_at')
      .eq('id', id)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: 'Survey not found' }, { status: 404 })
    }
    return NextResponse.json({ survey: data })
  }

  // Auth: list user's surveys
  // For demo: return all surveys (in production would auth)
  const { data, error } = await supabase
    .from('surveys')
    .select('id, title, slug, nps_question, is_active, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ surveys: data || [] })
}

export async function POST(req: NextRequest) {
  const supabase = createServiceClient()

  try {
    const body = await req.json()
    const { title, slug, nps_question } = body

    if (!title || !slug) {
      return NextResponse.json({ error: 'Title and slug are required' }, { status: 400 })
    }

    // Validate slug format
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json({ error: 'Slug must contain only lowercase letters, numbers, and hyphens' }, { status: 400 })
    }

    // For demo: use a placeholder user_id
    // In production this would come from auth
    const user_id = '00000000-0000-0000-0000-000000000001'

    const { data, error } = await supabase
      .from('surveys')
      .insert({
        user_id,
        title,
        slug,
        nps_question: nps_question || 'How likely are you to recommend us?',
      })
      .select()
      .single()

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: 'A survey with that slug already exists' }, { status: 409 })
      }
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ survey: data }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
