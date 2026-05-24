import { NextResponse } from 'next/server'
import { drugInteractions } from '@/lib/database'

export async function POST(request: Request) {
  const body = await request.json()
  const { drug1, drug2 } = body

  if (!drug1 || !drug2) {
    return NextResponse.json({ success: false, error: 'Both drug1 and drug2 are required' }, { status: 400 })
  }

  const d1 = drug1.toLowerCase().trim()
  const d2 = drug2.toLowerCase().trim()

  const found = drugInteractions.filter(di =>
    (di.drug1.includes(d1) && di.drug2.includes(d2)) ||
    (di.drug1.includes(d2) && di.drug2.includes(d1)) ||
    (di.drug2.includes(d1) && di.drug1.includes(d2))
  )

  if (found.length === 0) {
    return NextResponse.json({
      success: true,
      interactions: [],
      message: 'No known interactions found between these medications in our database. This does not guarantee safety — always consult your pharmacist or doctor.',
    })
  }

  return NextResponse.json({
    success: true,
    interactions: found,
    message: `Found ${found.length} potential interaction(s).`,
  })
}
