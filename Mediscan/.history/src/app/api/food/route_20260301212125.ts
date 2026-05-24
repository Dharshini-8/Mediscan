import { NextResponse } from 'next/server'
import { foodDatabase } from '@/lib/database'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search')
  const category = searchParams.get('category')

  let filtered = [...foodDatabase]

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(f => f.name.toLowerCase().includes(q))
  }
  if (category && category !== 'all') {
    filtered = filtered.filter(f => f.category.toLowerCase() === category.toLowerCase())
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    categories: Array.from(new Set(foodDatabase.map(f => f.category))).sort()
  })
}
