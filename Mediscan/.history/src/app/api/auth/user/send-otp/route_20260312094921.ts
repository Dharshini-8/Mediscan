import { NextRequest, NextResponse } from 'next/server'

// In-memory store for demo purposes
const otpStore = new Map<string, { otp: string; expiresAt: number }>()

export async function POST(request: NextRequest) {
  try {
    const { aadhaarNumber } = await request.json()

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

    // Generate a 6-digit OTP (in production, this would be sent via UIDAI API)
    const otp = String(Math.floor(100000 + Math.random() * 900000))

    otpStore.set(sanitized, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    })

    // In production: integrate with UIDAI Aadhaar OTP API
    // For demo, we log it (would be sent to Aadhaar-linked mobile)
    console.log(`[Demo] OTP for Aadhaar ${sanitized.slice(-4)}: ${otp}`)

    return NextResponse.json({
      success: true,
      message: 'OTP sent to Aadhaar-linked mobile number',
      // Only for demo — remove in production
      demoOtp: otp,
    })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
