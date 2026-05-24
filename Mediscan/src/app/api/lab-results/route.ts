import { NextResponse } from 'next/server'
import { labResults } from '@/lib/database'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')

  let filtered = [...labResults]
  if (category && category !== 'all') {
    filtered = filtered.filter(l => l.category.toLowerCase() === category.toLowerCase())
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    categories: Array.from(new Set(labResults.map(l => l.category))).sort()
  })
}
