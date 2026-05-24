import { NextResponse } from 'next/server'
import { medications } from '@/lib/database'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const active = searchParams.get('active')

  let filtered = [...medications]
  if (active === 'true') {
    filtered = filtered.filter(m => m.active)
  } else if (active === 'false') {
    filtered = filtered.filter(m => !m.active)
  }

  return NextResponse.json({ success: true, data: filtered, total: filtered.length })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newMed = {
    id: `med-${String(medications.length + 1).padStart(3, '0')}`,
    patientId: 'pat-001',
    active: true,
    ...body,
  }
  medications.push(newMed)
  return NextResponse.json({ success: true, data: newMed }, { status: 201 })
}
