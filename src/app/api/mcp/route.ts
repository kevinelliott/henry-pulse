import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

type MCPTool = 'list_surveys' | 'get_responses' | 'get_stats' | 'submit_response'

const TOOLS = [
  {
    name: 'list_surveys',
    description: 'List all NPS surveys',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_responses',
    description: 'Get responses for a specific survey',
    inputSchema: {
      type: 'object',
      properties: {
        survey_id: { type: 'string', description: 'Survey UUID' },
        limit: { type: 'number', description: 'Max results (default 50)' },
      },
      required: ['survey_id'],
    },
  },
  {
    name: 'get_stats',
    description: 'Get NPS statistics. Optionally filter by survey.',
    inputSchema: {
      type: 'object',
      properties: {
        survey_id: { type: 'string', description: 'Optional survey UUID to filter' },
      },
    },
  },
  {
    name: 'submit_response',
    description: 'Submit an NPS response to a survey',
    inputSchema: {
      type: 'object',
      properties: {
        survey_id: { type: 'string', description: 'Survey UUID' },
        score: { type: 'number', description: 'NPS score 0-10' },
        comment: { type: 'string', description: 'Optional comment' },
        email: { type: 'string', description: 'Optional respondent email' },
      },
      required: ['survey_id', 'score'],
    },
  },
]

export async function GET() {
  return NextResponse.json({
    name: 'henry-pulse',
    version: '1.0.0',
    description: 'Henry Pulse NPS Survey MCP Server',
    tools: TOOLS,
  })
}

export async function POST(req: NextRequest) {
  const supabase = createServiceClient()

  try {
    const body = await req.json()
    const { jsonrpc, method, id, params } = body

    if (jsonrpc !== '2.0') {
      return NextResponse.json({ error: 'Invalid JSON-RPC version' }, { status: 400 })
    }

    // Handle tools/list
    if (method === 'tools/list') {
      return NextResponse.json({
        jsonrpc: '2.0',
        id,
        result: { tools: TOOLS },
      })
    }

    // Handle tools/call
    if (method === 'tools/call') {
      const toolName = params?.name as MCPTool
      const args = params?.arguments || {}

      switch (toolName) {
        case 'list_surveys': {
          const { data, error } = await supabase
            .from('surveys')
            .select('id, title, slug, nps_question, is_active, created_at')
            .order('created_at', { ascending: false })

          if (error) throw error

          return NextResponse.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: JSON.stringify({ surveys: data }, null, 2) }],
            },
          })
        }

        case 'get_responses': {
          const { survey_id, limit = 50 } = args
          const { data, error, count } = await supabase
            .from('responses')
            .select('id, score, comment, respondent_email, created_at', { count: 'exact' })
            .eq('survey_id', survey_id)
            .order('created_at', { ascending: false })
            .limit(limit)

          if (error) throw error

          return NextResponse.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: JSON.stringify({ responses: data, total: count }, null, 2) }],
            },
          })
        }

        case 'get_stats': {
          const { survey_id } = args
          let query = supabase.from('responses').select('score')
          if (survey_id) query = query.eq('survey_id', survey_id)

          const { data, error } = await query
          if (error) throw error

          const scores = (data || []).map(r => r.score)
          const total = scores.length
          const promoters = scores.filter(s => s >= 9).length
          const passives = scores.filter(s => s >= 7 && s <= 8).length
          const detractors = scores.filter(s => s <= 6).length
          const nps = total === 0 ? 0 : Math.round(((promoters - detractors) / total) * 100)

          return NextResponse.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{
                type: 'text',
                text: JSON.stringify({ nps, total_responses: total, promoters, passives, detractors }, null, 2),
              }],
            },
          })
        }

        case 'submit_response': {
          const { survey_id, score, comment, email } = args

          if (score < 0 || score > 10) {
            throw new Error('Score must be between 0 and 10')
          }

          const { data: survey } = await supabase
            .from('surveys')
            .select('id, is_active')
            .eq('id', survey_id)
            .single()

          if (!survey?.is_active) {
            throw new Error('Survey not found or not active')
          }

          const { data, error } = await supabase
            .from('responses')
            .insert({ survey_id, score, comment: comment || null, respondent_email: email || null })
            .select()
            .single()

          if (error) throw error

          return NextResponse.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: JSON.stringify({ success: true, response: data }, null, 2) }],
            },
          })
        }

        default:
          return NextResponse.json({
            jsonrpc: '2.0',
            id,
            error: { code: -32601, message: `Unknown tool: ${toolName}` },
          })
      }
    }

    return NextResponse.json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Unknown method: ${method}` },
    })
  } catch (err) {
    return NextResponse.json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32603, message: err instanceof Error ? err.message : 'Internal error' },
    })
  }
}
