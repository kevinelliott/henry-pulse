import Navbar from '@/components/Navbar'

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">API Documentation</h1>
        <p className="text-gray-600 mb-12">Henry Pulse provides a REST API and MCP endpoint. API access requires the Growth plan ($29/mo).</p>

        {/* Auth */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Authentication</h2>
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 mb-4">
            <p className="text-gray-700 mb-3">Include your API key in the Authorization header:</p>
            <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-sm overflow-x-auto">
{`Authorization: Bearer YOUR_API_KEY`}
            </pre>
          </div>
          <p className="text-sm text-gray-500">Get your API key from your dashboard settings.</p>
        </section>

        {/* Base URL */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Base URL</h2>
          <div className="bg-gray-900 text-green-400 rounded-lg p-4 text-sm font-mono">
            https://henry-pulse.vercel.app/api/v1
          </div>
        </section>

        {/* Endpoints */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Endpoints</h2>

          {/* List surveys */}
          <div className="mb-8 border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-200">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">GET</span>
              <code className="text-gray-900 font-mono text-sm">/api/v1/surveys</code>
              <span className="text-gray-500 text-sm ml-auto">List all surveys</span>
            </div>
            <div className="p-6">
              <p className="text-gray-700 text-sm mb-4">Returns all surveys for the authenticated user.</p>
              <div className="mb-4">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Response</div>
                <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto">
{`{
  "surveys": [
    {
      "id": "uuid",
      "title": "Post-Visit Survey",
      "slug": "joes-barbershop",
      "nps_question": "How likely are you to recommend us?",
      "is_active": true,
      "created_at": "2026-01-01T00:00:00Z"
    }
  ]
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Create survey */}
          <div className="mb-8 border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-200">
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">POST</span>
              <code className="text-gray-900 font-mono text-sm">/api/v1/surveys</code>
              <span className="text-gray-500 text-sm ml-auto">Create a survey</span>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Request body</div>
                <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto">
{`{
  "title": "Post-Visit Survey",
  "slug": "joes-barbershop",
  "nps_question": "How likely are you to recommend us?"
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Get responses */}
          <div className="mb-8 border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-200">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">GET</span>
              <code className="text-gray-900 font-mono text-sm">/api/v1/surveys/:id/responses</code>
              <span className="text-gray-500 text-sm ml-auto">List responses</span>
            </div>
            <div className="p-6">
              <p className="text-gray-700 text-sm mb-4">Returns all responses for a survey. Supports <code>?limit=50&offset=0</code> pagination.</p>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Response</div>
                <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto">
{`{
  "responses": [
    {
      "id": "uuid",
      "score": 9,
      "comment": "Great service!",
      "created_at": "2026-01-15T10:30:00Z"
    }
  ],
  "total": 248
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Submit response (public) */}
          <div className="mb-8 border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-200">
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">POST</span>
              <code className="text-gray-900 font-mono text-sm">/api/v1/surveys/:id/responses</code>
              <span className="text-gray-500 text-sm ml-auto">Submit response (public)</span>
            </div>
            <div className="p-6">
              <p className="text-gray-700 text-sm mb-4">No authentication required. Used by the public survey page.</p>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Request body</div>
                <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto">
{`{
  "score": 9,
  "comment": "Great service, will definitely come back!",
  "email": "customer@example.com"
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-8 border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 bg-gray-50 border-b border-gray-200">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">GET</span>
              <code className="text-gray-900 font-mono text-sm">/api/v1/stats</code>
              <span className="text-gray-500 text-sm ml-auto">Get NPS stats</span>
            </div>
            <div className="p-6">
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Response</div>
                <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto">
{`{
  "nps": 67,
  "total_responses": 248,
  "promoters": 183,
  "passives": 47,
  "detractors": 18,
  "promoter_pct": 73.8,
  "passive_pct": 19.0,
  "detractor_pct": 7.2
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* MCP */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">MCP Integration</h2>
          <p className="text-gray-700 mb-4">Henry Pulse exposes a JSON-RPC endpoint compatible with the Model Context Protocol (MCP). Connect it to Claude, GPT, or any MCP-compatible AI.</p>
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 mb-4">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">MCP endpoint</div>
            <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-sm">
              POST /api/mcp
            </pre>
          </div>
          <div className="mb-4">
            <div className="text-sm font-bold text-gray-900 mb-2">Available tools:</div>
            <ul className="space-y-2">
              {['list_surveys', 'get_responses', 'get_stats', 'submit_response'].map((tool) => (
                <li key={tool} className="flex items-center gap-2 text-sm text-gray-700">
                  <code className="bg-gray-100 px-2 py-1 rounded text-purple-700">{tool}</code>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Example MCP call</div>
            <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-xs overflow-x-auto">
{`POST /api/mcp
{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "id": 1,
  "params": {
    "name": "get_stats",
    "arguments": {}
  }
}`}
            </pre>
          </div>
        </section>

        {/* Rate limits */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Rate limits</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-500">Plan</th>
                  <th className="text-left py-3 px-4 text-gray-500">Rate limit</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">Free</td>
                  <td className="py-3 px-4 text-gray-600">60 req/min</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-900">Starter</td>
                  <td className="py-3 px-4 text-gray-600">300 req/min</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-900">Growth</td>
                  <td className="py-3 px-4 text-gray-600">1,000 req/min</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
