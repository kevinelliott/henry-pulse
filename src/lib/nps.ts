export type NPSCategory = 'promoter' | 'passive' | 'detractor'

export function getNPSCategory(score: number): NPSCategory {
  if (score >= 9) return 'promoter'
  if (score >= 7) return 'passive'
  return 'detractor'
}

export function calculateNPS(scores: number[]): number {
  if (scores.length === 0) return 0
  const promoters = scores.filter(s => s >= 9).length
  const detractors = scores.filter(s => s <= 6).length
  const total = scores.length
  return Math.round(((promoters - detractors) / total) * 100)
}

export function getNPSColor(score: number): string {
  if (score >= 50) return 'text-green-600'
  if (score >= 0) return 'text-yellow-600'
  return 'text-red-600'
}

export function getNPSBgColor(score: number): string {
  if (score >= 50) return 'bg-green-50 border-green-200'
  if (score >= 0) return 'bg-yellow-50 border-yellow-200'
  return 'bg-red-50 border-red-200'
}

export function getScoreColor(score: number): string {
  if (score >= 9) return 'bg-green-500'
  if (score >= 7) return 'bg-yellow-500'
  return 'bg-red-500'
}

export function getScoreTextColor(score: number): string {
  if (score >= 9) return 'text-green-700'
  if (score >= 7) return 'text-yellow-700'
  return 'text-red-700'
}

export function getScoreBgColor(score: number): string {
  if (score >= 9) return 'bg-green-100 hover:bg-green-200 border-green-300'
  if (score >= 7) return 'bg-yellow-100 hover:bg-yellow-200 border-yellow-300'
  return 'bg-red-100 hover:bg-red-200 border-red-300'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50)
}
