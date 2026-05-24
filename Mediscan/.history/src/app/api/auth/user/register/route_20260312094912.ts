import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { aadhaarNumber, firstName, lastName, dateOfBirth, gender } = body

    if (!firstName || !lastName) {
      return NextResponse.json({ error: 'Full name is required' }, { status: 400 })
    }

    if (!aadhaarNumber || typeof aadhaarNumber !== 'string') {
      return NextResponse.json({ error: 'Aadhaar number is required' }, { status: 400 })
    }

    const sanitized = aadhaarNumber.replace(/\D/g, '')
    if (sanitized.length !== 12) {
      return NextResponse.json({ error: 'Invalid Aadhaar number format' }, { status: 400 })
    }

    if (/^[01]/.test(sanitized) || /^(\d)\1{11}$/.test(sanitized)) {
      return NextResponse.json({ error: 'Invalid Aadhaar number' }, { status: 400 })
    }

    if (!dateOfBirth) {
      return NextResponse.json({ error: 'Date of birth is required' }, { status: 400 })
    }

    if (!gender) {
      return NextResponse.json({ error: 'Gender is required' }, { status: 400 })
    }

    // In production: check if Aadhaar is already registered
    // In production: send OTP via UIDAI API

    const otp = String(Math.floor(100000 + Math.random() * 900000))
    console.log(`[Demo] Registration OTP for ${firstName}: ${otp}`)

    return NextResponse.json({
      success: true,
      message: 'Registration initiated. OTP sent to Aadhaar-linked mobile.',
      demoOtp: otp,
    })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
