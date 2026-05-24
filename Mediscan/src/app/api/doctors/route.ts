import { NextResponse } from 'next/server'
import { doctors } from '@/lib/database'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const specialty = searchParams.get('specialty')
  const search = searchParams.get('search')
  const available = searchParams.get('available')

  let filtered = [...doctors]

  if (specialty && specialty !== 'all') {
    filtered = filtered.filter(d => d.specialty.toLowerCase() === specialty.toLowerCase())
  }
  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(d =>
      d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q) || d.hospital.toLowerCase().includes(q)
    )
  }
  if (available === 'true') {
    filtered = filtered.filter(d => d.available)
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    specialties: Array.from(new Set(doctors.map(d => d.specialty))).sort()
  })
}
